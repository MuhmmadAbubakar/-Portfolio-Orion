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
2. **Meet the team, and chat with them.** Five human interactive agents with Unsplash portrait photos: Layla (CampusVerse Library), Rayan (CampusVerse Cafe), Maya (Hash Movies), Omar (o1e Mortgage) and Sana (Hermes and AI automation). The active agent moves to the front and centre while the others step back, hover makes one wave, clicking makes one jump, and a speech bubble appears above the active person. Under the bubble is a real chat box: type a question (or tap one of the 3 to 4 quick questions, which change per person) and the agent types, then answers in character about CampusVerse, Hash Movies, o1e Mortgage, Hermes, the daily report automation, skills, and booking a call. Project and skill cards pop the related agent with a project-specific line. Rotation pauses while you chat or hover and resumes after about 10 seconds idle. The chat runs entirely on the page, nothing is sent to a server.
3. **Remi, the 3D mascot.** An original mascot inspired by Abubakar's favourite maid-style anime look, inspired only and not a copy of any existing character. She is a detailed chibi figure built in code from shaped Three.js geometry (no model file), shown full-body in a tall portrait canvas (180 by 300) docked at the left side: big head with light sky-blue bob hair, straight bangs, longer side strands and a small black X hair clip; gently closed curved eyes, a tiny mouth and pink blush; a white frilled maid headdress with a small black centre ribbon; and a black maid dress with puff sleeves, white frill cuffs and collar, a black neck bow, a corset waist with white lacing, a lathe-turned flared skirt with a white frilled hem, and a long white apron down the front, with dark stockings and black shoes stepping below the skirt. She walks left and right and turns at the ends, and performs on her own: head tilts, swaying, bowing, spinning, jumping and waving. Clicking her makes her wave, spin, jump or bow, reverses her walk and rotates her speech lines. She points out new sections as you scroll, her head follows your mouse a little, and after about 20 seconds idle she dozes off with a small Z bubble until you interact again. If Three.js or WebGL is unavailable she falls back to a simple labelled placeholder and the rest of the site works as normal.
4. **Clickable cards.** Clicking a project card or a skill card pops up the related agent and updates the speech bubble. Skill cards also work with Enter and Space on a keyboard. There is no before-and-after slider and there are no project or skill detail panels.

## Project order

The order matches the main portfolio, most recent first:

1. CampusVerse, shown first and open by default in the interactive preview
2. Hash Movies
3. o1e Mortgage
4. Hermes
5. Daily Report Automation
6. Chessy, his first released game, on itch.io: https://abmu2713.itch.io/chessy — Play chess and become Chessy (Game Development, Chess). Clicking its card pops up Rayan with a Chessy line, and the agents can answer questions about it in chat.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000

## Live

Pushed to GitHub at MuhmmadAbubakar/-Portfolio-Orion (note the leading hyphen in the repo name) and live on Netlify as portfolio-orion: https://portfolio-orion.netlify.app/
