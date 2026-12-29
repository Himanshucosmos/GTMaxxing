"""Offline brief matcher. Python 3.9+, standard library only."""
import argparse
import json
import re
from pathlib import Path

DATA = Path(__file__).resolve().parents[1] / "resources.json"


def words(text):
    return set(re.findall(r"[\w]+", text.lower())) - set("a the to make with in of for on build an and my".split())


def route(brief):
    data = json.loads(DATA.read_text(encoding="utf-8"))
    terms = words(brief)
    scores = {}
    for key, skill in data["skills"].items():
        hits = {w for w in terms for tag in skill["tags"]
                if (w.startswith(tag[:-1]) if tag.endswith("*") else w == tag)}
        if key in brief.lower().split():
            scores[key] = 100
        elif hits:
            scores[key] = 3 * len(hits) + int(not key.endswith("-prototype"))
    if not scores:
        return {"skills": [], "hint": "Specify a medium or deliverable, e.g. camera keyframes, game, shader or API."}
    keys = sorted(scores, key=scores.get, reverse=True)[:5]
    domain = data["skills"][keys[0]]["studio"]
    def rank(text):
        return len(terms & words(text))
    options = data["studios"][domain]
    example = max(options, key=lambda a: rank(a["title"]))
    workflow = data["workflows"][domain]
    if example != options[0] or not rank(example["title"]) or not keys[0].endswith("-prototype"):
        workflow = data["skills"][keys[0]]["instructions"]
    tools = sorted(data["servers"], key=lambda a: rank(" ".join(a)), reverse=True)
    refs = sorted(data["references"], key=lambda a: rank(a[0]) + (a[2] == domain), reverse=True)
    return dict(studio=domain, skills=keys, workflow=workflow,
                brief=brief, example=example,
                tools=[u for u,p in tools if rank(u+" "+p)][:3],
                references=[a[:2] for a in refs if rank(a[0]) or a[2] == domain][:3],
                instructions={k:data["skills"][k]["instructions"] for k in keys})


if __name__ == "__main__":
    cli = argparse.ArgumentParser()
    cli.add_argument("brief")
    cli.add_argument("--context", action="store_true")
    args = cli.parse_args()
    result = route(args.brief)
    if args.context:
        print(json.dumps(result, indent=2))
    elif not result["skills"]:
        print(result["hint"])
    else:
        print("Studio   ", result["studio"])
        print("Skills   ", " + ".join(result["skills"]))
        print("Example  ", result["example"]["title"].split(" · ")[-1])
        print("Review   ", result["example"]["review"].split(". ")[0][:77])
        print("Details   Run again with --context")
