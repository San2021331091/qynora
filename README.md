# Qynora — Smart Agriculture + AI Plant Disease Detection

Qynora is a smart-agriculture app for Bangladeshi farmers, with an AI
**Crop Doctor** that identifies plant diseases from a leaf photo. The mobile
app covers the day-to-day farm — crops, calendar, diseases, fertilizer,
market prices, advisory, irrigation and alerts — and a separate Python
machine-learning service classifies leaf images with a PyTorch model and
returns treatment and prevention advice.

## Overview

- **Mobile app** (`mobile/`): React Native / Expo app (Expo Router, React
  Native Paper, Uniwind) with 13 agriculture screens plus the Crop Doctor
  disease-detection screen.
- **ML service** (`ml-service/`): a FastAPI service that loads a PyTorch
  MobileNetV2 plant-disease classifier and exposes `/health`, `/classes` and
  `/predict` endpoints. CPU-only, single worker, ~400 MB RAM in use.
- **Backend** (`backend/`): the existing NestJS API (TypeORM + SQLite + JWT)
  from the original Qynora codebase.

The Crop Doctor screen (`mobile/app/detect.tsx`) checks the ML service's
`/health` endpoint, lets the farmer pick a leaf photo (or try a bundled
sample), posts it to `/predict`, and shows the predicted label, confidence,
top-3 predictions, and treatment/prevention advice.

## ML feature: AI plant disease detection

- **Architecture:** MobileNetV2 (`MobileNetV2ForImageClassification`,
  transformers / PyTorch), fine-tuned on the New Plant Diseases Dataset
  (PlantVillage).
- **Classes:** 38 plant-disease / healthy classes covering apple, blueberry,
  cherry, corn/maize, grape, orange, peach, bell pepper, potato, raspberry,
  soybean, squash, strawberry and tomato.
- **Checkpoint:**
  [`linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification`](https://huggingface.co/linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification)
  on Hugging Face (~9 MB of weights, downloaded locally by
  `ml-service/download_model.py`; weights are gitignored, not committed).
- **Preprocessing:** PIL-based, following the checkpoint's image-processor
  config — resize shortest edge to 256, centre-crop 224×224, rescale,
  normalise with mean = std = 0.5. `torchvision` is not needed.

### Honest accuracy note

The model card reports accuracy **0.9541**, but its model-index entry lists
that metric on the **train** split (unverified). The checkpoint's own
`eval_results.json` reports **eval accuracy 0.786**. Treat 0.9541 as a
training-split number, not expected field accuracy.

**Limits you should know before trusting a prediction:**

- PlantVillage images are single leaves on plain backgrounds, so real field
  photos (clutter, multiple leaves, fruit, whole plants) score worse. For
  the best result, photograph one leaf close up, filling the frame.
- There is **no rice class** in the 38 PlantVillage classes (and no mustard
  or chilli either), so rice blast and other rice diseases **cannot** be
  detected — the model will still return its closest PlantVillage class,
  sometimes with high confidence. In testing, a rice-blast leaf was returned
  as "Corn (Maize) with Cercospora and Gray Leaf Spot" at 0.928 confidence.
  Do not present this model as a rice-disease detector.
- Always confirm with a local agricultural extension officer before spraying.

Full real-inference results are in
[`ml-service/TEST_RESULTS.md`](ml-service/TEST_RESULTS.md), and service
details are in [`ml-service/README.md`](ml-service/README.md).

## Architecture

```
┌──────────────────────────────────────────────────────────────┐
│  Mobile app (mobile/)                                        │
│  Expo / React Native · Expo Router                           │
│  React Native Paper (Material 3) · Uniwind (Tailwind CSS 4)  │
│                                                              │
│  13 agriculture screens + Crop Doctor (app/detect.tsx)       │
└───────────────────────────┬──────────────────────────────────┘
                            │  HTTP (EXPO_PUBLIC_ML_URL)
                            │  GET  /health
                            │  POST /predict  (multipart: file)
                            ▼
┌──────────────────────────────────────────────────────────────┐
│  ML service (ml-service/)                                    │
│  FastAPI + Uvicorn (single worker, CPU only)                 │
│  app/main.py        /health · /classes · /predict            │
│  app/treatments.py  treatment + prevention advice mapping    │
└───────────────────────────┬──────────────────────────────────┘
                            │  in-process inference
                            ▼
┌──────────────────────────────────────────────────────────────┐
│  PyTorch model                                               │
│  MobileNetV2ForImageClassification (transformers)            │
│  linkanjarad/mobilenet_v2_1.0_224-plant-disease-             │
│    identification — PlantVillage, 38 classes                 │
│  weights in ml-service/models/ (downloaded, gitignored)      │
└──────────────────────────────────────────────────────────────┘
```

## Features

### Agriculture app (13 screens)

1. **Home** — farm overview, today's tasks and alerts at a glance.
2. **Crops** — the farmer's crops (boro rice, potato, tomato, green chilli,
   mustard) with stage, health and next task.
3. **Crop detail** — per-crop progress, watering and harvest information.
4. **Calendar** — farming task calendar.
5. **Diseases** — disease library (rice blast, late blight, bacterial wilt,
   aphid attack, stem borer) with symptoms, treatment and prevention.
6. **Disease detail** — full guidance for one disease.
7. **Fertilizer** — fertilizer guidance.
8. **Market** — market prices.
9. **Advisory** — farming advice articles (irrigation, fertilizer, pest
   control, vegetables).
10. **Irrigation** — irrigation guidance and scheduling.
11. **Notifications** — weather, disease-risk, price and irrigation alerts.
12. **Profile** — farmer profile.
13. **Settings** — app settings.

### Crop Doctor (AI disease detection)

- Pick a leaf photo, or try one of the bundled sample photos.
- Live ML-service status check via `GET /health`.
- Prediction with confidence, top-3 alternatives, a healthy/diseased
  indicator, and treatment + prevention advice from the ML service.

## Screenshots

| Crop Doctor (AI detection) | Home | Crops |
| --- | --- | --- |
| ![Crop Doctor](screenshots/detect.png) | ![Home](screenshots/home.png) | ![Crops](screenshots/crops.png) |

| Market | Advisory |
| --- | --- |
| ![Market](screenshots/market.png) | ![Advisory](screenshots/advisory.png) |

## How to run

### 1. ML service (port 8000)

Requires Python 3.12 (tested with torch 2.16.0+cpu, transformers 5.27.1,
fastapi 0.168.5, uvicorn 0.58.0, pillow 13.0.0).

```bash
cd ml-service
python3 -m venv .venv
.venv/bin/pip install torch --index-url https://download.pytorch.org/whl/cpu
.venv/bin/pip install -r requirements.txt
.venv/bin/python download_model.py   # weights -> models/plant-disease/ (~9 MB, gitignored)
.venv/bin/uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 1
```

### 2. Mobile app

Requires Node.js 20 or newer. Point the app at the ML service with
`EXPO_PUBLIC_ML_URL` (defaults to `http://localhost:8000` in
`mobile/app/detect.tsx`; use your computer's LAN IP instead of `localhost`
when running on a physical phone).

```bash
cd mobile
npm install
EXPO_PUBLIC_ML_URL=http://localhost:8000 npx expo start --web
```

`expo start --web` runs the app in the browser; plain `npx expo start` also
offers Expo Go, an Android emulator, or an iOS simulator.

## ML API

| Endpoint | Description |
| --- | --- |
| `GET /health` | `{"status":"ok","model":...,"model_source":...,"device":"cpu","classes":38}` |
| `GET /classes` | `{"classes":[...38 labels...],"count":38}` |
| `POST /predict` | Multipart form, field `file` = image. Non-image uploads return HTTP 400. |

```bash
curl http://127.0.0.1:8000/health
curl -F "file=@leaf.jpg" http://127.0.0.1:8000/predict
```

Sample `/predict` response — real output from testing with the bundled
`mobile/assets/crops/late-blight.jpg` ("Late blight on potato leaf"; see
[`ml-service/TEST_RESULTS.md`](ml-service/TEST_RESULTS.md)):

```json
{
  "label": "Tomato with Late Blight",
  "confidence": 0.488643,
  "top3": [
    {"label": "Tomato with Late Blight", "confidence": 0.488643},
    {"label": "Potato with Late Blight", "confidence": 0.287753},
    {"label": "Tomato with Early Blight", "confidence": 0.049323}
  ],
  "treatment": "Remove and destroy (bag/burn, do not compost) infected leaves/plants immediately. Spray a protectant fungicide such as mancozeb or chlorothalonil, or a late-blight-specific product (e.g. metalaxyl/cymoxanil mixes) strictly per label, repeating every 5-7 days in wet weather. Avoid overhead watering.",
  "prevention": "Use certified disease-free seed tubers/seedlings and resistant varieties where available, rotate away from potato/tomato for 3+ years, space plants for airflow, water at the base in the morning, and destroy volunteer plants and cull piles.",
  "healthy": false
}
```

The top-2 predictions are both late blight (0.489 tomato + 0.288 potato =
0.776 combined); the crop host is misread (tomato vs potato) but the disease
and advice are right. Each `/predict` took ~0.1–0.45 s on CPU in testing.

## Repository layout

```
qynora/
├── mobile/          Expo / React Native app (Paper + Uniwind + Zustand)
│   ├── app/         Expo Router screens, incl. detect.tsx (Crop Doctor)
│   ├── assets/      Bundled crop photos (see assets/crops/CREDITS.md)
│   └── src/         Components, theme and agriculture data
├── ml-service/      FastAPI + PyTorch plant-disease service
│   ├── app/         main.py (API) and treatments.py (advice mapping)
│   ├── download_model.py
│   ├── README.md        Service setup, model and accuracy notes
│   └── TEST_RESULTS.md  Real inference results on the crop photos
├── backend/         NestJS REST API (TypeORM + SQLite + JWT)
├── screenshots/     App screenshots used in this README
└── .github/         CI workflow
```

Model weights (`ml-service/models/`), the Python virtualenv
(`ml-service/.venv/`), `node_modules/` and `dist/` are gitignored.

## Tech stack

| Layer | Choice |
| --- | --- |
| Mobile | React Native 0.81, Expo SDK 54, Expo Router, React 19 |
| UI | React Native Paper (Material 3) + Uniwind (Tailwind CSS 4 for React Native) |
| State | Zustand |
| ML service | Python 3.12, FastAPI, Uvicorn |
| ML model | PyTorch (CPU) + transformers, MobileNetV2, PlantVillage (38 classes) |
| Model source | Hugging Face: `linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification` |
| Backend | NestJS 11, TypeORM, SQLite (`better-sqlite3`), JWT auth |

## Credits

- Crop photos in `mobile/assets/crops/` are freely licensed Wikimedia
  Commons images — see
  [`mobile/assets/crops/CREDITS.md`](mobile/assets/crops/CREDITS.md) for the
  per-photo credits (boro rice, potato, tomato, chilli, mustard, rice blast
  and late blight).
- Plant-disease model:
  [`linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification`](https://huggingface.co/linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification),
  fine-tuned on the New Plant Diseases Dataset (PlantVillage).

## License

MIT. See [LICENSE](LICENSE).
