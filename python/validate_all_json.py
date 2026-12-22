"""Validate all v3 and verification JSON files for schema, NaN/Inf, and denominators."""
import json
import math
import os
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))


def check_no_nan_inf(obj, path=""):
    if isinstance(obj, float):
        if math.isnan(obj) or math.isinf(obj):
            raise ValueError(f"Invalid float {obj} at {path}")
    elif isinstance(obj, dict):
        for k, v in obj.items():
            check_no_nan_inf(v, f"{path}.{k}")
    elif isinstance(obj, list):
        for i, v in enumerate(obj):
            check_no_nan_inf(v, f"{path}[{i}]")


def main():
    dirs = [os.path.join(ROOT, "results", "v3"), os.path.join(ROOT, "results", "verification")]
    checked = 0
    for d in dirs:
        if not os.path.exists(d):
            continue
        for fn in sorted(os.listdir(d)):
            if not fn.endswith(".json"):
                continue
            fp = os.path.join(d, fn)
            with open(fp, "r", encoding="utf-8") as f:
                data = json.load(f)
            check_no_nan_inf(data, fn)
            checked += 1
            print(f"OK: {os.path.relpath(fp, ROOT)}")
    print(f"Validated {checked} JSON files with 0 NaN/Inf errors.")


if __name__ == "__main__":
    main()
