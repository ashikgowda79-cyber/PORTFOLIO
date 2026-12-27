# Ashik S P

Use Node 22 or newer and run npm ci followed by npm run dev.
For production run npm run build and serve out/ at the domain root.
To test the exported site run python3 -m http.server 4173 --directory out, then node test.mjs in another terminal with Chromium installed at /usr/bin/chromium.

The portrait is a generated cutout based on the supplied photo. Replace public/ashik.webp with a transparent portrait if desired.
The original PDF in public/resume retains all its contents, including the CGPA.

## Repository review

The GitHub API returned 19 public repositories in one page of 100. The ten featured entries in app/data.ts link directly to source. The résumé describes a broader Multimodal AI implementation than the public index.html. The site describes both separately. Live deployment links were omitted as their availability was unconfirmed.

Other repositories reviewed and excluded from the main selection
- ai_agent, chargechip, opencv_pro and PORTFOLIO had zero reported size.
- customer_agent, LegacyLens, notex, todolist and traficking were forks without a clearly documented individual contribution in the supplied materials.
