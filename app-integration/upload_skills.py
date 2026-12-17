#!/usr/bin/env python3
"""Upload both skills to your Anthropic workspace with the Skills API.

    pip install anthropic
    ant auth login            # or set ANTHROPIC_API_KEY
    python upload_skills.py

Prints each skill's id. Save them: your app passes them in container.skills.
"""
import os
import anthropic
from anthropic.lib import files_from_dir

ROOT = os.path.join(os.path.dirname(__file__), "..", "plugins", "off-template", "skills")
client = anthropic.Anthropic()

for name in ("wildcard", "contact-sheet"):
    skill = client.skills.create(files=files_from_dir(os.path.join(ROOT, name)))
    print(f"{name}: {skill.id} (version {skill.latest_version_id})")
