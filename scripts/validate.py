import json, os, sys
root = os.path.dirname(os.path.abspath(__file__)) if '__file__' in dir() else os.getcwd()
tokens = json.load(open("tokens/tokens.json"))
brands = tokens["brand"]
errors = []
for slug, data in brands.items():
    if not os.path.exists(f"brands/{slug}.md"): errors.append(f"missing brands/{slug}.md")
    if not os.path.exists(f"assets/palettes/{slug}.png"): errors.append(f"missing palette {slug}")
css = open("tokens/tokens.css").read()
for slug in brands:
    if f"--{slug}-primary" not in css: errors.append(f"tokens.css missing {slug}")
print(f"brands in tokens: {len(brands)}")
print("ERRORS:", errors if errors else "none")
sys.exit(1 if errors else 0)
