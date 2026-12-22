import os
import re
import urllib.request
import zipfile

mai_dir = r"D:\Projects\AGVRouterExplorer\data\raw\movingai"
os.makedirs(mai_dir, exist_ok=True)

html = urllib.request.urlopen("https://movingai.com/benchmarks/mapf/index.html", timeout=20).read().decode("utf-8", "ignore")
links = re.findall(r'href\s*=\s*["\']([^"\']+\.zip)["\']', html, re.I)
print("Found zip links:", links[:20])

# Download mapf-map.zip and mapf-scen-random.zip (or matching map/random zips)
wanted = [l for l in links if "mapf-map" in l or "scen-random" in l or any(t in l for t in ["empty-16-16", "random-32-32-10", "room-32-32-4", "warehouse-10-20-10-2-1"])]
if not wanted:
    wanted = ["mapf-map.zip", "mapf-scen-random.zip"]

for l in wanted:
    url = l if l.startswith("http") else "https://movingai.com/benchmarks/mapf/" + l.lstrip("/")
    fname = os.path.basename(url)
    out = os.path.join(mai_dir, fname)
    if not os.path.exists(out):
        print("Downloading", url)
        urllib.request.urlretrieve(url, out)
    print("Extracting", fname)
    with zipfile.ZipFile(out, "r") as zf:
        zf.extractall(mai_dir)

print("MovingAI files sample:", os.listdir(mai_dir)[:15])
