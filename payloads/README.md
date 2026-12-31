# Payloads

Drop your actual `.bin` payload files here. ETL Host references these filenames:

| Filename | Description |
| --- | --- |
| `hen_standard.bin` | Standard HEN |
| `nexhen.bin` | nexHEN (recommended) |
| `goldhen.bin` / `goldhen_6.XX.bin` | GoldHEN (version specific) |
| `payload_450.bin` ... `payload_1405.bin` | Firmware-specific kernel payloads |
| `payload_loader.bin` | Generic payload loader |

> **Important:** Binary payloads are not included in this repository due to size and licensing.
> Download official releases from the upstream projects (GoldHEN, nexHEN, HEN) and place
> the `.bin` files in this folder before running the exploit on your console.

Commit your `.bin` files along with the rest of the repo for GitHub Pages hosting.
The exploit page checks `payloads/<name>.bin` with a HEAD request on load and shows
`Payload detected` or `Payload missing` in the console log.

> Note: the `exploits/*.js` files are structural scaffolds, not real WebKit/kernel exploits.
> The page never reports a fake jailbreak — it only shows success when the loaded chain
> sets `window.etlKernelSuccess = true`. Wire in real upstream exploit chains for a functional jailbreak.
