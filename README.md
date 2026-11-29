# Portfolio — The Portfolio House

A portfolio built as a 3D house for Abubakar Mughal, Web Developer and Automation Expert. This version replaces the red carpet version, following the full house idea Abubakar described on 2026-11-29.

## The house

No page header, no page scrollbar, no side dots. The house is one full screen; you walk room to room with the bottom bar buttons or the arrow keys, and the camera glides between rooms.

1. **Entrance Hall** — name plaque, the front door with a contact plaque, a red rug, and the three experience roles framed on the wall (HL Pro Tools, Hashturn, o1e Mortgage).
2. **Living Room** — a big TV on the wall **playing Hash Movies** (the screen animates: poster colours cycle, ratings change, a play bar runs), a sofa and coffee table, framed posters for o1e Mortgage, Hermes, Daily Report Automation and Chessy, and a **staircase going up** on the right.
3. **Kitchen of Skills** — the skills, served as food: a big menu board listing all six skills, a fridge with the skills held on by magnets, recipe cards for Hermes and the Daily Report Automation, counters, cabinets, a stove and a pot.
4. **Upstairs Office** — a desk with a **computer showing CampusVerse open and running** (the campus map animates, rooms light up as the player moves), a **library bookshelf** full of books, and beside it the **certificates and education hanging on the wall**: the Coursera certificate as a framed certificate, the IBM SkillsBuild Introduction to AI course completion (labelled a completion, not a certificate), and an education frame for UCP, Government Science College and Government Millat High School. On a pedestal stands a **gold GitHub trophy**: it slowly turns, the cursor changes over it, and **clicking it opens https://github.com/MuhmmadAbubakar**.

**All details as text** in the bottom bar opens every project, skill, role, certificate and education detail in plain text, which is also the fallback if WebGL is unavailable.

## Files

- `index.html`, `styles.css`, `script.js` (Three.js r128 from cdnjs; every screen, poster, certificate and board is a canvas texture drawn in code; no build step)

## Run it locally

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000 and use Next room or the arrow keys.

## Live

Repo: MuhmmadAbubakar/-Portfolio-Orion (note the leading hyphen in the repo name). Netlify: https://portfolio-orion.netlify.app/ — this house version is built locally first and pushed only on Abubakar's go-ahead.
