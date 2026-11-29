# Portfolio, Orion inspired layout

An original static portfolio site for Abubakar Mughal, Web Developer and Automation Expert.

Interactive layout ideas were used as inspiration only. All copy, project names, branding and visuals on this site are Abubakar's own portfolio content or stock photos from Unsplash. No text, images, pricing or assets were copied from any other site.

## Files

- `index.html`, the page
- `styles.css`, the styling, responsive for phone and desktop
- `script.js`, all of the interactivity, no libraries needed

## What is interactive

1. **Demo timeline.** Pick a brief chip or type your own brief, then press Play or Build the plan. A mock 30 second timeline plays in about 9 seconds: the playhead moves across Scenes, Captions and Polish tracks, captions appear in the preview stage in time with the playhead, the current clips highlight, and the five plan steps fill in. Play and Pause, Restart, the scrub slider, and clicking on the timeline to move the playhead all work.
   The opening brief is CampusVerse, matching the portfolio order.
2. **Meet the team.** Five human interactive agents with Unsplash portrait photos: Layla (CampusVerse Library), Rayan (CampusVerse Cafe), Maya (Hash Movies), Omar (o1e Mortgage) and Sana (Hermes and AI automation). They pop in with a staggered animation and gently bob, a different one pops larger every 3 seconds with a speech bubble, and clicking a person makes them active with their own line and detail. They are buttons, so they work with a keyboard too.
3. **Clickable cards.** Clicking a project card or a skill card pops up the related agent and updates the speech bubble. Skill cards also work with Enter and Space on a keyboard. There is no before-and-after slider and there are no project or skill detail panels.

## Project order

The order matches the main portfolio, most recent first:

1. CampusVerse, shown first and open by default in the interactive preview
2. Hash Movies
3. o1e Mortgage
4. Hermes
5. Daily Report Automation

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000

## Live

Pushed to GitHub at MuhmmadAbubakar/-Portfolio-Orion (note the leading hyphen in the repo name) and live on Netlify as portfolio-orion: https://portfolio-orion.netlify.app/
