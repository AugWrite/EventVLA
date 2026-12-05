# Project website

The public project page is built from `site/`, using plain HTML, CSS, and JavaScript. It has no build dependencies, external fonts, analytics, or tracking scripts.

## Edit content

- `site/index.html`: page copy and bilingual English/Chinese text.
- `site/style.css`: responsive layout and visual style.
- `site/app.js`: video library and playback, reported result values, event timeline, and language switching.
- `site/assets/`: figures, task illustrations, demonstration footage, and the `motion/` rollout library.
- `site/resources.json`: paper, dataset, and BibTeX links.

To add the paper or data later, replace the corresponding `null` in `site/resources.json` with an HTTPS URL. Add the verified BibTeX as a JSON string when citation details are available. Until then, the page displays an explicit forthcoming status.

The task and aggregate values on the page come from the current manuscript, not from historical backup result tables. The HangMugs video is a recorded demonstration from the event audit; it is not presented as a policy evaluation rollout. The opening film wall and nine-task video library use historical Fixed–TCP rollouts, with checkpoint and outcome labels. These are not EventVLA main-checkpoint videos. Figure and video metadata are documented in [website-sources.md](website-sources.md).

## Local preview

```bash
python3 -m http.server 8000 --directory site
```

Open `http://localhost:8000`. For seeking within long videos, use a preview server that supports HTTP byte-range requests. GitHub Pages supports these requests.

## GitHub Pages

The published files live at the root of `gh-pages`. The deployment workflow republishes `site/` when it changes on `main`, then requests the native branch-based Pages build. Deployment stays on the repository's permitted `gh-pages` branch.

If Pages is not enabled yet, open repository **Settings → Pages**, select **Deploy from a branch**, choose **gh-pages** and **/(root)**, and save.

Expected project URL: `https://augwrite.github.io/EventVLA/`.
