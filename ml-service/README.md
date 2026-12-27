# Qynora ML Service — Plant Disease Detection

FastAPI service that classifies a leaf photo into one of 38 plant-disease /
healthy classes and returns treatment + prevention advice. CPU only,
single worker, ~400 MB RAM in use.

## Model (honest source & accuracy note)

- Hugging Face: [`linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification`](https://huggingface.co/linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification)
  — `MobileNetV2ForImageClassification` (transformers / PyTorch), fine-tuned on
  the New Plant Diseases Dataset (PlantVillage), 38 classes
  (apple, blueberry, cherry, corn/maize, grape, orange, peach, bell pepper,
  potato, raspberry, soybean, squash, strawberry, tomato).
- The model card reports accuracy **0.9541**, but its model-index entry lists
  that metric on the **train** split (unverified). The checkpoint's own
  `eval_results.json` reports **eval_accuracy 0.786**. Treat 0.9541 as a
  training-split number, not expected field accuracy.
- **Limits:** PlantVillage images are single leaves on plain backgrounds, so
  real field photos (clutter, multiple leaves, fruit, whole plants) score
  worse. There is **no rice class** (and no mustard/chilli), so rice blast
  etc. cannot be detected — the model will still return its closest
  PlantVillage class, sometimes with high confidence. See `TEST_RESULTS.md`.
  Always confirm with a local agricultural extension officer before spraying.

## Setup

```bash
cd ml-service
python3 -m venv .venv
.venv/bin/pip install torch --index-url https://download.pytorch.org/whl/cpu
.venv/bin/pip install -r requirements.txt
.venv/bin/python download_model.py   # weights -> models/plant-disease/ (~9 MB, gitignored)
```

`torchvision` is not needed: preprocessing is PIL-based (the checkpoint's
legacy `MobileNetV2FeatureExtractor` config — resize shortest edge 256,
centre-crop 224×224, rescale, normalise mean=std=0.5 — is applied via
`AutoImageProcessor` when supported, with an identical manual PIL fallback
for newer transformers releases that dropped the legacy name).

Tested with: Python 3.12, torch 2.16.0+cpu, transformers 5.27.1,
fastapi 0.168.5, uvicorn 0.58.0, pillow 13.0.0.

## Run

```bash
cd ml-service
.venv/bin/uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 1
```

## API

| Endpoint | Description |
|---|---|
| `GET /health` | `{"status":"ok","model":...,"model_source":...,"device":"cpu","classes":38}` |
| `GET /classes` | `{"classes":[...38 labels...],"count":38}` |
| `POST /predict` | multipart form, field `file` = image |

```bash
curl -F "file=@leaf.jpg" http://127.0.0.1:8000/predict
```

```json
{
  "label": "Tomato with Late Blight",
  "confidence": 0.488643,
  "top3": [{"label": "Tomato with Late Blight", "confidence": 0.488643}, "..."],
  "treatment": "Remove and destroy ...",
  "prevention": "Use certified disease-free seed tubers/seedlings ...",
  "healthy": false
}
```

Non-image uploads return HTTP 400. Treatment/prevention text lives in
`app/treatments.py` (substring-matched by disease name, generic fallback).

## Files

- `app/main.py` — FastAPI app (`/health`, `/classes`, `/predict`)
- `app/treatments.py` — agronomy advice mapping
- `download_model.py` — fetches the checkpoint (Hub, with HTTPS/curl fallback)
- `models/plant-disease/` — downloaded weights (gitignored, ~9 MB)
- `TEST_RESULTS.md` — real inference results on the app's crop photos
