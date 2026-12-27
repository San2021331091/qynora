"""Qynora plant-disease ML service.

FastAPI + Hugging Face MobileNetV2 (CPU only, single worker).

Model: linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification
(MobileNetV2ForImageClassification, PlantVillage / New Plant Diseases
Dataset, 38 classes, reported accuracy 0.9541 on the model card).

Run (from ml-service/):
    .venv/bin/uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 1

Endpoints:
    GET  /health   -> {"status": "ok", "model": ..., "classes": 38, ...}
    GET  /classes  -> {"classes": [...38 labels...], "count": 38}
    POST /predict  -> multipart form field "file" (image)
                      {"label", "confidence", "top3", "treatment",
                       "prevention", "healthy"}
"""
from __future__ import annotations

import io
import os
import threading
from pathlib import Path

import torch
from fastapi import FastAPI, File, HTTPException, UploadFile
from PIL import Image, UnidentifiedImageError
from transformers import AutoImageProcessor, MobileNetV2ForImageClassification

from app.treatments import advice_for, is_healthy

MODEL_ID = os.environ.get(
    "QYNORA_MODEL_ID",
    "linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification",
)
# Local snapshot downloaded by download_model.py; falls back to the HF hub id.
LOCAL_MODEL_DIR = Path(__file__).resolve().parent.parent / "models" / "plant-disease"
MODEL_SOURCE = str(LOCAL_MODEL_DIR) if (LOCAL_MODEL_DIR / "config.json").exists() else MODEL_ID

# Keep CPU/memory use modest on a small VM.
torch.set_num_threads(max(1, min(4, os.cpu_count() or 1)))
torch.set_grad_enabled(False)

app = FastAPI(title="Qynora Plant Disease ML Service", version="1.0.0")

_lock = threading.Lock()
_processor = None
_model = None


def load_model():
    """Load processor + model once (thread-safe, lazy).

    The checkpoint's preprocessor_config.json uses the legacy
    "MobileNetV2FeatureExtractor" name, which newer transformers
    releases no longer recognise; in that case _processor stays None
    and preprocess() applies the same steps manually with PIL.
    """
    global _processor, _model
    if _model is None:
        with _lock:
            if _model is None:
                try:
                    _processor = AutoImageProcessor.from_pretrained(MODEL_SOURCE)
                except Exception:  # noqa: BLE001 - manual fallback below
                    _processor = None
                model = MobileNetV2ForImageClassification.from_pretrained(MODEL_SOURCE)
                model.eval()
                _model = model
    return _processor, _model


def preprocess(processor, image: Image.Image) -> dict:
    """Return model inputs, matching preprocessor_config.json:
    resize shortest edge to 256 (bilinear), centre-crop 224x224,
    rescale to [0,1], normalise with mean=std=0.5."""
    if processor is not None:
        return processor(images=image, return_tensors="pt")
    w, h = image.size
    scale = 256 / min(w, h)
    image = image.resize((round(w * scale), round(h * scale)), Image.BILINEAR)
    w, h = image.size
    left, top = (w - 224) // 2, (h - 224) // 2
    image = image.crop((left, top, left + 224, top + 224))
    tensor = torch.frombuffer(bytearray(image.tobytes()), dtype=torch.uint8)
    tensor = tensor.view(224, 224, 3).permute(2, 0, 1).float() / 255.0
    tensor = (tensor - 0.5) / 0.5
    return {"pixel_values": tensor.unsqueeze(0)}


@app.on_event("startup")
def _startup() -> None:
    load_model()


def class_labels() -> list[str]:
    _, model = load_model()
    id2label = model.config.id2label
    return [id2label[i] for i in range(len(id2label))]


@app.get("/health")
def health() -> dict:
    labels = class_labels()
    return {
        "status": "ok",
        "model": MODEL_ID,
        "model_source": MODEL_SOURCE,
        "device": "cpu",
        "classes": len(labels),
    }


@app.get("/classes")
def classes() -> dict:
    labels = class_labels()
    return {"classes": labels, "count": len(labels)}


@app.post("/predict")
async def predict(file: UploadFile = File(...)) -> dict:
    raw = await file.read()
    if not raw:
        raise HTTPException(status_code=400, detail="Empty upload: send an image in form field 'file'.")
    try:
        image = Image.open(io.BytesIO(raw)).convert("RGB")
    except (UnidentifiedImageError, OSError):
        raise HTTPException(status_code=400, detail="Uploaded file is not a readable image.")

    processor, model = load_model()
    inputs = preprocess(processor, image)
    with torch.no_grad():
        logits = model(**inputs).logits[0]
    probs = torch.softmax(logits, dim=-1)

    top = torch.topk(probs, k=min(3, probs.shape[-1]))
    id2label = model.config.id2label
    top3 = [
        {"label": id2label[int(idx)], "confidence": round(float(prob), 6)}
        for prob, idx in zip(top.values, top.indices)
    ]
    best = top3[0]
    advice = advice_for(best["label"])
    return {
        "label": best["label"],
        "confidence": best["confidence"],
        "top3": top3,
        "treatment": advice["treatment"],
        "prevention": advice["prevention"],
        "healthy": is_healthy(best["label"]),
    }
