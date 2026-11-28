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

  // 2) Before and after: draggable slider (pointer drag, touch, and range)
  var compares = {
    campus: {
      title: 'CampusVerse: from a flat idea to a place you can walk around',
      text: 'Before: a list of rooms on a page. After: a 3D lobby with a Library, Course Rooms, Cafe Bar and TV and Game Room, plus characters to talk to and real Zoom meetings you can join from inside a room.',
      before: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80',
      beforeAlt: 'Students working together on laptops',
      after: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=1400&q=80',
      afterAlt: 'A person using a virtual reality headset'
    },
    movies: {
      title: 'Hash Movies: from searching everywhere to one fast movie site',
      text: 'Before: hunting across sites for a rating and a trailer. After: one fast Astro site with search, trending and top rated films, ratings pulled from TMDB and trailers through YouTube.',
      before: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1400&q=80',
      beforeAlt: 'Film production equipment',
      after: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1400&q=80',
      afterAlt: 'A cinema screen in a dark theatre'
    },
    reports: {
      title: 'Daily Report Automation: from chasing reports to a channel that updates itself',
      text: 'Before: asking the team for end of day reports one by one. After: a form is submitted and Power Automate posts it to the Daily Report channel in Microsoft Teams on its own.',
      before: 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=1400&q=80',
      beforeAlt: 'A desk with a laptop and coffee',
      after: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=1400&q=80',
      afterAlt: 'A person working on a laptop'
    }
  };

  var range = document.getElementById('compareRange');
  var afterBox = document.getElementById('compareAfter');
  var handle = document.getElementById('compareHandle');
  var frame = document.getElementById('compareFrame');
  var compareTitle = document.getElementById('compareTitle');
  var compareText = document.getElementById('compareText');

  function setCompare(pct) {
    pct = Math.max(0, Math.min(100, pct));
    if (afterBox) afterBox.style.width = pct + '%';
    if (handle) handle.style.left = pct + '%';
    if (range) range.value = pct;
    var afterImg = afterBox ? afterBox.querySelector('img') : null;
    if (afterImg && frame) afterImg.style.width = frame.offsetWidth + 'px';
  }
  if (range) range.addEventListener('input', function () { setCompare(Number(range.value)); });
  if (frame) {
    var dragging = false;
    function fromEvent(e) {
      var rect = frame.getBoundingClientRect();
      var x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      setCompare((x / rect.width) * 100);
    }
    frame.addEventListener('pointerdown', function (e) { dragging = true; if (frame.setPointerCapture) { try { frame.setPointerCapture(e.pointerId); } catch (err) {} } fromEvent(e); });
    frame.addEventListener('pointermove', function (e) { if (dragging) fromEvent(e); });
    frame.addEventListener('pointerup', function () { dragging = false; });
    frame.addEventListener('pointercancel', function () { dragging = false; });
    window.addEventListener('resize', function () { setCompare(range ? Number(range.value) : 55); });
  }
  document.querySelectorAll('[data-compare]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      var data = compares[chip.getAttribute('data-compare')];
      if (!data) return;
      document.querySelectorAll('[data-compare]').forEach(function (c) { c.classList.toggle('is-active', c === chip); });
      var beforeImg = frame ? frame.querySelector(':scope > img') : null;
      var afterImg = afterBox ? afterBox.querySelector('img') : null;
      if (beforeImg) { beforeImg.src = data.before; beforeImg.alt = data.beforeAlt; }
      if (afterImg) { afterImg.src = data.after; afterImg.alt = data.afterAlt; }
      if (compareTitle) compareTitle.textContent = data.title;
      if (compareText) compareText.textContent = data.text;
      setCompare(55);
    });
  });
  setCompare(55);

  // 3a) Clickable project cards, in portfolio order: CampusVerse first
  var projects = {
    campusverse: { tag: 'Next.js, 3D Campus', title: 'CampusVerse', text: 'A virtual open world campus for students. Log in, walk around a 3D lobby, see who is online, and step into the Library, Course Rooms, Cafe Bar and TV and Game Room. Layla the librarian and Rayan the barista are there to talk to, and you can join a real Zoom meeting from inside a room.', meta: 'Built with Next.js 14, React Three Fiber and Three.js, with video calls through the Zoom Meeting SDK.', link: 'https://abubakar-mughal.netlify.app/', linkText: 'See it on my main portfolio' },
    hashmovies: { tag: 'Web Development', title: 'Hash Movies', text: 'A movie discovery website I built from scratch, with search, trending and top rated films, ratings pulled straight from TMDB, and trailers through YouTube. Built with Astro, so it stays fast.', meta: 'Stack: Astro, TMDB API for ratings, YouTube for trailers.', link: 'https://github.com/MuhmmadAbubakar/HASH-Movies', linkText: 'See the code on GitHub' },
    o1e: { tag: 'GoHighLevel, CRM', title: 'o1e Mortgage', text: 'Work for o1e Mortgage, a loan provider. We built an app called Encompass that pulls the data in and shows each user stats on a dashboard, so the team can see where everything stands.', meta: 'Role: Agency Admin on GoHighLevel, Jan 2025 to Sep 2025.', link: 'https://abubakar-mughal.netlify.app/', linkText: 'See it on my main portfolio' },
    hermes: { tag: 'Local AI Agent', title: 'Hermes', text: 'An AI agent I run locally with Ollama and Qwen3 5.2B, with 21 tools and 52 skills. It connects to WhatsApp, and when you message it, it looks through its library and tools for the right answer. Everything runs on my own machine.', meta: 'Hermes Agent v0.22.2, Ollama, Qwen3 5.2B, 21 tools, 52 skills.', link: '#skills', linkText: 'See AI skills' },
    reports: { tag: 'Power Automate, Microsoft Teams', title: 'Daily Report Automation', text: 'Built for Hashturn. A Power Automate workflow in Microsoft Teams that manages clock in and out and time off requests. The moment someone submits their end of day report form, the flow posts it in the team Daily Report channel.', meta: 'Built in the Microsoft Teams and Power Automate environment for the Hashturn team.', link: '#experience', linkText: 'See experience' }
  };
  var detailTag = document.getElementById('detailTag');
  var detailTitle = document.getElementById('detailTitle');
  var detailText = document.getElementById('detailText');
  var detailMeta = document.getElementById('detailMeta');
  var detailLink = document.getElementById('detailLink');
  document.querySelectorAll('[data-project]').forEach(function (card) {
    card.addEventListener('click', function () {
      var data = projects[card.getAttribute('data-project')];
      if (!data) return;
      document.querySelectorAll('[data-project]').forEach(function (c) { c.classList.toggle('is-active', c === card); });
      if (detailTag) detailTag.textContent = data.tag;
      if (detailTitle) detailTitle.textContent = data.title;
      if (detailText) detailText.textContent = data.text;
      if (detailMeta) detailMeta.textContent = data.meta;
      if (detailLink) { detailLink.href = data.link; detailLink.textContent = data.linkText; }
    });
  });

  // 3b) Clickable skill cards switch the skill preview panel
  var skills = {
    web: { tag: 'Preview: Build', title: 'Web Development in practice', text: 'For Hash Movies I built the whole site in Astro, with search, trending lists and clean movie pages that load fast on a phone.', meta: 'Example: Hash Movies and my main portfolio site.' },
    agents: { tag: 'Preview: Agents', title: 'AI Agents and Automation in practice', text: 'My local agent Hermes runs on my own machine with 21 tools and 52 skills. It browses, works with files, does research and replies on WhatsApp.', meta: 'Example: Hermes, running locally with Ollama and Qwen3 5.2B.' },
    ghl: { tag: 'Preview: Systems', title: 'GoHighLevel in practice', text: 'At o1e Mortgage and Hashturn I managed CRM, pipelines and sub accounts, and built workflows so follow ups, calendars and conversations stayed in order.', meta: 'Example: o1e Mortgage, Hashturn and HL Pro Tools work.' },
    games: { tag: 'Preview: Play', title: 'Game Development in practice', text: 'In CampusVerse the campus is a real time 3D space. Doors open as you approach, you can sit, talk to characters and move room to room like a game.', meta: 'Example: CampusVerse, built with React Three Fiber and Three.js.' },
    nextjs: { tag: 'Preview: Apps', title: 'Next.js and React in practice', text: 'CampusVerse is a Next.js 14 app with React Three Fiber for the 3D world and room pages students move through after logging in.', meta: 'Example: CampusVerse, Next.js 14 and React 18.' },
    ecommerce: { tag: 'Preview: Sell', title: 'E-commerce Development in practice', text: 'I built a storefront called CoolStore with product listings and search that helps people find what they want quickly.', meta: 'Example: the ecommerce storefront project on my GitHub.' }
  };
  var skillTag = document.getElementById('skillDetailTag');
  var skillTitle = document.getElementById('skillDetailTitle');
  var skillText = document.getElementById('skillDetailText');
  var skillMeta = document.getElementById('skillDetailMeta');
  function selectSkill(card) {
    var data = skills[card.getAttribute('data-skill')];
    if (!data) return;
    document.querySelectorAll('[data-skill]').forEach(function (c) {
      var on = c === card;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (skillTag) skillTag.textContent = data.tag;
    if (skillTitle) skillTitle.textContent = data.title;
    if (skillText) skillText.textContent = data.text;
    if (skillMeta) skillMeta.textContent = data.meta;
  }
  document.querySelectorAll('[data-skill]').forEach(function (card) {
    card.addEventListener('click', function () { selectSkill(card); });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectSkill(card); }
    });
  });
})();
