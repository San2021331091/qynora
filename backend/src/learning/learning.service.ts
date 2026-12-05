import { ForbiddenException, Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource, In, Repository } from 'typeorm';
import { User } from '../auth/user.entity';
import { AnswerDto } from './dto';
import { Mastery, Question, Topic } from './entities';
import { seedContent } from './seed';

export const MASTERED_AT = 80;
const round1 = (n: number) => Math.round(n * 10) / 10;
const pick = <T>(xs: T[]): T => xs[Math.floor(Math.random() * xs.length)];

@Injectable()
export class LearningService implements OnModuleInit {
  constructor(
    @InjectDataSource() private readonly ds: DataSource,
    @InjectRepository(User) private readonly users: Repository<User>,
    @InjectRepository(Topic) private readonly topics: Repository<Topic>,
    @InjectRepository(Question) private readonly questions: Repository<Question>,
    @InjectRepository(Mastery) private readonly mastery: Repository<Mastery>,
  ) {}

  onModuleInit() {
    return seedContent(this.ds);
  }

  /** Hide the answer and explanation until the learner submits. */
  private toPublic(q: Question) {
    return { id: q.id, topicId: q.topicId, prompt: q.prompt, options: q.options, hint: q.hint, difficulty: q.difficulty };
  }

  private async masteryRow(userId: string, topicId: string) {
    return (
      (await this.mastery.findOne({ where: { userId, topicId } })) ??
      this.mastery.create({ userId, topicId, score: 0, attempts: 0, correct: 0 })
    );
  }

  /** One mid-difficulty question per topic. */
  async diagnostic() {
    const topics = await this.topics.find({ order: { order: 'ASC' } });
    const out = [];
    for (const t of topics) {
      const qs = await this.questions.find({ where: { topicId: t.id } });
      const medium = qs.filter((q) => q.difficulty === 2);
      out.push(this.toPublic(pick(medium.length ? medium : qs)));
    }
    return out;
  }

  async submitDiagnostic(userId: string, answers: AnswerDto[]) {
    const qs = await this.questions.find({ where: { id: In(answers.map((a) => a.questionId)) } });
    const byId = new Map(qs.map((q) => [q.id, q]));
    const topics = new Map((await this.topics.find()).map((t) => [t.id, t]));
    const results = [];
    for (const a of answers) {
      const q = byId.get(a.questionId);
      if (!q) continue;
      const correct = a.selectedIndex === q.correctIndex;
      const m = await this.masteryRow(userId, q.topicId);
      // Starting estimate: one medium question is a rough signal, so keep it modest.
      m.score = correct ? 60 : 15;
      m.attempts += 1;
      m.correct += correct ? 1 : 0;
      await this.mastery.save(m);
      results.push({ topicId: q.topicId, title: topics.get(q.topicId)?.title ?? q.topicId, correct });
    }
    await this.users.update(userId, { diagnosticDone: true });
    return { results, path: await this.path(userId) };
  }

  /** Topics the learner has not mastered come first, in teaching order. The first one is "next". */
  async path(userId: string) {
    const topics = await this.topics.find({ order: { order: 'ASC' } });
    const rows = new Map((await this.mastery.find({ where: { userId } })).map((m) => [m.topicId, m]));
    const items = topics.map((t) => {
      const m = rows.get(t.id);
      const score = m?.score ?? 0;
      return {
        topicId: t.id,
        title: t.title,
        subject: t.subject,
        description: t.description,
        score,
        attempts: m?.attempts ?? 0,
        mastered: score >= MASTERED_AT,
      };
    });
    const open = items.filter((i) => !i.mastered);
    const done = items.filter((i) => i.mastered);
    return [
      ...open.map((i, idx) => ({ ...i, status: idx === 0 ? 'next' : 'upcoming' })),
      ...done.map((i) => ({ ...i, status: 'mastered' })),
    ];
  }

  /** Difficulty follows the learner: weaker topics get easier questions first. */
  async nextQuestion(userId: string, topicId: string) {
    if (!(await this.topics.exist({ where: { id: topicId } }))) throw new NotFoundException('Topic not found');
    const { score } = await this.masteryRow(userId, topicId);
    const target = score < 40 ? 1 : score < 70 ? 2 : 3;
    const all = await this.questions.find({ where: { topicId } });
    const pool = all.filter((q) => q.difficulty === target);
    return this.toPublic(pick(pool.length ? pool : all));
  }

  async answer(userId: string, dto: AnswerDto) {
    const q = await this.questions.findOne({ where: { id: dto.questionId } });
    if (!q) throw new NotFoundException('Question not found');
    const correct = dto.selectedIndex === q.correctIndex;
    const m = await this.masteryRow(userId, q.topicId);
    const delta = correct ? (100 - m.score) * 0.3 : -m.score * 0.15;
    m.score = Math.min(100, Math.max(0, round1(m.score + delta)));
    m.attempts += 1;
    m.correct += correct ? 1 : 0;
    await this.mastery.save(m);
    return {
      correct,
      correctIndex: q.correctIndex,
      explanation: q.explanation,
      mastery: m.score,
      mastered: m.score >= MASTERED_AT,
    };
  }

  async progress(userId: string) {
    const [topics, rows, user] = await Promise.all([
      this.topics.count(),
      this.mastery.find({ where: { userId } }),
      this.users.findOneByOrFail({ id: userId }),
    ]);
    const attempts = rows.reduce((s, r) => s + r.attempts, 0);
    const correct = rows.reduce((s, r) => s + r.correct, 0);
    const total = rows.reduce((s, r) => s + r.score, 0);
    return {
      diagnosticDone: user.diagnosticDone,
      overall: topics ? Math.round(total / topics) : 0,
      mastered: rows.filter((r) => r.score >= MASTERED_AT).length,
      totalTopics: topics,
      answered: attempts,
      accuracy: attempts ? Math.round((correct / attempts) * 100) : 0,
    };
  }

  /** Teachers see where each learner needs help. */
  async teacherOverview(role: string) {
    if (role !== 'teacher') throw new ForbiddenException('Teachers only');
    const [learners, topics, rows] = await Promise.all([
      this.users.find({ where: { role: 'learner' } }),
      this.topics.find(),
      this.mastery.find(),
    ]);
    const titles = new Map(topics.map((t) => [t.id, t.title]));
    return learners.map((l) => {
      const mine = rows.filter((r) => r.userId === l.id);
      const overall = topics.length ? Math.round(mine.reduce((s, r) => s + r.score, 0) / topics.length) : 0;
      const weakest = [...mine].sort((a, b) => a.score - b.score)[0];
      return {
        id: l.id,
        name: l.name,
        overall,
        diagnosticDone: l.diagnosticDone,
        weakestTopic: weakest ? titles.get(weakest.topicId) ?? null : null,
      };
    });
  }
}
