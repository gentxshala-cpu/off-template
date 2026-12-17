#!/usr/bin/env python3
"""Two ways to use a skill from your own app.

A) Skills API (after upload_skills.py): Claude reads the skill files itself.
    python use_skill.py api <skill_id> "Design a 4:5 launch post for a ceramics studio"

B) No upload: the app sends SKILL.md, one style.md and that style's reference
   images in the request itself.
    python use_skill.py direct wildcard neo-brutalism "Portfolio site for a sound designer"
"""
import base64, json, os, sys
import anthropic

client = anthropic.Anthropic()
SKILLS = os.path.join(os.path.dirname(__file__), "..", "plugins", "off-template", "skills")


def via_skills_api(skill_id, brief):
    return client.messages.create(
        model="claude-opus-5-5",
        max_tokens=16000,
        container={"skills": [{"type": "custom", "skill_id": skill_id, "version": "latest"}]},
        tools=[{"type": "code_execution_20260521", "name": "code_execution"}],
        messages=[{"role": "user", "content": brief}],
    )


def direct(skill, style, brief):
    root = os.path.join(SKILLS, skill)
    manifest = json.load(open(os.path.join(root, "manifest.json")))
    entry = next(s for s in manifest["styles"] if s["slug"] == style)
    system = open(os.path.join(root, "SKILL.md")).read()
    guide = open(os.path.join(root, entry["guide"])).read()
    content = [{"type": "text", "text": f"Style guide for {entry['name']}:\n\n{guide}\n\nMood board images follow."}]
    for ref in entry["refs"]:
        data = base64.b64encode(open(os.path.join(root, ref["path"]), "rb").read()).decode()
        content.append({"type": "image", "source": {"type": "base64", "media_type": "image/jpeg", "data": data}})
    content.append({"type": "text", "text": f"Brief: {brief}"})
    with client.messages.stream(
        model="claude-opus-5-5",
        max_tokens=64000,
        system=system,
        messages=[{"role": "user", "content": content}],
    ) as stream:
        return stream.get_final_message()


if __name__ == "__main__":
    mode = sys.argv[1]
    msg = via_skills_api(sys.argv[2], sys.argv[3]) if mode == "api" else direct(sys.argv[2], sys.argv[3], sys.argv[4])
    if msg.stop_reason == "refusal":
        sys.exit("The request was declined.")
    print("".join(b.text for b in msg.content if b.type == "text"))
