# Portfolio — 3D Fly-Through

A 3D fly-through portfolio site for Abubakar Mughal, Web Developer and Automation Expert.

This version replaces the previous Orion-style layout completely: no demo timeline, no agents, no mascot, no sliders or cards. The whole page is one 3D flight.

## How it works

- A fixed Three.js canvas fills the screen: a starfield tunnel with a glowing ring gate and floating panels for each waypoint, each in its own colour.
- Scroll to fly forward (the page is tall on purpose), or press **Fly** for auto flight, with a speed slider, Pause, and Restart.
- Moving the mouse steers the camera. Arrow keys / Page Up / Page Down nudge the flight when auto fly is on.
- The centre panel shows the full details of the waypoint you are passing, and the dots on the right jump straight to a waypoint.
- **All details as text** opens a plain text version with every project, skill, experience, certificate and education detail, which is also the fallback if WebGL is unavailable.

## Waypoints, in order

1. Start — Abubakar Mughal intro
2. CampusVerse — Next.js 14, React Three Fiber, Three.js, Zoom Meeting SDK; Library, Course Rooms, Cafe Bar, TV and Game Room; Layla and Rayan
3. Hash Movies — Astro, ratings directly from TMDB, trailers through YouTube, API key never on the site
4. o1e Mortgage — GoHighLevel CRM, pipelines and sub accounts, Encompass app pulling loan data to a dashboard with user stats
5. Hermes — local AI agent, Hermes Agent, Ollama, Qwen, 21 tools, 52 skills, replies on WhatsApp
6. Daily Report Automation — Power Automate in Microsoft Teams at Hashturn, EOD forms posted to the Daily Report channel, shifts and time off in the same system
7. Chessy — first released game, Play chess and become Chessy, on itch.io: https://abmu2713.itch.io/chessy
8. Skills — Web Development, AI Agents and Automation, GoHighLevel, Game Development, Next.js and React, E-commerce Development
9. Experience — HL Pro Tools, Hashturn, o1e Mortgage (full details in the text view, plus certificates and education)
10. Contact — Multan, Pakistan, Calendly, email, LinkedIn, GitHub

## Files

- `index.html`, `styles.css`, `script.js` (Three.js r128 from cdnjs, no build step)

## Run it locally

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000 — scroll, or press Fly.

## Live

Repo: MuhmmadAbubakar/-Portfolio-Orion (note the leading hyphen in the repo name). Netlify: https://portfolio-orion.netlify.app/ — this 3D version is built locally first and pushed only on Abubakar's go-ahead.
