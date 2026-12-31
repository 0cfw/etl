# ETL Host ⚡ — LITE (PS4 Optimized)

> Neon + Japanese-styled PS4 exploit host with **real upstream exploit chains from
> [WebKitty](https://github.com/ArabPixel/WebKitty)** wired in (`src/`, `includes/js/`,
> `includes/payloads/HEN/`). Heavy animations removed for smooth PS4 browser performance.
> Original `ETL-Host` folder is untouched. See [ATTRIBUTION.md](ATTRIBUTION.md).

---

## 🌟 Features

- **Real exploit chains**: Have A Bad Time + BPF Double Free (4.50–5.07), Bad Hoist (6.7x),
  CSSFontFace + Afterglow (6.xx), PSFree + Lapse (7.00–9.60), Wobkot / Slopkit +
  Lapse / Netctrl / Relapse / Afterglow (9.00–14.02), EXPLO (14.05)
- **Auto firmware detection** from the PlayStation browser User-Agent
- **HEN Selector**: Standard HEN (PS4HEN), **nexHEN** (recommended), GoldHEN
  (bundled v2.4b19.3 or your own versioned `.bin` in `payloads/`)
- **Neon + Japanese UI**: cyan/magenta glow, static grid, sakura petals — no heavy blur/JS loops
- **Live exploit console** showing real upstream exploit output


## 📦 Payloads (already bundled)

WebKitty's HEN binaries are included in `includes/payloads/HEN/`:

| HEN choice | File used |
| --- | --- |
| nexHEN (default) | `includes/payloads/HEN/nexHEN-ps4.bin` |
| Standard HEN | `includes/payloads/HEN/PS4HEN.bin` (4.55/4.74 variants included) |
| GoldHEN | `payloads/goldhen_<version>.bin` if present, else `includes/payloads/HEN/goldhen_v2.4b19.3.bin` |

To use a specific GoldHEN version, drop `goldhen_6.00.bin` … `goldhen_6.08.bin`
into `payloads/` (or use the bundled versions by keeping the default).

---

## 🗂️ Structure

```
ETL-Host-Lite/
├── index.html            # Neon home + HEN selector
├── exploit.html          # Jailbreak page (loads real WebKitty engine)
├── cache.html
├── ATTRIBUTION.md        # Upstream WebKitty credits
├── styles/               # Lightweight neon + Japanese styles
├── js/                   # main.js, exploit.js, sakura.js (Lite UI)
├── includes/
│   ├── etl-bridge.js     # Connects the neon UI to WebKitty's jailbreak()
│   ├── firmware_detect.js
│   ├── js/               # Real WebKitty engine (storage, firmware, jailbreak, utilities, HENs, deliverPayload)
│   └── payloads/HEN/     # Real nexHEN / GoldHEN / PS4HEN binaries
├── src/                  # Real WebKitty exploit chains (144 files)
└── payloads/             # Optional custom GoldHEN .bin files
```

---

## 📜 License

AGPL-3.0-or-later (see [LICENSE](LICENSE) and [ATTRIBUTION.md](ATTRIBUTION.md)).
