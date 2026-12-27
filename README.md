# GaugeRecall

Read a printed comma-separated inspection record with self-hosted Tesseract.js and English recognition data. Verify the draft before importing. A cosine nearest-neighbour model suggests dimensional or visual labels, but inclusion in a May 2027 investigation uses only tool IDs and dates. Test high-quality printed inputs. OCR can misread IDs and is not a quality release decision.

[Open the demo](https://gaugerecall-vicky2k7.vercel.app)

## Run locally

From the repository root, run `npm ci && npm run build && python -m http.server 8000 --directory dist` and open the printed address. Use Python 3 and Node 24 for the relevant commands. Vercel dev requires Vercel authentication. No secrets belong in source control.

## Data and limits

The examples are fictional. Save on device uses IndexedDB. Restore recalculates the inputs. Delete saved records on shared machines. No cross-device account sync. 

## Browser checks

Install Python Playwright, run `python -m playwright install chromium`, then `python test.py`. To use another Chromium binary, set CHROME. The test exercises the local core at 375 and 1280 pixels. External services require separate testing.

## Review portability
Save on device, then use Backup JSON on a saved review. Import on another device using the file chooser under Saved reviews. Only the two core inputs are included. Results are recalculated. No API responses, publication keys or supplemental controls are transferred. Treat exports as private. Deleting a local record does not remove downloads.
