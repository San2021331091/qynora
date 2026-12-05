# QYNORA

**Unlocking human potential through intelligent learning.**

QYNORA is an adaptive learning app. It **diagnoses** what each learner knows, **personalises** a learning path, and **guides** every step with hints and instant feedback. Teachers see who needs help and with what.

Built by **Team SUST_AETHERIX** at Shahjalal University of Science and Technology (SUST), Sylhet, for **Aethermind 2026**. Aligned with **SDG 4: Quality Education**.

> One pace for everyone, late feedback and no personal path are the problems. A personal path in every learner's hands is the answer.

## How it works

```
Assess  ->  Learn  ->  Practice  ->  Adapt
```

1. **Assess**: a short diagnostic (one question per topic) finds the learner's starting point.
2. **Learn**: topics are ordered so the weakest, earliest topic is "next".
3. **Practice**: questions match the learner's level. Hints and explanations come with every answer.
4. **Adapt**: mastery updates after each answer, and the path reorders itself.

Mastery is a 0 to 100 score per topic. A correct answer moves it 30% of the way to 100. A wrong answer drops it by 15%. A topic counts as mastered at 80.

## Repository layout

```
qynora/
├── mobile/     React Native (Expo) app: Paper + Uniwind + Zustand
├── backend/    NestJS REST API: TypeORM + SQLite + JWT
├── landing/    Static landing page (single index.html)
└── .github/    CI workflow
```

## Tech stack

| Layer | Choice |
| --- | --- |
| Mobile | React Native, Expo SDK 54, Expo Router |
| UI | React Native Paper (Material 3) + Uniwind (Tailwind CSS 4 for React Native) |
| State | Zustand (with persisted auth) |
| Backend | NestJS 11, TypeORM, SQLite (`better-sqlite3`) |
| Auth | JWT (7 days), bcrypt password hashing |
| Validation | `class-validator` with a global `ValidationPipe` |

## Quick start

You need Node.js 20 or newer.

### 1. Start the API

```bash
cd backend
cp .env.example .env      # then set JWT_SECRET
npm install
npm run start:dev
```

The API runs on `http://localhost:3000`. Check it with `curl http://localhost:3000/health`. On first start it creates the SQLite database and seeds five Mathematics topics (Fractions, Decimals, Percentages, Algebra basics, Linear equations) with 15 questions.

### 2. Start the mobile app

```bash
cd mobile
cp .env.example .env      # set EXPO_PUBLIC_API_URL if needed
npm install
npx expo install --fix    # aligns package versions with your Expo SDK
npx expo start
```

Open it in Expo Go, an Android emulator, or an iOS simulator.

| Where the app runs | `EXPO_PUBLIC_API_URL` |
| --- | --- |
| Android emulator | `http://10.0.2.2:3000` (default) |
| iOS simulator | `http://localhost:3000` |
| Physical phone | `http://<your-computer-LAN-IP>:3000` (same Wi-Fi) |

### 3. Open the landing page

Open `landing/index.html` in a browser. To publish it, enable **GitHub Pages** for the repo and serve the `landing/` folder (or copy it to a `docs/` folder and select that).

## App screens

- **Login / Register**: learner accounts. A teacher invite code is optional.
- **Home**: next topic and overall mastery.
- **Diagnostic**: one question per topic, then your personal path.
- **My path**: topics in recommended order with mastery bars.
- **Practice**: adaptive questions, hints, instant feedback.
- **Progress**: accuracy, questions answered, mastery by topic.
- **Profile**: retake the diagnostic or log out.

## API reference

All routes except `/health` and `/auth/*` need `Authorization: Bearer <token>`.

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/health` | Service check |
| POST | `/auth/register` | `{ name, email, password, inviteCode? }` returns `{ token, user }` |
| POST | `/auth/login` | `{ email, password }` returns `{ token, user }` |
| GET | `/auth/me` | Current user |
| GET | `/diagnostic` | One question per topic (answers hidden) |
| POST | `/diagnostic/submit` | `{ answers: [{ questionId, selectedIndex }] }` returns results and the new path |
| GET | `/path` | Personal path with mastery and status |
| GET | `/practice/:topicId/next` | Next question, difficulty matched to mastery |
| POST | `/practice/answer` | `{ questionId, selectedIndex }` returns correctness, explanation, new mastery |
| GET | `/progress` | Overall mastery, accuracy, counts |
| GET | `/teacher/overview` | Teachers only: each learner's mastery and weakest topic |

## Configuration

`backend/.env`

| Variable | Meaning |
| --- | --- |
| `PORT` | API port (default 3000) |
| `JWT_SECRET` | Secret for signing tokens. Use a long random value |
| `DB_PATH` | SQLite file path |
| `TEACHER_INVITE_CODE` | Registering with this code creates a teacher account |

## Adding content

Topics and questions live in `backend/src/learning/seed.ts`. Add a topic with its questions (difficulty 1 to 3, three per topic works well) and delete the SQLite file to reseed. Content is only seeded when the database has no topics.

## Roadmap

- Teacher dashboard screens in the mobile app (the API is ready)
- Bangla language content and UI
- More subjects and an admin tool for content
- Database migrations and PostgreSQL for production
- Offline practice for low-connectivity classrooms
- Pilot study with real classrooms and learning-gain measurement

## Known limitations

This is a pilot prototype. `synchronize: true` creates tables automatically, which is not safe for production. The diagnostic uses one question per topic, so the starting estimate is rough. There are no automated tests yet.

## Team

**Team SUST_AETHERIX**, Shahjalal University of Science and Technology, Sylhet

- Santosh Saha
- Abdullah Al Mahmud

Aethermind 2026: Round 1 due 5 December 2026, Demo Day 21 December 2026 at BRAC University.

## License

MIT. See [LICENSE](LICENSE).
