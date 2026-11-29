# Portfolio — Red Carpet Fly-Through

A 3D fly-through portfolio for Abubakar Mughal, Web Developer and Automation Expert, built like the reference Abubakar sent on 2026-11-29: a long carpet receding in perspective on a dark ground, everything laid out on the carpet, titles standing beside the carpet along the path.

This version replaces the space tunnel version. There is no centre glass panel, no starfield, no gates.

## How it works

- A fixed Three.js canvas fills the screen. A deep red carpet with gold edges unrolls along the Z axis from a carpet roll at the start, on near-black ground with faint white line-drawn blocks either side, like sketches in the dark.
- Scroll to travel down the carpet, or press **Fly** for auto travel, with a speed slider, Pause, and Restart. The mouse steers slightly, arrow keys nudge the travel.
- At each stop there is a gold line across the carpet, the project's full details laid flat ON the carpet as a printed sheet you fly over, and the project title standing on a sign beside the carpet, alternating left and right along the Z axis, as in the reference.
- The bottom bar is solid, not glass: it shows the current stop name and the controls. **All details as text** opens every detail in plain text, which is also the fallback if WebGL is unavailable.

## Stops on the carpet, in order

1. Start — Abubakar Mughal intro
2. CampusVerse — Next.js 14, React Three Fiber, Three.js, Zoom Meeting SDK; Library, Course Rooms, Cafe Bar, TV and Game Room; Layla and Rayan
3. Hash Movies — Astro, ratings directly from TMDB, trailers through YouTube, API key never on the site
4. o1e Mortgage — GoHighLevel CRM, pipelines and sub accounts, Encompass app pulling loan data to a dashboard with user stats
5. Hermes — local AI agent, Hermes Agent, Ollama, Qwen, 21 tools, 52 skills, replies on WhatsApp
6. Daily Report Automation — Power Automate in Microsoft Teams at Hashturn, EOD forms posted to the Daily Report channel, shifts and time off in the same system
7. Chessy — first released game, Play chess and become Chessy, on itch.io: https://abmu2713.itch.io/chessy
8. Skills — Web Development, AI Agents and Automation, GoHighLevel, Game Development, Next.js and React, E-commerce Development
9. Experience — HL Pro Tools, Hashturn, o1e Mortgage, plus certificates and education in the text view
10. Contact — Multan, Pakistan, Calendly, email, LinkedIn, GitHub

## Files

- `index.html`, `styles.css`, `script.js` (Three.js r128 from cdnjs, panel and title textures drawn in code on canvas, no build step, no Canva)

## Run it locally

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000 — scroll, or press Fly.

## Live

Repo: MuhmmadAbubakar/-Portfolio-Orion (note the leading hyphen in the repo name). Netlify: https://portfolio-orion.netlify.app/ — this red carpet version is built locally first and pushed only on Abubakar's go-ahead.
