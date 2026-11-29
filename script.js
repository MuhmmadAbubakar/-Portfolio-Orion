(function(){
"use strict";
var PROJECTS=[
 {title:"CampusVerse",tag:"Next.js 14, React Three Fiber, Three.js, Zoom Meeting SDK",body:"A virtual open-world 3D campus for students, built with Next.js 14, React Three Fiber and Three.js. It has a central lobby with a Library, Course Rooms, a Cafe Bar and a TV and Game Room. You meet Layla, the calm librarian, and Rayan, the cheerful barista, walk through doors that open as you approach, sit down, grab a coffee, play music, and join real Zoom meetings by number and passcode through the Zoom Meeting SDK.",note:"My biggest build so far, and the one I am proudest of."},
 {title:"Hash Movies",tag:"Astro, TMDB ratings, YouTube trailers",body:"A movie site I built with Astro. Search for a film and it shows live ratings pulled directly from TMDB, with trailers through YouTube, so film nights stop being guesswork. The TMDB API key itself is never put on the site; the site only shows the results the key fetches.",note:"Now playing on the living room TV in this house."},
 {title:"o1e Mortgage",tag:"GoHighLevel, Encompass, dashboards",body:"o1e Mortgage is a loan-provider firm where I worked as Agency Admin. I managed the GoHighLevel CRM, pipelines and sub-accounts, and built and fixed the workflows behind follow-ups, calendars and conversations. I also built an Encompass app that pulls loan data into a dashboard with user stats, so the team can see the numbers that matter at a glance.",note:"Agency Admin, January 2025 to September 2025."},
 {title:"Hermes",tag:"Hermes Agent, Ollama, Qwen, 21 tools, 52 skills",body:"Hermes is my local AI agent, running on my own PC with Hermes Agent, Ollama and a Qwen model. It has 21 tools and 52 skills, and it replies on WhatsApp from its library, so questions get answered from what I have saved, any time of day.",note:"The house assistant, if this house had one."},
 {title:"Daily Report Automation",tag:"Power Automate, Microsoft Teams, Microsoft Forms",body:"At Hashturn I built a Power Automate flow in Microsoft Teams. End of day reports sent through Microsoft Forms are posted automatically into the Daily Report channel, and the same system holds shifts, clock in and out, and time-off requests, so nobody has to chase paperwork at the end of the day.",note:"Built during my Hashturn role, October 2024 to October 2025."},
 {title:"Chessy",tag:"My first game, released on itch.io",body:"Chessy is my first released game: play chess and become chessy. It is live on itch.io as a downloadable game, chess.zip at 12 MB, released under my itch.io account ab.mu2713. First of many, I hope.",note:"Play or download it on itch.io: https://abmu2713.itch.io/chessy"}
];
var SKILLS=[
 ["Web Development","HTML, CSS, JavaScript, TypeScript, Astro"],
 ["AI Agents and Automation","Agentic AI, Hermes, Grok, Muse AI, RPA"],
 ["GoHighLevel","CRM, Pipelines, Calendars, Workflows"],
 ["Game Development","Interactive and web games"],
 ["Next.js and React","Next.js 14, React 18"],
 ["E-commerce Development","Storefronts and product search"]
];
var ROOMS=[
 {name:"Entrance Hall",cam:[0,4.6,13],look:[0,3.6,-10]},
 {name:"Living Room",cam:[34,4.6,13],look:[34,3.8,-10]},
 {name:"Kitchen of Skills",cam:[68,4.6,13],look:[68,3.8,-10]},
 {name:"Upstairs Office",cam:[102,11.6,13],look:[102,10.4,-10]}
];
var roomLabel=document.getElementById('roomLabel');
var roomDots=document.getElementById('roomDots');var navDots=[];
if(roomDots){ROOMS.forEach(function(r,i){var s=document.createElement('span');s.className='room-dot';s.title=r.name;s.setAttribute('aria-hidden','true');roomDots.appendChild(s);navDots.push(s);});}
var projectList=document.getElementById('projectList');
if(projectList){PROJECTS.forEach(function(p){var h=document.createElement('h3');h.textContent=p.title;var t=document.createElement('p');t.textContent=p.tag+'. '+p.body+' '+p.note;projectList.appendChild(h);projectList.appendChild(t);});}
var current=0,progressTarget=0,progressSmooth=0;
function setRoomLabel(){var idx=Math.round(progressSmooth);if(roomLabel&&current!==idx){current=idx;}if(roomLabel)roomLabel.textContent=ROOMS[Math.max(0,Math.min(ROOMS.length-1,idx))].name;navDots.forEach(function(d,j){d.classList.toggle('is-active',j===idx);});var bar=document.getElementById('scrollProgress');if(bar)bar.style.transform='scaleX('+(ROOMS.length>1?progressSmooth/(ROOMS.length-1):0)+')';}
function goTo(i){progressTarget=Math.max(0,Math.min(ROOMS.length-1,i));}
window.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowDown')goTo(Math.round(progressTarget)+1);if(e.key==='ArrowLeft'||e.key==='ArrowUp')goTo(Math.round(progressTarget)-1);});
var lastWheelAt=0;
window.addEventListener('wheel',function(e){if(allDetails&&!allDetails.hidden)return;e.preventDefault();lastWheelAt=Date.now();var d=e.deltaY;if(e.deltaMode===1)d*=33;if(e.deltaMode===2)d*=window.innerHeight;progressTarget=Math.max(0,Math.min(ROOMS.length-1,progressTarget+d*0.0016));clearTimeout(window.__snapT);window.__snapT=setTimeout(function(){progressTarget=Math.round(progressTarget);},650);},{passive:false});
var touchY=null;
window.addEventListener('touchstart',function(e){touchY=e.touches[0].clientY;},{passive:true});
window.addEventListener('touchmove',function(e){if(touchY===null||(allDetails&&!allDetails.hidden))return;var y=e.touches[0].clientY;progressTarget=Math.max(0,Math.min(ROOMS.length-1,progressTarget+(touchY-y)*0.005));touchY=y;},{passive:true});
window.addEventListener('touchend',function(){touchY=null;progressTarget=Math.round(progressTarget);},{passive:true});
var allDetails=document.getElementById('allDetails');
var showAll=document.getElementById('showAll'),hideAll=document.getElementById('hideAll');
if(showAll)showAll.addEventListener('click',function(){allDetails.hidden=false;});
if(hideAll)hideAll.addEventListener('click',function(){allDetails.hidden=true;});
function wrap(ctx,text,x,y,maxW,lineH,maxLines){var words=text.split(' '),line='',lines=0;for(var n=0;n<words.length;n++){var test=line?line+' '+words[n]:words[n];if(ctx.measureText(test).width>maxW&&line){ctx.fillText(line,x,y);y+=lineH;lines++;if(lines>=maxLines)return y;line=words[n];}else{line=test;}}if(line&&lines<maxLines){ctx.fillText(line,x,y);y+=lineH;}return y;}
function makeTex(w,h,draw){var c=document.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d');draw(x,w,h);var t=new THREE.CanvasTexture(c);return t;}
function posterTex(title,tag,color){return makeTex(640,800,function(x){x.fillStyle='#101418';x.fillRect(0,0,640,800);x.fillStyle=color;x.fillRect(0,0,640,210);x.fillStyle='#ffffff';x.font='700 64px "Space Grotesk", sans-serif';wrap(x,title,44,110,552,72,2);x.fillStyle='#f3e9d2';x.font='500 34px Inter, sans-serif';wrap(x,tag,44,330,552,46,8);x.fillStyle='#8a6d3f';x.fillRect(44,700,180,10);});}
function certTex(kind,title,line1,line2,dateText){return makeTex(880,620,function(x){x.fillStyle='#fdf6e3';x.fillRect(0,0,880,620);x.strokeStyle='#b07d2b';x.lineWidth=8;x.strokeRect(20,20,840,580);x.lineWidth=2;x.strokeRect(42,42,796,536);x.fillStyle='#7a5a17';x.font='600 34px Inter, sans-serif';x.textAlign='center';x.fillText(kind.toUpperCase(),440,120);x.fillStyle='#1c130a';x.font='700 52px "Space Grotesk", sans-serif';wrap(x,title,440,205,720,60,2);x.font='400 32px Inter, sans-serif';x.fillStyle='#333';x.fillText('Awarded to Abubakar Mughal',440,330);wrap(x,line1,440,395,720,42,2);x.font='400 28px Inter, sans-serif';x.fillText(line2,440,470);x.fillText(dateText,440,520);x.fillStyle='#b07d2b';x.beginPath();x.arc(760,490,44,0,Math.PI*2);x.fill();x.fillStyle='#fdf6e3';x.font='700 30px Inter, sans-serif';x.fillText('*',760,502);x.textAlign='left';});}
function boardTex(title,lines,bg,fg){return makeTex(900,640,function(x){x.fillStyle=bg;x.fillRect(0,0,900,640);x.fillStyle=fg;x.font='700 56px "Space Grotesk", sans-serif';wrap(x,title,50,100,800,64,2);x.font='500 36px Inter, sans-serif';var y=210;lines.forEach(function(l){y=wrap(x,l,50,y,800,50,2)+14;});});}
var scene,camera,renderer,trophy=null,tvScreen=null,pcScreen=null,frameNo=0;
var camPos=null,lookCur=null;
function box(w,h,d,color,x,y,z,parent){var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color:color,roughness:0.9}));m.position.set(x,y,z);(parent||scene).add(m);return m;}
function framed(tex,w,h,x,y,z,parent,ry){var g=new THREE.Group();var back=new THREE.Mesh(new THREE.BoxGeometry(w+0.35,h+0.35,0.18),new THREE.MeshStandardMaterial({color:0x6b4f2a,roughness:0.6}));g.add(back);var face=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex}));face.position.z=0.1;g.add(face);g.position.set(x,y,z);if(ry)g.rotation.y=ry;(parent||scene).add(g);return g;}
function roomShell(cx,floorY,wallColor,floorColor){
 var floor=new THREE.Mesh(new THREE.PlaneGeometry(30,22),new THREE.MeshStandardMaterial({color:floorColor,roughness:0.95}));
 floor.rotation.x=-Math.PI/2;floor.position.set(cx,floorY,0);scene.add(floor);
 var back=new THREE.Mesh(new THREE.PlaneGeometry(30,12),new THREE.MeshStandardMaterial({color:wallColor,roughness:1}));
 back.position.set(cx,floorY+6,-10.5);scene.add(back);
 var ceil=new THREE.Mesh(new THREE.PlaneGeometry(30,22),new THREE.MeshStandardMaterial({color:0x2a2016,roughness:1}));
 ceil.rotation.x=Math.PI/2;ceil.position.set(cx,floorY+12,0);scene.add(ceil);
 [-15.2,15.2].forEach(function(off){var side=new THREE.Mesh(new THREE.PlaneGeometry(22,12),new THREE.MeshStandardMaterial({color:wallColor,roughness:1}));side.rotation.y=off<0?Math.PI/2:-Math.PI/2;side.position.set(cx+off,floorY+6,0);scene.add(side);});
 var lamp=new THREE.PointLight(0xffe6b8,0.85,46);lamp.position.set(cx,floorY+9,2);scene.add(lamp);
}
function buildEntrance(){
 roomShell(0,0,0xE8DCC4,0x8a6844);
 framed(boardTex("Abubakar Mughal",["Web Developer and Automation Expert","GoHighLevel, RPA and AI agents","Multan, Pakistan, working remotely","Welcome in. The tour starts here."],'#1c130a','#f3e9d2'),9,6.4,-4.5,4.6,-10.3);
 box(3.4,7.6,0.4,0x5a4020,-11.5,3.8,-10.2);
 framed(boardTex("Contact",["Email: m.abubakarmughal23@gmail.com","Book a call: Calendly, 30 min","LinkedIn and GitHub: see the text view","Main portfolio: abubakar-mughal.netlify.app"],'#fdf6e3','#1c130a'),5.6,4,-11.5,4.4,-10.25);
 var roles=[["HL Pro Tools","Technical Expert, Nov 2025 to Nov 2026"],["Hashturn","Senior Website Developer and RPA Automation Expert, Oct 2024 to Oct 2025"],["o1e Mortgage","Agency Admin, Jan 2025 to Sep 2025"]];
 roles.forEach(function(r,i){framed(boardTex(r[0],[r[1],'Experience, hung in the hall'],'#101418','#ffffff'),6.4,3.1,4.6,7.6-i*3.3,-10.3);});
 box(10,0.5,4,0x7a1f1f,0,0.26,4);
}
function buildLiving(){
 roomShell(34,0,0xD9C7A7,0x6e4f30);
 box(13,7.6,0.5,0x0a0a0a,34,4.6,-10.1);
 var tvCanvas=document.createElement('canvas');tvCanvas.width=1024;tvCanvas.height=540;tvScreen={c:tvCanvas,x:tvCanvas.getContext('2d'),tex:new THREE.CanvasTexture(tvCanvas)};
 var tv=new THREE.Mesh(new THREE.PlaneGeometry(12.2,6.9),new THREE.MeshBasicMaterial({map:tvScreen.tex}));tv.position.set(34,4.6,-9.8);scene.add(tv);
 box(16,0.7,0.7,0x3a2a16,34,0.6,-9.6);
 box(11,1.6,3.4,0x44586e,34,0.8,-1.5);box(11,3,1,0x44586e,34,2.4,-3.1);box(1,2.2,3.4,0x3a4c60,28.8,1.6,-1.5);box(1,2.2,3.4,0x3a4c60,39.2,1.6,-1.5);
 box(5,0.35,2.4,0x8a6844,34,0.75,2.6);
 framed(posterTex("o1e Mortgage","GoHighLevel and the Encompass dashboard",'#20503a'),3.6,4.5,22.6,4.8,-10.3);
 framed(posterTex("Hermes","My local AI agent, 21 tools, 52 skills",'#5a2a6e'),3.6,4.5,26.6,4.8,-10.3);
 framed(posterTex("Daily Report Automation","Power Automate in Microsoft Teams",'#7a4a12'),3.6,4.5,41.4,4.8,-10.3);
 framed(posterTex("Chessy","My first game, on itch.io. Play chess and become chessy.",'#7a1f1f'),3.6,4.5,45.4,4.8,-10.3);
 for(var s=0;s<9;s++){box(4.6,0.55,2.1,0x8a6844,46.8,0.3+s*0.82,6.5-s*1.9);}
 box(0.25,7.5,0.25,0x6b4f2a,44.6,3.7,-1.5);
 framed(boardTex("Upstairs",["The office is up the stairs:","my computer, the library,","certificates and the GitHub trophy."],'#1c130a','#f3e9d2'),4.6,3.2,47.5,5.4,-6);
}
function buildKitchen(){
 roomShell(68,0,0xCBD8C2,0x7a7a72);
 box(26,1.1,3.2,0x9aa48f,68,1.05,-8.6);box(26,0.25,3.4,0xd8d2c4,68,1.7,-8.6);
 for(var cix=0;cix<6;cix++){box(3.6,2.6,1.1,0x7d8b74,57.5+cix*4.2,9.6,-9.9);}
 box(1.6,2.2,1.6,0x3c3f45,63,2.8,-8.4);box(0.9,0.5,0.9,0x22242a,63,4.15,-8.4);
 box(4.6,8.6,2.6,0xb9c0c7,56.5,4.3,-8.2);
 framed(boardTex("On the fridge",["Web Dev, GoHighLevel, AI Agents,","Next.js and React, Games, E-commerce","(held on by magnets, like all good plans)"],'#eef1f4','#1c130a'),4.2,3,56.5,5.2,-6.85);
 framed(boardTex("Today's Menu: Skills",SKILLS.map(function(s){return s[0]+": "+s[1];}),'#20301e','#f3e9d2'),11,7.8,70,5,-10.3);
 framed(boardTex("Recipe: Hermes",["Take one local AI agent, add 21 tools","and 52 skills, let it answer on WhatsApp."],'#fdf6e3','#1c130a'),4.6,3.2,79.5,4.6,-10.3);
 framed(boardTex("Recipe: Daily Reports",["Forms in, Power Automate stirs,","Teams gets served. No chasing."],'#fdf6e3','#1c130a'),4.6,3.2,79.5,8.2,-10.3);
 box(3,2.2,0.3,0xd8d2c4,63,3.9,-6.9);
}
function buildOffice(){
 roomShell(102,7,0xD8CDB2,0x74552f);
 box(10,0.4,3.6,0x5a4020,97,9.05,-6.5);box(0.5,2,3.4,0x4a3418,92.4,8,-6.5);box(0.5,2,3.4,0x4a3418,101.6,8,-6.5);
 box(4.6,0.25,1.6,0x22242a,97,9.4,-5.4);
 var pcCanvas=document.createElement('canvas');pcCanvas.width=1024;pcCanvas.height=600;pcScreen={c:pcCanvas,x:pcCanvas.getContext('2d'),tex:new THREE.CanvasTexture(pcCanvas)};
 box(8.6,5.4,0.35,0x0a0a0a,97,12,-8.2);
 var pc=new THREE.Mesh(new THREE.PlaneGeometry(8,4.8),new THREE.MeshBasicMaterial({map:pcScreen.tex}));pc.position.set(97,12,-8);scene.add(pc);
 box(1,1.6,0.35,0x0a0a0a,97,9.9,-8.2);
 framed(boardTex("On my computer",["CampusVerse is open and running:","the virtual campus, with Layla in the","Library and Rayan in the Cafe Bar."],'#101418','#ffffff'),5.4,3.4,90.5,12.6,-10.3);
 var shelf=new THREE.Group();shelf.position.set(108.5,7,-9.2);scene.add(shelf);
 box(9,9.6,1.2,0x5a4020,0,4.8,0,shelf);
 var bookColors=[0xa33b3b,0x3b6ea3,0x3ba35a,0xc7a23a,0x7a4a9e,0x3aa3a0,0xc76a3a,0x888888];
 for(var sh=0;sh<4;sh++){box(8.4,0.3,1,0x6e5230,0,1.4+sh*2.2,0.15,shelf);for(var bk=0;bk<9;bk++){var bh=1.3+((bk*37+sh*11)%5)*0.16;box(0.72,bh,0.8,bookColors[(bk+sh*3)%bookColors.length],-3.6+bk*0.9,1.55+sh*2.2+bh/2,0.15,shelf);}}
 framed(boardTex("The Library",["Books, notes and everything","Hermes has saved for me."],'#1c130a','#f3e9d2'),5.6,2.2,108.5,17.6,-10.3);
 framed(certTex("Certificate","Build a Website using an API with HTML, JavaScript, and JSON","Coursera course certificate","", "February 2025"),6.8,4.8,115.5,13.4,-10.3);
 framed(certTex("Course Completion","Introduction to Artificial Intelligence","IBM SkillsBuild, 1 hour","Course completion, not a certificate","20 November 2026"),5.4,3.8,115.5,9.3,-10.3);
 framed(boardTex("Education",["University of Central Punjab, BS Computer Science, 2024 to Present. Vice President, IT Society.","Government Science College, ICS, 2022 to 2024. Soccer team captain.","Government Millat High School, 2020 to 2022."],'#fdf6e3','#1c130a'),7.6,4.6,90,15.2,-10.3);
 box(2.2,2.6,2.2,0x3a2a16,94,8.3,-1);
 trophy=new THREE.Group();trophy.position.set(94,9.6,-1);scene.add(trophy);
 var gold=new THREE.MeshStandardMaterial({color:0xd4af37,metalness:0.85,roughness:0.25,emissive:0x4a3805});
 var cup=new THREE.Mesh(new THREE.CylinderGeometry(1.05,0.62,1.7,20),gold);cup.position.y=1.7;trophy.add(cup);
 var stem=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.22,0.8,12),gold);stem.position.y=0.55;trophy.add(stem);
 var base=new THREE.Mesh(new THREE.CylinderGeometry(0.85,0.95,0.35,16),gold);base.position.y=0.18;trophy.add(base);
 [-1,1].forEach(function(s){var handle=new THREE.Mesh(new THREE.TorusGeometry(0.62,0.13,10,20,Math.PI),gold);handle.position.set(s*1.05,1.85,0);handle.rotation.z=s>0?-Math.PI/2:Math.PI/2;trophy.add(handle);});
 framed(boardTex("GitHub Trophy",["For the green squares.","Click the trophy, it opens my GitHub."],'#1c130a','#ffd98a'),4.8,2.6,94,14.6,-4.5);
 var glow=new THREE.PointLight(0xffd98a,0.7,16);glow.position.set(94,12,-1);scene.add(glow);
}
function drawTV(f){
 var x=tvScreen.x;x.fillStyle='#0b0e14';x.fillRect(0,0,1024,540);
 x.fillStyle='#e8b13a';x.font='700 64px "Space Grotesk", sans-serif';x.fillText('HASH MOVIES',46,92);
 x.fillStyle='#9fb4c8';x.font='500 30px Inter, sans-serif';x.fillText('Now playing: ratings live from TMDB, trailers on YouTube',46,140);
 var cols=['#a33b3b','#3b6ea3','#3ba35a','#c7a23a','#7a4a9e','#3aa3a0'];
 for(var i=0;i<4;i++){var px=46+i*240,shade=cols[(i+f)%cols.length];x.fillStyle=shade;x.fillRect(px,190,210,290);x.fillStyle='rgba(255,255,255,0.85)';x.font='700 30px Inter, sans-serif';x.fillText('* '+(8.1+((i+f)%9)*0.2).toFixed(1),px+16,452);}
 x.fillStyle='#e8b13a';x.fillRect(46,505,(f%10)/10*930,8);
 tvScreen.tex.needsUpdate=true;
}
function drawPC(f){
 var x=pcScreen.x;x.fillStyle='#0d1b2e';x.fillRect(0,0,1024,600);
 x.fillStyle='#7fd4ff';x.font='700 56px "Space Grotesk", sans-serif';x.fillText('CampusVerse',40,84);
 x.fillStyle='#cfe8ff';x.font='500 28px Inter, sans-serif';x.fillText('Virtual campus: Lobby, Library, Course Rooms, Cafe Bar, TV and Game Room',40,128);
 var rooms=[['Lobby',60,190],['Library',300,190],['Course Rooms',540,190],['Cafe Bar',780,190],['TV / Game Room',300,380],['Zoom Room',540,380]];
 rooms.forEach(function(r,i){x.fillStyle=i===(f%rooms.length)?'#ffd98a':'#274b73';x.fillRect(r[1],r[2],210,130);x.fillStyle='#ffffff';x.font='600 26px Inter, sans-serif';x.fillText(r[0],r[1]+16,r[2]+52);x.font='400 22px Inter, sans-serif';x.fillText(i===1?'Layla is here':(i===3?'Rayan is here':'Open'),r[1]+16,r[2]+88);});
 x.fillStyle='#ffd98a';x.beginPath();x.arc(120+(f%8)*100,540,14,0,Math.PI*2);x.fill();
 pcScreen.tex.needsUpdate=true;
}
var pixelRatioCap=1.5, fpsSamples=0, fpsTime=0, fpsLowStreak=0;
function initThree(){
 if(!window.THREE)return false;
 var canvas=document.getElementById('houseCanvas');
 try{renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:true,powerPreference:'high-performance',stencil:false,depth:true});}catch(e){return false;}
 pixelRatioCap=Math.min(window.devicePixelRatio||1,1.5);
 renderer.setPixelRatio(pixelRatioCap);renderer.setSize(window.innerWidth,window.innerHeight);
 if(THREE.sRGBEncoding)renderer.outputEncoding=THREE.sRGBEncoding;
 if(THREE.ACESFilmicToneMapping){renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;}
 renderer.shadowMap.enabled=false;
 scene=new THREE.Scene();scene.background=new THREE.Color(0x17110c);scene.fog=new THREE.Fog(0x17110c,55,190);
 camera=new THREE.PerspectiveCamera(66,window.innerWidth/window.innerHeight,0.1,600);
 scene.add(new THREE.AmbientLight(0xfff4e0,0.55));
 buildEntrance();buildLiving();buildKitchen();buildOffice();
 drawTV(0);drawPC(0);
 camPos=new THREE.Vector3(ROOMS[0].cam[0],ROOMS[0].cam[1],ROOMS[0].cam[2]);
 lookCur=new THREE.Vector3(ROOMS[0].look[0],ROOMS[0].look[1],ROOMS[0].look[2]);
 var resizeTimer=0;
 window.addEventListener('resize',function(){if(resizeTimer)cancelAnimationFrame(resizeTimer);resizeTimer=requestAnimationFrame(function(){camera.aspect=window.innerWidth/window.innerHeight;camera.updateProjectionMatrix();renderer.setSize(window.innerWidth,window.innerHeight);});},{passive:true});
 var ray=new THREE.Raycaster(),mouse=new THREE.Vector2();
 function pick(e){if(!trophy)return false;mouse.x=(e.clientX/window.innerWidth)*2-1;mouse.y=-(e.clientY/window.innerHeight)*2+1;ray.setFromCamera(mouse,camera);var hits=ray.intersectObject(trophy,true);return hits.length>0;}
 var pickQueued=false,lastPickEvent=null;
 canvas.addEventListener('pointermove',function(e){lastPickEvent=e;if(pickQueued)return;pickQueued=true;requestAnimationFrame(function(){pickQueued=false;if(lastPickEvent)canvas.style.cursor=pick(lastPickEvent)?'pointer':'default';});},{passive:true});
 canvas.addEventListener('click',function(e){if(pick(e)){window.open('https://github.com/MuhmmadAbubakar','_blank');}});
 return true;
}
var has3D=initThree();
if(!has3D&&allDetails){allDetails.hidden=false;}
goTo(0);
var lastTv=0,lastPc=0,tvStep=0,pcStep=0,lastTime=performance.now();
function damp(cur,target,lambda,dt){return THREE.MathUtils?THREE.MathUtils.damp(cur,target,lambda,dt):cur+(target-cur)*(1-Math.exp(-lambda*dt));}
function frame(now){
 requestAnimationFrame(frame);
 var dt=Math.min(0.05,Math.max(0.001,(now-lastTime)/1000));lastTime=now;
 frameNo++;
 if(!has3D||document.hidden)return;
 if(allDetails&&!allDetails.hidden)return;
 // Adaptive quality: if fps stays low, step pixel ratio down once at a time for a smoother frame rate
 fpsSamples++;fpsTime+=dt;
 if(fpsTime>=2){var fps=fpsSamples/fpsTime;fpsSamples=0;fpsTime=0;if(fps<42&&pixelRatioCap>1){fpsLowStreak++;if(fpsLowStreak>=2){pixelRatioCap=Math.max(1,pixelRatioCap-0.25);renderer.setPixelRatio(pixelRatioCap);fpsLowStreak=0;}}else fpsLowStreak=0;}
 if(now-lastTv>750){drawTV(tvStep++);lastTv=now;}
 if(now-lastPc>1150){drawPC(pcStep++);lastPc=now;}
 progressSmooth=damp(progressSmooth,progressTarget,4.2,dt);setRoomLabel();
 var i0=Math.max(0,Math.min(ROOMS.length-2,Math.floor(progressSmooth))),fr=Math.max(0,Math.min(1,progressSmooth-i0));
 var a=ROOMS[i0],b=ROOMS[i0+1]||a;
 var tc=[a.cam[0]+(b.cam[0]-a.cam[0])*fr,a.cam[1]+(b.cam[1]-a.cam[1])*fr,a.cam[2]+(b.cam[2]-a.cam[2])*fr];
 var tl=[a.look[0]+(b.look[0]-a.look[0])*fr,a.look[1]+(b.look[1]-a.look[1])*fr,a.look[2]+(b.look[2]-a.look[2])*fr];
 camPos.x=damp(camPos.x,tc[0],3.2,dt);camPos.y=damp(camPos.y,tc[1],3.2,dt);camPos.z=damp(camPos.z,tc[2],3.2,dt);
 lookCur.x=damp(lookCur.x,tl[0],3.2,dt);lookCur.y=damp(lookCur.y,tl[1],3.2,dt);lookCur.z=damp(lookCur.z,tl[2],3.2,dt);
 camera.position.copy(camPos);camera.lookAt(lookCur);
 if(trophy){trophy.rotation.y+=dt*0.6;}
 renderer.render(scene,camera);
}
requestAnimationFrame(frame);
})();
