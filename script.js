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

  // 2) Human interactive agents: chat, movement, and card reactions
  var agents = {
    layla: { first: 'Layla', name: 'Layla, Librarian in the CampusVerse Library', speech: 'Welcome to the Library. Ask me about CampusVerse, or tap a question below.', detail: 'Layla looks after the Library in CampusVerse, the 3D campus where students meet, read and join classes.', chips: ['What is CampusVerse?', 'Where is the Library?', 'Can I join a class?', 'Who built this?'] },
    rayan: { first: 'Rayan', name: 'Rayan, Barista in the CampusVerse Cafe', speech: 'Coffee is on. Ask me about the Cafe, the Game Room, or CampusVerse.', detail: 'Rayan runs the Cafe Bar in CampusVerse and is the friendly face students meet between classes.', chips: ['What is in the Cafe?', 'Is there a game room?', 'What is CampusVerse?', 'How do I hire Abubakar?'] },
    maya: { first: 'Maya', name: 'Maya, Movie guide for Hash Movies', speech: 'Looking for something to watch? Ask me how Hash Movies works.', detail: 'Maya is the face of Hash Movies, the fast movie site with ratings from TMDB and trailers through YouTube.', chips: ['How does Hash Movies work?', 'Where do ratings come from?', 'What skills does Abubakar have?', 'How do I book a call?'] },
    omar: { first: 'Omar', name: 'Omar, Mortgage and CRM guide for o1e', speech: 'No lead gets forgotten on my watch. Ask me about o1e Mortgage, GoHighLevel or CRM follow up.', detail: 'Omar stands for the o1e Mortgage work: a clean GoHighLevel CRM and a dashboard the team can follow.', chips: ['What did he do at o1e Mortgage?', 'What is GoHighLevel?', 'Can he fix my CRM follow up?', 'How do I hire him?'] },
    sana: { first: 'Sana', name: 'Sana, AI automation guide for Hermes', speech: 'Give me the repetitive work. Ask me about Hermes, AI agents, automation or the daily reports.', detail: 'Sana guides Hermes and the automation work: a local AI agent with 21 tools and 52 skills, plus flows that post daily reports on their own.', chips: ['What is Hermes?', 'What automation can he build?', 'How do daily reports work?', 'How do I book a call?'] }
  };
  var agentKeys = Object.keys(agents);
  var agentIndex = 0, activeAgent = 'layla';
  var lastInteraction = Date.now();
  var bubbleName = document.getElementById('agentBubbleName');
  var bubbleSpeech = document.getElementById('agentSpeech');
  var bubbleDetail = document.getElementById('agentDetail');
  var chipsBox = document.getElementById('agentChips');
  var chatInput = document.getElementById('agentChatInput');
  var chatSend = document.getElementById('agentChatSend');
  var chatName = document.getElementById('agentChatName');
  var agentStage = document.getElementById('agents');
  var typingTimers = [];
  function touch() { lastInteraction = Date.now(); if (document.body) document.body.classList.add('is-chatting'); setTimeout(function(){ if (Date.now()-lastInteraction>=9000 && document.body) document.body.classList.remove('is-chatting'); }, 9500); }
  function renderChips(key) {
    if (!chipsBox) return;
    chipsBox.innerHTML = '';
    agents[key].chips.forEach(function (q) {
      var b = document.createElement('button'); b.type='button'; b.className='chat-chip'; b.textContent=q;
      b.addEventListener('click', function(){ askAgent(q); });
      chipsBox.appendChild(b);
    });
  }
  function selectAgent(key, speechOverride, detailOverride) {
    var data = agents[key]; if (!data) return;
    activeAgent = key; agentIndex = agentKeys.indexOf(key);
    document.querySelectorAll('[data-agent]').forEach(function (el) {
      var on = el.getAttribute('data-agent') === key;
      el.classList.toggle('is-active', on); el.setAttribute('aria-pressed', on?'true':'false');
      var mini = el.querySelector('.agent-mini'); if (mini) mini.textContent = speechOverride || data.speech;
    });
    if (bubbleName) bubbleName.textContent = data.name;
    if (bubbleSpeech) bubbleSpeech.textContent = speechOverride || data.speech;
    if (bubbleDetail) bubbleDetail.textContent = detailOverride || data.detail;
    if (chatName) chatName.textContent = data.first;
    renderChips(key);
  }
  function jumpAgent(key) {
    document.querySelectorAll('[data-agent]').forEach(function (el) {
      if (el.getAttribute('data-agent')===key) { el.classList.remove('is-jumping'); void el.offsetWidth; el.classList.add('is-jumping'); setTimeout(function(){ el.classList.remove('is-jumping'); }, 600); }
    });
  }
  function answerFor(key, raw) {
    var q = (raw||'').toLowerCase(), a = agents[key];
    function has(){ return Array.prototype.some.call(arguments, function(w){ return q.indexOf(w)>-1; }); }
    if (has('hello','hi','hey','salam')) return 'Hello, I am ' + a.first + '. Lovely to meet you. I can tell you about Abubakar and his work, or tap one of my questions below.';
    if (has('price','cost','how much','rate','charge')) return 'Abubakar does not list a fixed price here, because every build is different. The honest next step is a free 30 minute call on his Calendly, where he scopes the work with you. Use the Book a call button at the top.';
    if (has('book','contact','hire','call','email','work with')) return 'You can hire Abubakar or book a free 30 minute call with the Book a call button at the top of this page, or email him at m.abubakarmughal23@gmail.com. He is based in Multan, Pakistan and works remotely.';
    if (has('library')) return 'The Library is my room in CampusVerse. Students walk in, browse, and meet Layla, that is me, the librarian character Abubakar built into the 3D campus.';
    if (has('cafe','coffee','barista')) return 'The Cafe Bar is Rayan\u2019s corner of CampusVerse. Students can sit, get a coffee and listen to music there between classes. Rayan is the cheerful barista character.';
    if (has('chess','chessy','itch') || (has('game') && has('made','games','first'))) return 'Chessy is Abubakar\u2019s first released game, and his only game on itch.io so far. Play chess and become Chessy. It is a downloadable game (chess.zip) on his itch.io page: https://abmu2713.itch.io/chessy';
    if (has('game room','games','game')) return 'CampusVerse has a TV and Game Room where students can hang out, and Abubakar also builds web games. Game Development is one of his six skill cards below.';
    if (has('zoom','join a class','join class','course room','class')) return 'Yes. In CampusVerse the Course Rooms hold real Zoom meetings. You join from inside the room with a meeting number and passcode, through the Zoom Meeting SDK.';
    if (has('campusverse','campus','3d')) return 'CampusVerse is Abubakar\u2019s 3D virtual campus, built with Next.js 14, React Three Fiber and Three.js. Students walk a lobby into a Library, Course Rooms, a Cafe Bar and a TV and Game Room, talk to characters like Layla and Rayan, and join real Zoom meetings inside.';
    if (has('movie','film','tmdb','trailer','hash')) return 'Hash Movies is Abubakar\u2019s movie site, built with Astro. Search and trending lists are fast, ratings come directly from TMDB, and trailers play through YouTube. Maya is its guide, and yes, the API key itself is never put on the site.';
    if (has('mortgage','o1e','encompass','loan')) return 'At o1e Mortgage, Abubakar was Agency Admin. He managed the GoHighLevel CRM, pipelines and sub accounts, built workflows, and built an Encompass app that pulls loan data into a dashboard with user stats.';
    if (has('gohighlevel','ghl','crm','pipeline','follow up','follow-up','lead')) return 'GoHighLevel is daily work for Abubakar: CRM, pipelines, calendars, workflows and AI automation that follow up with leads, book appointments and keep conversations in order. He does this at HL Pro Tools and did it at o1e Mortgage and Hashturn.';
    if (has('hermes')) return 'Hermes is Abubakar\u2019s local AI agent running on his own PC: Hermes Agent with Ollama and a Qwen model, 21 tools and 52 skills. It can even reply on WhatsApp from its library.';
    if (has('report','power automate','teams','shift')) return 'The Daily Report Automation at Hashturn runs in Microsoft Teams. Each team member\u2019s end of day form is posted by a Power Automate flow into the Daily Report channel automatically, and the same system holds shifts, clock in and out, and time off requests.';
    if (has('automation','ai','agent','rpa','workflow')) return 'Abubakar builds AI agents and automation for a living: agentic AI, Hermes, Grok and Muse AI, RPA, GoHighLevel workflows, and Power Automate flows, so repetitive follow up, bookings and reports just happen on their own.';
    if (has('skill','tech','stack','website','web','next','react','astro')) return 'Abubakar\u2019s six skills are Web Development (HTML, CSS, JavaScript, TypeScript, Astro), GoHighLevel, AI Agents and Automation, Game Development, Next.js and React, and E-commerce Development. Click a skill card below and the right one of us will tell you more.';
    if (has('who built','who is abubakar','about')) return 'Abubakar Mughal is a Web Developer and Automation Expert from Multan, Pakistan, studying Computer Science at the University of Central Punjab. He has worked at HL Pro Tools, Hashturn and o1e Mortgage.';
    return 'Good question. I am ' + a.first + ', and I know most about my own project, but I can answer about CampusVerse, Hash Movies, o1e Mortgage, Hermes, the daily report automation, Abubakar\u2019s skills, and how to book a call with him. Try one of the questions below.';
  }
  function typeAnswer(key, question) {
    typingTimers.forEach(clearTimeout); typingTimers = [];
    if (!bubbleSpeech) return;
    var answer = answerFor(key, question);
    bubbleSpeech.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
    if (bubbleDetail) bubbleDetail.textContent = 'You asked: ' + question;
    typingTimers.push(setTimeout(function () {
      var i = 0; bubbleSpeech.textContent = '';
      var iv = setInterval(function () {
        i += 6; bubbleSpeech.textContent = answer.slice(0, i);
        if (i >= answer.length) clearInterval(iv);
      }, 15);
      typingTimers.push(iv);
    }, 450));
  }
  function askAgent(question) {
    var q = (question||'').trim(); if (!q) return;
    touch(); jumpAgent(activeAgent);
    typeAnswer(activeAgent, q);
    if (chatInput) chatInput.value = '';
  }
  if (chatSend) chatSend.addEventListener('click', function(){ askAgent(chatInput ? chatInput.value : ''); });
  if (chatInput) {
    chatInput.addEventListener('keydown', function(e){ if (e.key==='Enter') { e.preventDefault(); askAgent(chatInput.value); } });
    chatInput.addEventListener('focus', touch); chatInput.addEventListener('input', touch);
  }
  if (agentStage) { agentStage.addEventListener('mouseenter', touch); agentStage.addEventListener('mousemove', touch); }
  setInterval(function () {
    if (Date.now() - lastInteraction < 10000) return;
    agentIndex = (agentIndex + 1) % agentKeys.length;
    selectAgent(agentKeys[agentIndex]);
  }, 3000);
  document.querySelectorAll('[data-agent]').forEach(function (el) {
    el.addEventListener('click', function () { touch(); selectAgent(el.getAttribute('data-agent')); jumpAgent(el.getAttribute('data-agent')); });
  });
  var projectAgents = { campusverse: 'layla', hashmovies: 'maya', o1e: 'omar', hermes: 'sana', reports: 'sana', chessy: 'rayan' };
  var projectLines = {
    campusverse: 'This is my project: CampusVerse, the 3D campus. Ask me what is in the Library or how classes work.',
    hashmovies: 'This is my project: Hash Movies. Ask me where the ratings come from.',
    o1e: 'This is my project: o1e Mortgage. Ask me about the CRM, pipelines or the dashboard.',
    hermes: 'This is my project: Hermes, the local AI agent. Ask me what it can do.',
    reports: 'This is also mine: Daily Report Automation. Ask me how the reports post themselves.',
    chessy: 'This one is mine to show you: Chessy, Abubakar\u2019s first released game. Play chess and become Chessy. You can play or download it on itch.io: https://abmu2713.itch.io/chessy'
  };
  document.querySelectorAll('[data-project]').forEach(function (card) {
    card.addEventListener('keydown', function (e) { if ((e.key==='Enter'||e.key===' ') && card.tagName!=='BUTTON') { e.preventDefault(); card.click(); } });
    card.addEventListener('click', function () {
      document.querySelectorAll('[data-project]').forEach(function (c) { c.classList.toggle('is-active', c === card); });
      var k = projectAgents[card.getAttribute('data-project')];
      touch(); selectAgent(k, projectLines[card.getAttribute('data-project')]); jumpAgent(k);
    });
  });
  var skillAgents = { web: 'maya', agents: 'sana', ghl: 'omar', games: 'rayan', nextjs: 'layla', ecommerce: 'maya' };
  var skillLines = {
    web: 'Web Development is behind Hash Movies: fast Astro pages that load well on a phone. Ask me about the movie site.',
    agents: 'AI Agents and Automation is my area: Hermes, RPA and workflows. Ask me what Hermes can do.',
    ghl: 'GoHighLevel is my daily work: CRM, pipelines, calendars and follow up workflows. Ask me about o1e.',
    games: 'Game Development: playful interactive web games, and the Game Room in CampusVerse. Ask me about the game room.',
    nextjs: 'Next.js and React built CampusVerse, my 3D campus. Ask me what CampusVerse is.',
    ecommerce: 'E-commerce Development: storefronts with product search, like the CoolStore build. Ask me about his skills.'
  };
  function selectSkill(card) {
    document.querySelectorAll('[data-skill]').forEach(function (c) { var on=c===card; c.classList.toggle('is-active', on); c.setAttribute('aria-pressed', on?'true':'false'); });
    var k = skillAgents[card.getAttribute('data-skill')];
    touch(); selectAgent(k, skillLines[card.getAttribute('data-skill')]); jumpAgent(k);
  }
  document.querySelectorAll('[data-skill]').forEach(function (card) {
    card.addEventListener('click', function () { selectSkill(card); });
    card.addEventListener('keydown', function (e) { if (e.key==='Enter'||e.key===' ') { e.preventDefault(); selectSkill(card); } });
  });
  selectAgent('layla');

  // 3) Remi: original Rem-inspired 3D mascot (blue bob, maid-style blue and white dress).
  // Inspired only, not a copy of any existing character. Built from Three.js primitives.
  var mascotBtn = document.getElementById('mascot');
  var mascotBubble = document.getElementById('mascotBubble');
  var mascotSleepZ = document.getElementById('mascotSleepZ');
  var mascotLines = [
    'Hello, I am Remi, the site mascot. Talk to the team above, they really chat back.',
    'Psst, the five people above answer questions. Try asking Layla about CampusVerse.',
    'Want to work with Abubakar? The Book a call button at the top is the fastest way.',
    'Have a look at his projects below. CampusVerse is my favourite, it has a library and a cafe.',
    'Did you know Abubakar released his first game? It is called Chessy, on itch.io. Play chess and become Chessy.'
  ];
  var mascotReactions = ['wave','spin','jump','bow'];
  var mascotDir = 1, mascotLineIdx = 0, mascotReactIdx = 0, mascotLast = Date.now(), mascotWaveUntil = 0;
  var mouseNX = 0, mouseNY = 0;
  function mascotWake() {
    mascotLast = Date.now();
    if (mascotBtn) { mascotBtn.classList.remove('is-sleeping'); mascotBtn.setAttribute('data-state','awake'); }
    if (mascotSleepZ) mascotSleepZ.hidden = true;
  }
  if (mascotBtn) {
    mascotBtn.setAttribute('data-state','walking');
    mascotBtn.addEventListener('click', function () {
      mascotWake();
      mascotDir = mascotDir * -1;
      var toRight = mascotDir === 1;
      mascotBtn.setAttribute('data-direction', toRight ? 'right' : 'left');
      mascotBtn.classList.toggle('is-to-right', toRight);
      mascotBtn.classList.toggle('is-to-left', !toRight);
      var reaction = mascotReactions[mascotReactIdx % mascotReactions.length]; mascotReactIdx++;
      mascotBtn.setAttribute('data-reaction', reaction);
      mascotWaveUntil = Date.now() + 1800;
      mascotBtn.classList.add('is-waving');
      setTimeout(function(){ mascotBtn.classList.remove('is-waving'); }, 1900);
      if (mascotBubble) mascotBubble.textContent = mascotLines[mascotLineIdx % mascotLines.length];
      mascotLineIdx++;
      touch();
    });
    mascotBtn.addEventListener('mouseenter', mascotWake);
  }
  document.addEventListener('mousemove', function(e){ mouseNX = (e.clientX / Math.max(1,window.innerWidth)) * 2 - 1; mouseNY = (e.clientY / Math.max(1,window.innerHeight)) * 2 - 1; });
  setInterval(function () {
    if (!mascotBtn) return;
    if (Date.now() - mascotLast > 20000 && Date.now() - lastInteraction > 20000) {
      mascotBtn.classList.add('is-sleeping'); mascotBtn.setAttribute('data-state','sleeping');
      if (mascotSleepZ) mascotSleepZ.hidden = false;
    }
  }, 1000);
  ['click','keydown','scroll','touchstart'].forEach(function(ev){ document.addEventListener(ev, function(){ mascotLast = Date.now(); if (mascotBtn && mascotBtn.getAttribute('data-state')==='sleeping') mascotWake(); }, {passive:true}); });
  if (typeof IntersectionObserver === 'function') {
    var sectionNames = { demo:'This is his live demo. Type a brief and watch the plan build itself.', agents:'These are his people, and they chat. Ask them anything.', work:'These are his projects. CampusVerse first, then Hash Movies, o1e, Hermes and the daily reports.', skills:'These are his skills, six of them. Web, GoHighLevel, AI, games, Next.js and e-commerce.', experience:'This is his experience: HL Pro Tools, Hashturn and o1e Mortgage.', contact:'This is how you reach him. Book a call, he would love to hear your idea.' };
    var secObs = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting && sectionNames[en.target.id] && mascotBubble) {
          mascotWake(); mascotBubble.textContent = sectionNames[en.target.id];
          if (mascotBtn) mascotBtn.setAttribute('data-pointing', en.target.id);
        }
      });
    }, {threshold: 0.35});
    Object.keys(sectionNames).forEach(function(id){ var s=document.getElementById(id); if (s) secObs.observe(s); });
  }
  // 3D rig, guarded so the page never breaks if Three.js or WebGL is unavailable
  try {
    var canvas = document.getElementById('mascotCanvas');
    if (window.THREE && canvas) {
      var renderer = new THREE.WebGLRenderer({canvas: canvas, alpha: true, antialias: true});
      renderer.setSize(180, 200); renderer.setPixelRatio(1);
      var scene = new THREE.Scene();
      var camera = new THREE.PerspectiveCamera(38, 180/200, 0.1, 100); camera.position.set(0, 1.5, 6.2); camera.lookAt(0, 1.3, 0);
      scene.add(new THREE.AmbientLight(0xffffff, 0.85));
      var key = new THREE.DirectionalLight(0xffffff, 0.7); key.position.set(2,4,4); scene.add(key);
      function mat(c){ return new THREE.MeshToonMaterial({color: c}); }
      var skin = mat(0xffe0bd), hairM = mat(0x57a8e8), hairD = mat(0x3b82c4), dressM = mat(0x2b4c9b), whiteM = mat(0xffffff), darkM = mat(0x17202b), accentM = mat(0xe85d3f);
      var girl = new THREE.Group(); scene.add(girl);
      var bodyG = new THREE.Group(); girl.add(bodyG);
      // dress: cone + apron + headband
      var dress = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.78, 1.05, 20), dressM); dress.position.y = 1.02; bodyG.add(dress);
      var apron = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.6, 0.72, 20, 1, false, -0.6, 1.2), whiteM); apron.position.set(0, 0.98, 0.06); bodyG.add(apron);
      var torso = new THREE.Mesh(new THREE.SphereGeometry(0.36, 18, 14), dressM); torso.position.y = 1.58; torso.scale.y = 0.8; bodyG.add(torso);
      // head group (look, tilt, bow, sleep droop)
      var headG = new THREE.Group(); headG.position.y = 2.12; bodyG.add(headG);
      var head = new THREE.Mesh(new THREE.SphereGeometry(0.46, 22, 18), skin); headG.add(head);
      var hairTop = new THREE.Mesh(new THREE.SphereGeometry(0.5, 22, 18), hairM); hairTop.position.set(0, 0.1, -0.04); hairTop.scale.set(1, 0.88, 1); headG.add(hairTop);
      var faceCut = new THREE.Mesh(new THREE.SphereGeometry(0.43, 22, 18), skin); faceCut.position.set(0, -0.05, 0.1); headG.add(faceCut);
      var hairSideL = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.62, 10), hairD); hairSideL.position.set(-0.46, -0.18, 0.02); headG.add(hairSideL);
      var hairSideR = hairSideL.clone(); hairSideR.position.x = 0.46; headG.add(hairSideR);
      var band = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.055, 8, 22, Math.PI), whiteM); band.position.set(0, 0.2, 0.02); band.rotation.z = 0; headG.add(band);
      var eyeGeo = new THREE.SphereGeometry(0.055, 10, 10);
      var eyeL = new THREE.Mesh(eyeGeo, darkM); eyeL.position.set(-0.17, 0.02, 0.42); eyeL.scale.y = 1.7; headG.add(eyeL);
      var eyeR = eyeL.clone(); eyeR.position.x = 0.17; headG.add(eyeR);
      var blushGeo = new THREE.SphereGeometry(0.06, 8, 8);
      var blushM = mat(0xf6a58e);
      var bL = new THREE.Mesh(blushGeo, blushM); bL.position.set(-0.3, -0.14, 0.38); bL.scale.set(1.4, 0.6, 0.4); headG.add(bL);
      var bR = bL.clone(); bR.position.x = 0.3; headG.add(bR);
      // arms on shoulder pivots
      function makeArm(side) {
        var g = new THREE.Group(); g.position.set(0.4 * side, 1.72, 0);
        var a = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.065, 0.62, 10), skin); a.position.y = -0.31; g.add(a);
        var cuff = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), whiteM); cuff.position.y = -0.04; g.add(cuff);
        bodyG.add(g); return g;
      }
      var armL = makeArm(-1), armR = makeArm(1);
      // legs on hip pivots
      function makeLeg(side) {
        var g = new THREE.Group(); g.position.set(0.17 * side, 0.55, 0);
        var l = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.075, 0.5, 10), skin); l.position.y = -0.25; g.add(l);
        var shoe = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), darkM); shoe.position.set(0, -0.52, 0.04); shoe.scale.set(1, 0.6, 1.5); g.add(shoe);
        bodyG.add(g); return g;
      }
      var legL = makeLeg(-1), legR = makeLeg(1);
      girl.position.y = -1.55;
      var walkT = 0.15, phase = 0, idleIdx = 0, idleStart = Date.now(), reactStart = 0, lastReact = '';
      var idleNames = ['blink','tilt','sway','bow','spin','jump','wave'];
      function ease(t){ return t<0.5 ? 2*t*t : 1-Math.pow(-2*t+2,2)/2; }
      var hidden = false;
      document.addEventListener('visibilitychange', function(){ hidden = document.hidden; });
      function animate() {
        requestAnimationFrame(animate);
        if (hidden) return;
        var now = Date.now();
        var sleeping = mascotBtn && mascotBtn.getAttribute('data-state') === 'sleeping';
        var reacting = now < mascotWaveUntil;
        if (reacting && !reactStart) { reactStart = now; lastReact = mascotBtn ? (mascotBtn.getAttribute('data-reaction')||'wave') : 'wave'; }
        if (!reacting) reactStart = 0;
        phase += sleeping ? 0.008 : 0.09;
        // walk along track
        walkT += (sleeping ? 0 : 0.0016) * mascotDir;
        if (walkT > 1) { walkT = 1; mascotDir = -1; if (mascotBtn) mascotBtn.setAttribute('data-direction','left'); }
        if (walkT < 0) { walkT = 0; mascotDir = 1; if (mascotBtn) mascotBtn.setAttribute('data-direction','right'); }
        girl.position.x = -0.95 + walkT * 1.9;
        girl.position.y = -1.55 + Math.abs(Math.sin(phase)) * 0.06;
        girl.rotation.y = mascotDir * 0.95;
        var swing = sleeping ? 0.05 : Math.sin(phase) * 0.55;
        legL.rotation.x = swing; legR.rotation.x = -swing;
        armL.rotation.x = -swing * 0.8; armR.rotation.x = swing * 0.8;
        armL.rotation.z = 0.25; armR.rotation.z = -0.25;
        dress.scale.x = dress.scale.z = 1 + Math.sin(phase * 0.5) * 0.02;
        // idle performances rotate every 4s when not walking far / reacting / sleeping
        var idleName = idleNames[Math.floor(now / 4000) % idleNames.length];
        if (mascotBtn) mascotBtn.setAttribute('data-idle', sleeping ? 'sleep' : (reacting ? lastReact : idleName));
        var it = (now % 4000) / 4000, ie = ease(Math.min(1, it * 2)) * (it > 0.5 ? 0 : 1);
        headG.rotation.z = 0; headG.rotation.x = 0; bodyG.rotation.x = 0; bodyG.position.y = 0;
        if (!reacting && !sleeping) {
          if (idleName === 'tilt') headG.rotation.z = Math.sin(it * Math.PI) * 0.22;
          if (idleName === 'sway') { bodyG.rotation.z = Math.sin(now * 0.004) * 0.07; armL.rotation.z = 0.25 + Math.sin(now*0.004)*0.3; armR.rotation.z = -0.25 - Math.sin(now*0.004)*0.3; }
          if (idleName === 'bow') { bodyG.rotation.x = Math.sin(Math.min(1,it*1.4) * Math.PI) * 0.38; dress.scale.x = dress.scale.z = 1 + Math.sin(Math.min(1,it*1.4)*Math.PI) * 0.13; }
          if (idleName === 'spin') girl.rotation.y += it * Math.PI * 2 * 0.12;
          if (idleName === 'jump') bodyG.position.y = Math.sin(Math.min(1,it*1.6) * Math.PI) * 0.34;
          if (idleName === 'wave') { armR.rotation.z = -2.4 + Math.sin(now * 0.02) * 0.35; armR.rotation.x = 0; }
        }
        if (reacting) {
          if (lastReact === 'wave') { armR.rotation.z = -2.4 + Math.sin(now * 0.022) * 0.4; armR.rotation.x = 0; }
          if (lastReact === 'spin') girl.rotation.y += 0.28;
          if (lastReact === 'jump') bodyG.position.y = Math.abs(Math.sin((now - reactStart) * 0.012)) * 0.3;
          if (lastReact === 'bow') bodyG.rotation.x = Math.sin(Math.min(1,(now-reactStart)/900) * Math.PI) * 0.4;
        }
        if (sleeping) { headG.rotation.x = 0.34 + Math.sin(now * 0.0012) * 0.03; bodyG.rotation.x = 0.1; }
        // follow visitor: head turns a little toward the mouse
        headG.rotation.y = Math.max(-0.35, Math.min(0.35, mouseNX * 0.35)) - mascotDir * 0.2;
        if (!sleeping) headG.rotation.x += Math.max(-0.15, Math.min(0.15, mouseNY * 0.15));
        // blink: eyes squash briefly every ~3.4s
        var blink = (now % 3400) > 3250 ? 0.12 : 1;
        eyeL.scale.y = 1.7 * blink; eyeR.scale.y = 1.7 * blink;
        hairTop.position.y = 0.1 + Math.abs(Math.sin(phase * 0.5)) * 0.03;
        renderer.render(scene, camera);
      }
      animate();
      if (mascotBtn) mascotBtn.setAttribute('data-webgl','rendered');
    } else {
      throw new Error('three unavailable');
    }
  } catch (err) {
    var fb = document.getElementById('mascotFallback'); if (fb) fb.hidden = false;
    var cv = document.getElementById('mascotCanvas'); if (cv) cv.style.display = 'none';
    if (mascotBtn) mascotBtn.setAttribute('data-webgl','fallback');
  }
})();
