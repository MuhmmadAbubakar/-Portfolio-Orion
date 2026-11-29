(function () {
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  var navToggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') nav.classList.remove('is-open'); });
  }

  // 1) Interactive demo: prompt picker, mock timeline, moving playhead, captions
  var DURATION = 30000; // mock timeline length in ms (30 seconds on the ruler)
  var PLAY_MS = 9000;   // real time it takes to play the whole mock timeline
  var briefs = {
    campus: {
      label: '3D campus, CampusVerse',
      text: 'Build a 3D campus students can walk around and join classes from',
      result: 'CampusVerse: a 3D lobby with Library, Course Rooms, Cafe Bar and TV and Game Room, characters to talk to, and Zoom meetings inside the rooms.',
      kicker: 'CampusVerse preview',
      scenes: [['Lobby', 0, 30], ['Library', 30, 28], ['Cafe Bar', 58, 20], ['Game Room', 78, 22]],
      captions: [[0, 'Welcome to the lobby. This is where every visit starts.'], [22, 'Step into the Library and meet Layla, the librarian.'], [48, 'Course Rooms are next, with real Zoom meetings inside.'], [72, 'Grab a coffee from Rayan in the Cafe Bar.'], [90, 'That is CampusVerse, a campus you can walk around.']],
      polish: [['Walk cycle', 8, 34], ['Doors open', 46, 24], ['Labels tidy', 74, 20]]
    },
    movie: {
      label: 'Movie site',
      text: 'Build a movie site with search, ratings and trailers',
      result: 'A fast movie discovery site with search, trending and top rated films, ratings from TMDB and trailers through YouTube.',
      kicker: 'Hash Movies preview',
      scenes: [['Home', 0, 26], ['Search', 26, 30], ['Movie page', 56, 26], ['Trailer', 82, 18]],
      captions: [[0, 'Start on the home page, with trending films up front.'], [24, 'Search finds a film in a couple of keystrokes.'], [52, 'Every page shows a real rating pulled from TMDB.'], [76, 'Trailers play through YouTube, right on the page.'], [92, 'Fast, simple, and built with Astro.']],
      polish: [['Fast load', 6, 30], ['Ratings live', 42, 28], ['Phone check', 76, 18]]
    },
    automation: {
      label: 'Daily reports',
      text: 'Automate end of day reports so the team channel updates itself',
      result: 'A Power Automate flow in Microsoft Teams. A submitted form posts to the Daily Report channel, with shifts, clock in and out, and time off in the same system.',
      kicker: 'Daily Report Automation preview',
      scenes: [['Form sent', 0, 28], ['Flow runs', 28, 30], ['Channel post', 58, 24], ['Team sees it', 82, 18]],
      captions: [[0, 'A team member submits the end of day form.'], [26, 'Power Automate picks it up straight away.'], [54, 'The report posts itself in the Daily Report channel.'], [78, 'No chasing, no copy and paste, no missed reports.'], [92, 'Shifts and time off live in the same system.']],
      polish: [['No chasing', 10, 32], ['Auto post', 48, 26], ['Clear record', 78, 16]]
    },
    crm: {
      label: 'CRM follow up',
      text: 'Set up GoHighLevel follow up so no lead is forgotten',
      result: 'A clean CRM with pipelines, calendars and workflows that follow up, book appointments and keep conversations in order.',
      kicker: 'CRM follow up preview',
      scenes: [['New lead', 0, 24], ['Follow up', 24, 32], ['Booking', 56, 24], ['Reminder', 80, 20]],
      captions: [[0, 'A new lead lands in the pipeline.'], [24, 'The workflow follows up without anyone remembering to.'], [52, 'A calendar offer goes out and the call gets booked.'], [76, 'Reminders keep the appointment from slipping.'], [92, 'That is follow up that happens reliably, every time.']],
      polish: [['Pipeline clean', 8, 30], ['Messages timed', 44, 28], ['Calendar set', 76, 18]]
    }
  };

  var briefInput = document.getElementById('briefInput');
  var runBtn = document.getElementById('runDemo');
  var playBtn = document.getElementById('playDemo');
  var restartBtn = document.getElementById('restartDemo');
  var scrub = document.getElementById('timelineScrub');
  var demoTitle = document.getElementById('demoTitle');
  var demoTime = document.getElementById('demoTime');
  var demoStatus = document.getElementById('demoStatus');
  var demoResult = document.getElementById('demoResult');
  var demoProgress = document.getElementById('demoProgress');
  var playerCaption = document.getElementById('playerCaption');
  var playerKicker = document.getElementById('playerKicker');
  var timeCurrent = document.getElementById('timeCurrent');
  var playhead = document.getElementById('playhead');
  var sceneTrack = document.getElementById('sceneTrack');
  var captionTrack = document.getElementById('captionTrack');
  var polishTrack = document.getElementById('polishTrack');
  var steps = Array.prototype.slice.call(document.querySelectorAll('[data-step]'));
  var currentKey = 'campus'; // CampusVerse first, matching the portfolio order
  var currentBrief = briefs.campus;
  var timers = [];
  var rafId = null;
  var playing = false;
  var elapsed = 0; // ms on the mock 30 second ruler
  var lastStamp = null;

  function clearTimers() { timers.forEach(function (t) { clearTimeout(t); }); timers = []; }
  function fmt(ms) { var s = Math.round(ms / 1000); return '0:' + (s < 10 ? '0' + s : s); }

  function buildClips(track, items, cls) {
    if (!track) return;
    track.innerHTML = '';
    items.forEach(function (it) {
      var el = document.createElement('span');
      el.className = 'clip ' + cls;
      el.style.left = it[1] + '%';
      el.style.width = it[2] + '%';
      el.textContent = it[0];
      el.setAttribute('data-start', it[1]);
      track.appendChild(el);
    });
  }

  function renderTimeline() {
    buildClips(sceneTrack, currentBrief.scenes, '');
    var caps = currentBrief.captions.map(function (c, i) {
      var end = (i + 1 < currentBrief.captions.length) ? currentBrief.captions[i + 1][0] : 100;
      return ['Caption ' + (i + 1), c[0], Math.max(8, end - c[0])];
    });
    buildClips(captionTrack, caps, 'cap');
    buildClips(polishTrack, currentBrief.polish, 'pol');
    if (playerKicker) playerKicker.textContent = currentBrief.kicker;
  }

  function positionPlayhead() {
    var pct = elapsed / DURATION;
    if (playhead && sceneTrack) {
      var lane = sceneTrack;
      playhead.style.left = (lane.offsetLeft + pct * lane.offsetWidth) + 'px';
    }
    if (scrub) scrub.value = Math.round(elapsed);
    if (timeCurrent) timeCurrent.textContent = fmt(elapsed);
    if (demoProgress) demoProgress.style.width = (pct * 100) + '%';
    // captions
    var active = currentBrief.captions[0];
    currentBrief.captions.forEach(function (c) { if (pct * 100 >= c[0]) active = c; });
    if (playerCaption && active) playerCaption.textContent = active[1];
    // highlight current clips
    document.querySelectorAll('#demoPlayer .clip').forEach(function (el) {
      var start = Number(el.getAttribute('data-start'));
      var w = parseFloat(el.style.width) || 0;
      el.classList.toggle('is-current', pct * 100 >= start && pct * 100 < start + w);
    });
    // steps follow the playhead in fifths
    var done = Math.min(steps.length, Math.floor(pct * steps.length) + (elapsed > 0 ? 1 : 0));
    if (elapsed === 0) done = 0;
    steps.forEach(function (li, i) {
      li.classList.toggle('is-done', i < done);
      li.classList.toggle('is-on', i === done - 1);
    });
    if (demoTime) demoTime.textContent = done + ' of ' + steps.length + ' steps done';
  }

  function stopPlay(label) {
    playing = false;
    lastStamp = null;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    if (playBtn) { playBtn.textContent = 'Play'; playBtn.setAttribute('aria-pressed', 'false'); }
    if (label && demoStatus) demoStatus.textContent = label;
  }

  function tick(stamp) {
    if (!playing) return;
    if (lastStamp === null) lastStamp = stamp;
    var deltaReal = stamp - lastStamp;
    lastStamp = stamp;
    elapsed += deltaReal * (DURATION / PLAY_MS);
    if (elapsed >= DURATION) {
      elapsed = DURATION;
      positionPlayhead();
      stopPlay('Preview finished. Press Play to watch it again.');
      return;
    }
    positionPlayhead();
    rafId = requestAnimationFrame(tick);
  }

  function startPlay() {
    if (elapsed >= DURATION) elapsed = 0;
    playing = true;
    if (playBtn) { playBtn.textContent = 'Pause'; playBtn.setAttribute('aria-pressed', 'true'); }
    if (demoStatus) demoStatus.textContent = 'Playing the preview timeline.';
    rafId = requestAnimationFrame(tick);
  }

  function resetDemo() {
    clearTimers();
    stopPlay();
    elapsed = 0;
    renderTimeline();
    positionPlayhead();
    if (playerCaption) playerCaption.textContent = 'Press Play and watch the captions appear as the playhead moves.';
    if (demoTitle) demoTitle.textContent = 'Plan for: ' + currentBrief.label;
    if (demoStatus) demoStatus.textContent = 'Ready when you are.';
    if (demoResult) demoResult.innerHTML = '<strong>What you get</strong><p>' + currentBrief.result + '</p>';
  }

  function setBrief(key) {
    if (!briefs[key]) return;
    currentKey = key;
    currentBrief = briefs[key];
    if (briefInput) briefInput.value = currentBrief.text;
    document.querySelectorAll('[data-brief]').forEach(function (chip) {
      chip.classList.toggle('is-active', chip.getAttribute('data-brief') === key);
    });
    resetDemo();
  }

  document.querySelectorAll('[data-brief]').forEach(function (chip) {
    chip.addEventListener('click', function () { setBrief(chip.getAttribute('data-brief')); });
  });
  if (briefInput) briefInput.addEventListener('input', function () {
    document.querySelectorAll('[data-brief]').forEach(function (c) { c.classList.remove('is-active'); });
  });
  if (playBtn) playBtn.addEventListener('click', function () { playing ? stopPlay('Paused.') : startPlay(); });
  if (restartBtn) restartBtn.addEventListener('click', function () { stopPlay(); elapsed = 0; positionPlayhead(); startPlay(); });
  if (scrub) scrub.addEventListener('input', function () { stopPlay('Scrubbing. Press Play to continue.'); elapsed = Number(scrub.value); positionPlayhead(); });
  var mockTimeline = document.getElementById('mockTimeline');
  if (mockTimeline) mockTimeline.addEventListener('pointerdown', function (e) {
    if (!sceneTrack) return;
    var rect = sceneTrack.getBoundingClientRect();
    var pct = (e.clientX - rect.left) / rect.width;
    stopPlay('Moved the playhead. Press Play to continue.');
    elapsed = Math.max(0, Math.min(1, pct)) * DURATION;
    positionPlayhead();
  });
  if (runBtn) runBtn.addEventListener('click', function () {
    var custom = briefInput && briefInput.value.trim();
    if (demoTitle && custom) demoTitle.textContent = 'Plan for: ' + custom.slice(0, 60);
    elapsed = 0;
    positionPlayhead();
    startPlay();
  });
  window.addEventListener('resize', positionPlayhead);
  renderTimeline();
  positionPlayhead();

  // 2) Human interactive agents: pop up, rotate, and react to cards
  var agents = {
    layla: { name: 'Layla, Librarian in the CampusVerse Library', speech: 'Welcome to the Library. Tell me what you are studying and I will find you a quiet corner.', detail: 'Layla looks after the Library in CampusVerse, the 3D campus where students meet, read and join classes.' },
    rayan: { name: 'Rayan, Barista in the CampusVerse Cafe', speech: 'Coffee is on. Pull up a chair, the Cafe is where the campus slows down.', detail: 'Rayan runs the Cafe Bar in CampusVerse and is the friendly face students meet between classes.' },
    maya: { name: 'Maya, Movie guide for Hash Movies', speech: 'Looking for something to watch? I will find you a film with a real rating and a trailer.', detail: 'Maya is the face of Hash Movies, the fast movie site with ratings from TMDB and trailers through YouTube.' },
    omar: { name: 'Omar, Mortgage and CRM guide for o1e', speech: 'No lead gets forgotten on my watch. Pipelines, calendars and follow ups, all in order.', detail: 'Omar stands for the o1e Mortgage work: a clean GoHighLevel CRM and a dashboard the team can follow.' },
    sana: { name: 'Sana, AI automation guide for Hermes', speech: 'Give me the repetitive work. I will set up the agent and the workflow so it just happens.', detail: 'Sana is the guide to Hermes and the automation work: a local AI agent with 21 tools and 52 skills, plus flows that post daily reports on their own.' }
  };
  var agentKeys = Object.keys(agents);
  var agentIndex = 0;
  var bubbleName = document.getElementById('agentBubbleName');
  var bubbleSpeech = document.getElementById('agentSpeech');
  var bubbleDetail = document.getElementById('agentDetail');
  var agentTimer = null;

  function selectAgent(key) {
    var data = agents[key];
    if (!data) return;
    agentIndex = agentKeys.indexOf(key);
    document.querySelectorAll('[data-agent]').forEach(function (el) {
      var on = el.getAttribute('data-agent') === key;
      el.classList.toggle('is-active', on);
      el.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (bubbleName) bubbleName.textContent = data.name;
    if (bubbleSpeech) bubbleSpeech.textContent = data.speech;
    if (bubbleDetail) bubbleDetail.textContent = data.detail;
  }
  function startAgentRotation() {
    if (agentTimer) clearInterval(agentTimer);
    agentTimer = setInterval(function () {
      agentIndex = (agentIndex + 1) % agentKeys.length;
      selectAgent(agentKeys[agentIndex]);
    }, 3000);
  }
  document.querySelectorAll('[data-agent]').forEach(function (el) {
    el.addEventListener('click', function () { selectAgent(el.getAttribute('data-agent')); startAgentRotation(); });
  });

  // Project cards pop up the related agent
  var projectAgents = { campusverse: 'layla', hashmovies: 'maya', o1e: 'omar', hermes: 'sana', reports: 'sana' };
  document.querySelectorAll('[data-project]').forEach(function (card) {
    card.addEventListener('click', function () {
      document.querySelectorAll('[data-project]').forEach(function (c) { c.classList.toggle('is-active', c === card); });
      selectAgent(projectAgents[card.getAttribute('data-project')]);
      startAgentRotation();
    });
  });

  // Skill cards pop up the related agent
  var skillAgents = { web: 'maya', agents: 'sana', ghl: 'omar', games: 'rayan', nextjs: 'layla', ecommerce: 'maya' };
  function selectSkill(card) {
    document.querySelectorAll('[data-skill]').forEach(function (c) {
      var on = c === card;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    selectAgent(skillAgents[card.getAttribute('data-skill')]);
    startAgentRotation();
  }
  document.querySelectorAll('[data-skill]').forEach(function (card) {
    card.addEventListener('click', function () { selectSkill(card); });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectSkill(card); }
    });
  });
  selectAgent('layla');
  startAgentRotation();
})();
