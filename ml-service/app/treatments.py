"""Agronomy advice keyed by disease-name substrings in the model label.

Labels come from PlantVillage, e.g. "Tomato___Late_blight",
"Potato___Early_blight", "Corn_(maize)___Common_rust_".
Matching is substring-based on a normalised label so crop prefixes
do not matter. Advice is general guidance, not a substitute for a
local agricultural extension officer / label instructions.
"""

# Ordered: most specific first.
TREATMENTS: list[tuple[str, dict[str, str]]] = [
    ("healthy", {
        "treatment": "No treatment needed — the leaf looks healthy. Keep monitoring weekly, especially after rain or heavy dew.",
        "prevention": "Maintain balanced fertilisation, good spacing/airflow, clean tools, and remove weeds that host pests and pathogens.",
    }),
    ("late blight", {
        "treatment": "Remove and destroy (bag/burn, do not compost) infected leaves/plants immediately. Spray a protectant fungicide such as mancozeb or chlorothalonil, or a late-blight-specific product (e.g. metalaxyl/cymoxanil mixes) strictly per label, repeating every 5-7 days in wet weather. Avoid overhead watering.",
        "prevention": "Use certified disease-free seed tubers/seedlings and resistant varieties where available, rotate away from potato/tomato for 3+ years, space plants for airflow, water at the base in the morning, and destroy volunteer plants and cull piles.",
    }),
    ("early blight", {
        "treatment": "Prune off infected lower leaves and destroy them. Apply mancozeb, chlorothalonil or azoxystrobin per label every 7-10 days; mulch under plants to stop soil splash onto leaves.",
        "prevention": "Rotate crops (3 years away from tomato/potato), stake/prune for airflow, water at the base, avoid excess nitrogen, and clean up crop debris at season end.",
    }),
    ("bacterial spot", {
        "treatment": "Remove badly infected leaves. Copper-based bactericide (e.g. copper hydroxide), often tank-mixed with mancozeb per label, can slow spread; it will not cure existing spots. Avoid working plants when wet.",
        "prevention": "Use certified disease-free seed/transplants, rotate 2-3 years, avoid overhead irrigation, disinfect tools, and do not handle wet foliage.",
    }),
    ("leaf mold", {
        "treatment": "Improve ventilation and reduce humidity first. Remove infected leaves and apply chlorothalonil, mancozeb or a labelled leaf-mould fungicide per label.",
        "prevention": "Space plants widely, prune for airflow, water at the base in the morning, keep greenhouse humidity below ~85%, and choose resistant varieties.",
    }),
    ("septoria", {
        "treatment": "Remove infected lower leaves, mulch to prevent soil splash, and spray chlorothalonil or mancozeb per label every 7-10 days in wet weather.",
        "prevention": "Rotate away from tomato for 3 years, stake and prune for airflow, water at the base, and destroy crop debris after harvest.",
    }),
    ("target spot", {
        "treatment": "Remove infected leaves and apply azoxystrobin, chlorothalonil or mancozeb per label; improve airflow and reduce leaf wetness.",
        "prevention": "Rotate crops, space/prune for airflow, avoid overhead watering, and clean up debris.",
    }),
    ("yellow leaf curl", {
        "treatment": "There is no cure for this virus — remove and destroy infected plants to protect neighbours. Control whiteflies (yellow sticky traps, insecticidal soap/neem, or a labelled insecticide) since they spread it.",
        "prevention": "Use virus-resistant varieties, insect-proof netting for seedlings, reflective mulch, and control whitefly early; remove weed hosts.",
    }),
    ("mosaic virus", {
        "treatment": "No cure — remove and destroy infected plants. Disinfect hands/tools (soap or 10% bleach) after handling, and control aphids that spread it.",
        "prevention": "Use certified virus-free seed, resistant varieties, control aphid vectors, avoid tobacco contact before handling plants, and remove weed hosts.",
    }),
    ("spider mites", {
        "treatment": "Spray leaf undersides with water to dislodge mites; use insecticidal soap, neem oil, or a labelled miticide per label, repeating to catch newly hatched mites. Avoid broad-spectrum insecticides that kill mite predators.",
        "prevention": "Keep plants well-watered (mites thrive in hot, dry, dusty conditions), avoid excess nitrogen, and encourage predatory mites/ladybirds.",
    }),
    ("common rust", {
        "treatment": "Usually manageable: remove heavily infected leaves. If severe and early, apply azoxystrobin, propiconazole or mancozeb per label.",
        "prevention": "Plant resistant hybrids, rotate crops, bury/destroy infected residue, and avoid late planting where rust pressure is high.",
    }),
    ("rust", {
        "treatment": "Remove infected leaves; apply a labelled rust fungicide such as azoxystrobin, propiconazole or mancozeb per label if infection is spreading.",
        "prevention": "Use resistant varieties, space for airflow, avoid overhead watering, rotate crops and destroy infected debris.",
    }),
    ("northern leaf blight", {
        "treatment": "Remove/bury infected residue. A labelled fungicide (e.g. azoxystrobin/propiconazole) may help if disease appears before tasselling and pressure is high.",
        "prevention": "Plant resistant hybrids, rotate away from maize, and till under or remove infected residue.",
    }),
    ("cercospora", {
        "treatment": "Remove infected leaves and apply mancozeb, chlorothalonil or azoxystrobin per label if spreading.",
        "prevention": "Rotate crops, bury residue, space for airflow and avoid overhead watering.",
    }),
    ("gray leaf spot", {
        "treatment": "A labelled fungicide (azoxystrobin/propiconazole) can help under high pressure; remove heavily infected leaves.",
        "prevention": "Resistant hybrids, crop rotation, and residue management (bury/remove maize stover).",
    }),
    ("apple scab", {
        "treatment": "Remove fallen infected leaves. Apply captan, mancozeb or myclobutanil per label from green-tip through early fruit development.",
        "prevention": "Plant scab-resistant varieties, rake up and destroy fallen leaves in autumn, and prune for airflow.",
    }),
    ("black rot", {
        "treatment": "Prune out cankers and mummified fruit well below infected tissue and destroy them. Apply captan or mancozeb per label during the season.",
        "prevention": "Sanitation is key: remove mummies/dead wood, prune for airflow, and avoid wounding bark.",
    }),
    ("cedar apple rust", {
        "treatment": "Apply myclobutanil or mancozeb per label in spring when orange spots first appear; remove infected leaves where practical.",
        "prevention": "Plant rust-resistant varieties and, where possible, remove nearby juniper/cedar galls that host the alternate stage.",
    }),
    ("powdery mildew", {
        "treatment": "Remove badly infected leaves; spray sulphur, potassium bicarbonate, neem oil or a labelled fungicide per label, covering leaf undersides.",
        "prevention": "Space/prune for airflow, water at the base, avoid excess nitrogen, and choose resistant varieties.",
    }),
    ("esca", {
        "treatment": "No reliable cure. Prune out dead/diseased wood in dry weather, disinfect tools between cuts, and consider retraining or replacing severely affected vines.",
        "prevention": "Protect pruning wounds, prune in dry weather, disinfect tools, and use clean planting material.",
    }),
    ("leaf blight", {
        "treatment": "Remove infected leaves, improve airflow, and apply mancozeb or chlorothalonil per label if spreading.",
        "prevention": "Rotate crops, avoid overhead watering, space plants, and destroy crop debris.",
    }),
    ("haunglongbing", {
        "treatment": "Citrus greening has no cure — confirm with local authorities/extension, remove and destroy infected trees as advised, and control Asian citrus psyllids.",
        "prevention": "Use certified disease-free nursery stock, control psyllid vectors, and report suspected cases to plant-health authorities.",
    }),
    ("leaf scorch", {
        "treatment": "Remove infected leaves, improve airflow, and apply captan or myclobutanil per label if spreading; keep plants watered during dry spells.",
        "prevention": "Use clean planting stock, space for airflow, mulch, water at the base, and remove fallen infected leaves.",
    }),
    ("isariopsis", {
        "treatment": "Remove infected leaves and apply mancozeb or a labelled grape leaf-spot fungicide per label; improve canopy airflow.",
        "prevention": "Prune for airflow, remove fallen leaves/debris, and avoid overhead watering.",
    }),
    ("citrus greening", {
        "treatment": "Citrus greening has no cure — confirm with local authorities/extension, remove and destroy infected trees as advised, and control Asian citrus psyllids.",
        "prevention": "Use certified disease-free nursery stock, control psyllid vectors, and report suspected cases to plant-health authorities.",
    }),
]

GENERIC = {
    "treatment": "Isolate/remove badly infected leaves and destroy them (do not compost). Photograph progression over a few days and confirm the diagnosis with a local agricultural extension officer before spraying; if a fungicide/bactericide is advised, use only a product labelled for this crop and disease, exactly per label.",
    "prevention": "Rotate crops, space and prune for airflow, water at the base in the morning, use clean seed/seedlings and disinfected tools, and remove crop debris at season end.",
}


def _normalise(label: str) -> str:
    return label.lower().replace("_", " ").replace("-", " ")


def advice_for(label: str) -> dict[str, str]:
    text = _normalise(label)
    for key, advice in TREATMENTS:
        if key in text:
            return advice
    return GENERIC


def is_healthy(label: str) -> bool:
    return "healthy" in _normalise(label)
