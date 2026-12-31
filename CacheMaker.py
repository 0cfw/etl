#!/usr/bin/env python3
"""
ETL Host - Cache Maker
Generates firmware-specific offline cache hints for the PS4 browser.
"""

import json
import os
import sys

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

FIRMWARE_EXPLOITS = {
    "4.50": ("haveabadtime", "bpf_double_free", "payload_450.bin"),
    "4.55": ("haveabadtime", "bpf_double_free", "payload_455.bin"),
    "5.05": ("haveabadtime", "bpf_double_free", "payload_505.bin"),
    "5.07": ("haveabadtime", "bpf_double_free", "payload_507.bin"),
    "6.00": ("cssfontface", "afterglow", "payload_600.bin"),
    "6.70": ("badopt", "sleirsgoevy", "payload_670.bin"),
    "6.72": ("badopt", "sleirsgoevy", "payload_672.bin"),
    "7.00": ("cssfontface", "lapse", "payload_700.bin"),
    "7.55": ("cssfontface", "lapse", "payload_755.bin"),
    "8.00": ("cssfontface", "lapse", "payload_800.bin"),
    "8.55": ("cssfontface", "lapse", "payload_855.bin"),
    "9.00": ("wobkot", "lapse", "payload_900.bin"),
    "9.60": ("wobkot", "lapse", "payload_960.bin"),
    "10.00": ("slopkit", "lapse", "payload_1000.bin"),
    "11.02": ("slopkit", "lapse", "payload_1102.bin"),
    "12.00": ("wobkot", "lapse", "payload_1200.bin"),
    "12.50": ("slopkit", "relapse", "payload_1250.bin"),
    "13.52": ("slopkit", "relapse", "payload_1352.bin"),
    "14.00": ("slopkit", "afterglow", "payload_1400.bin"),
    "14.04": ("slopkit", "afterglow", "payload_1404.bin"),
    "14.05": ("slopkit", "afterglow", "payload_1405.bin"),
}


def make_cache(firmware=None):
    cache_dir = os.path.join(BASE_DIR, "cache")
    os.makedirs(cache_dir, exist_ok=True)
    versions = [firmware] if firmware else list(FIRMWARE_EXPLOITS.keys())
    manifest = {}
    for fw in versions:
        if fw not in FIRMWARE_EXPLOITS:
            print(f"[!] Unsupported firmware: {fw}")
            continue
        userland, kernel, payload = FIRMWARE_EXPLOITS[fw]
        files = [
            f"exploits/userland/{userland}.js",
            f"exploits/kernel/{kernel}.js",
            f"payloads/{payload}",
            "includes/config.js",
            "includes/firmware_detect.js",
            "includes/exploit_manager.js",
            "includes/payload_loader.js",
        ]
        present = [f for f in files if os.path.exists(os.path.join(BASE_DIR, f))]
        manifest[fw] = {
            "userland": userland,
            "kernel": kernel,
            "payload": payload,
            "files": present,
        }
        cache_file = os.path.join(cache_dir, f"cache_{fw}.json")
        with open(cache_file, "w", encoding="utf-8") as fp:
            json.dump(manifest[fw], fp, indent=2)
        print(f"[+] Generated cache_{fw}.json ({len(present)} files)")

    with open(os.path.join(cache_dir, "manifest.json"), "w", encoding="utf-8") as fp:
        json.dump(manifest, fp, indent=2)
    print("[+] Cache manifest written.")


if __name__ == "__main__":
    target = sys.argv[1] if len(sys.argv) > 1 else None
    make_cache(target)
