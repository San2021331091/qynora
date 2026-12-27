"""Download the plant-disease checkpoint into ml-service/models/.

Weights are not committed to git (see .gitignore); run this once after
cloning / installing requirements:

    .venv/bin/python download_model.py

Uses huggingface_hub snapshot_download, falling back to a direct HTTPS
download of the needed files if the Hub client cannot reach the Hub
(e.g. behind some proxies).
"""
import shutil
import urllib.request
from pathlib import Path

MODEL_ID = "linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification"
DEST = Path(__file__).resolve().parent / "models" / "plant-disease"
FILES = ["config.json", "preprocessor_config.json", "pytorch_model.bin",
         "README.md", "all_results.json", "eval_results.json"]


def via_hub() -> None:
    from huggingface_hub import snapshot_download

    snapshot_download(repo_id=MODEL_ID, local_dir=str(DEST), allow_patterns=FILES)


def via_https() -> None:
    import subprocess

    for name in FILES:
        url = f"https://huggingface.co/{MODEL_ID}/resolve/main/{name}"
        print(f"  {url}")
        try:
            with urllib.request.urlopen(url, timeout=60) as resp, open(DEST / name, "wb") as fh:
                shutil.copyfileobj(resp, fh)
        except Exception:  # noqa: BLE001 - some proxies break urllib; curl handles them
            subprocess.run(
                ["curl", "-fsSL", "-m", "300", "-o", str(DEST / name), url],
                check=True,
            )


def main() -> None:
    DEST.mkdir(parents=True, exist_ok=True)
    try:
        via_hub()
    except Exception as exc:  # noqa: BLE001 - fall back to plain HTTPS
        print(f"huggingface_hub download failed ({exc!r}); trying direct HTTPS...")
        via_https()
    total = sum(p.stat().st_size for p in DEST.rglob("*") if p.is_file())
    print(f"Downloaded {MODEL_ID}\n  -> {DEST}\n  total size: {total / 1e6:.1f} MB")
    for p in sorted(DEST.rglob("*")):
        if p.is_file():
            print(f"  {p.relative_to(DEST)}  {p.stat().st_size / 1e6:.2f} MB")


if __name__ == "__main__":
    main()
