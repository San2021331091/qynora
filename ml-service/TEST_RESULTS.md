# Test Results — real inference (2026-12-27)

Server: `.venv/bin/uvicorn app.main:app --host 127.0.0.1 --port 8017 --workers 1`
(CPU only; server RSS ≈ 408 MB; each `/predict` ≈ 0.1–0.45 s including curl.)
Model: `linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification`,
local snapshot in `models/plant-disease/` (`pytorch_model.bin` 9.0 MB,
38 classes). Test images: `../mobile/assets/crops/*.jpg` (Wikimedia Commons,
see that folder's `CREDITS.md`).

`GET /health` → `{"status":"ok","model":"linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification","model_source":".../ml-service/models/plant-disease","device":"cpu","classes":38}`
`GET /classes` → 38 labels, e.g. "Apple Scab", "Potato with Late Blight",
"Healthy Tomato Plant" (full list from the checkpoint's `config.json` id2label).
Non-image upload → HTTP 400 `{"detail":"Uploaded file is not a readable image."}`

## 1. late-blight.jpg — "Late blight on potato leaf" ✅ disease correct

```bash
curl -F "file=@mobile/assets/crops/late-blight.jpg" http://127.0.0.1:8017/predict
```

```json
{"label":"Tomato with Late Blight","confidence":0.488643,"top3":[{"label":"Tomato with Late Blight","confidence":0.488643},{"label":"Potato with Late Blight","confidence":0.287753},{"label":"Tomato with Early Blight","confidence":0.049323}],"treatment":"Remove and destroy (bag/burn, do not compost) infected leaves/plants immediately. Spray a protectant fungicide such as mancozeb or chlorothalonil, or a late-blight-specific product (e.g. metalaxyl/cymoxanil mixes) strictly per label, repeating every 5-7 days in wet weather. Avoid overhead watering.","prevention":"Use certified disease-free seed tubers/seedlings and resistant varieties where available, rotate away from potato/tomato for 3+ years, space plants for airflow, water at the base in the morning, and destroy volunteer plants and cull piles.","healthy":false}
```

Top-2 are both late blight (0.489 tomato + 0.288 potato = 0.776 combined);
the crop host is misread (tomato vs potato) but the disease and advice are right.

## 2. rice-blast.jpg — "Rice blast Magnaporthe grisea" ⚠️ out of distribution

```json
{"label":"Corn (Maize) with Cercospora and Gray Leaf Spot","confidence":0.927655,"top3":[{"label":"Corn (Maize) with Cercospora and Gray Leaf Spot","confidence":0.927655},{"label":"Corn (Maize) with Northern Leaf Blight","confidence":0.038442},{"label":"Healthy Corn (Maize) Plant","confidence":0.022773}],"treatment":"Remove infected leaves and apply mancozeb, chlorothalonil or azoxystrobin per label if spreading.","prevention":"Rotate crops, bury residue, space for airflow and avoid overhead watering.","healthy":false}
```

The 38 PlantVillage classes contain **no rice at all**, so rice blast cannot
be returned; the model confidently (0.928) picks the closest-looking maize
leaf-spot class. Do not present this model as a rice-disease detector.

## 3. tomato.jpg — healthy tomato fruit (not a leaf) ⚠️ out of distribution

```json
{"label":"Grape with Black Rot","confidence":0.581497,"top3":[{"label":"Grape with Black Rot","confidence":0.581497},{"label":"Apple with Black Rot","confidence":0.097641},{"label":"Grape with Esca (Black Measles)","confidence":0.056055}],"treatment":"Prune out cankers and mummified fruit well below infected tissue and destroy them. Apply captan or mancozeb per label during the season.","prevention":"Sanitation is key: remove mummies/dead wood, prune for airflow, and avoid wounding bark.","healthy":false}
```

The model is trained on single leaves; a fruit photo is out of distribution
and is misclassified. The app should ask users for a close-up photo of one
leaf, ideally filling the frame.
