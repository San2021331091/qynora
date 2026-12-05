import { Column, Entity, PrimaryColumn, PrimaryGeneratedColumn, UpdateDateColumn, Unique } from 'typeorm';

@Entity()
export class Topic {
  @PrimaryColumn({ type: 'varchar' })
  id: string;

  @Column({ type: 'varchar' })
  title: string;

  @Column({ type: 'varchar' })
  subject: string;

  @Column({ type: 'varchar' })
  description: string;

  /** Teaching order inside the subject. */
  @Column({ type: 'integer' })
  order: number;
}

@Entity()
export class Question {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar' })
  topicId: string;

  @Column({ type: 'varchar' })
  prompt: string;

  @Column('simple-json')
  options: string[];

  @Column({ type: 'integer' })
  correctIndex: number;

  @Column({ type: 'varchar' })
  hint: string;

  @Column({ type: 'varchar' })
  explanation: string;

  /** 1 = easy, 2 = medium, 3 = hard */
  @Column({ type: 'integer' })
  difficulty: number;
}

@Entity()
@Unique(['userId', 'topicId'])
export class Mastery {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar' })
  userId: string;

  @Column({ type: 'varchar' })
  topicId: string;

  /** 0 to 100 */
  @Column({ type: 'float', default: 0 })
  score: number;

  @Column({ type: 'integer', default: 0 })
  attempts: number;

  @Column({ type: 'integer', default: 0 })
  correct: number;

  @UpdateDateColumn()
  updatedAt: Date;
}
