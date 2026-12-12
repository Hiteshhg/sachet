# Sachet – Scam Shield for India

A browser-based scam-message checker. The rule-based scanner runs locally in the browser and does not require a build step, server, or API key.

## Run locally
Open `index.html` in a modern browser.

## Publish with GitHub Pages
1. Create a **public** GitHub repository named `sachet`.
2. Upload `index.html`, `test.js`, and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/(root)`, then save.
6. Wait for GitHub Pages to finish publishing. The site URL will be `https://YOUR-GITHUB-USERNAME.github.io/sachet/`.

## Important limitation
The optional AI second-opinion feature uses `claude.use("sample")`, which is available only inside Claude Artifacts. On GitHub Pages, the rule-based scanner remains available, but the Claude second opinion will not work. Do not add an Anthropic API key to this public frontend.

## Test
With Node.js installed, run:

```bash
node test.js
```
