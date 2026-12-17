#!/usr/bin/env python3
"""Pack one skill folder into a single JSON file (text inline, images base64).

    python make_bundle.py ../plugins/off-template/skills/wildcard wildcard.bundle.json

Your app reads bundle["manifest"] for the style list and bundle["files"][path]
for any file. Images carry "mime" and base64 "content".
"""
import base64, json, os, sys

src, out = sys.argv[1], sys.argv[2]
manifest = json.load(open(os.path.join(src, "manifest.json")))
files = {}
for rel in manifest["files"]:
    data = open(os.path.join(src, rel), "rb").read()
    if rel.endswith((".jpg", ".jpeg", ".png", ".webp")):
        mime = "image/png" if rel.endswith(".png") else "image/webp" if rel.endswith(".webp") else "image/jpeg"
        files[rel] = {"encoding": "base64", "mime": mime, "content": base64.b64encode(data).decode()}
    else:
        files[rel] = {"encoding": "utf-8", "content": data.decode("utf-8")}
json.dump({"manifest": manifest, "files": files}, open(out, "w"), ensure_ascii=False)
print(f"{out}: {len(files)} files, {os.path.getsize(out) / 1e6:.1f} MB")
