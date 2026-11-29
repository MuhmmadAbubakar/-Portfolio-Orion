(function(){
"use strict";
var year=document.getElementById('year'); if(year) year.textContent=new Date().getFullYear();
var WAYPOINTS=[
 {key:'start',label:'Start',eyebrow:'Start',title:'Give me a rough idea. I will turn it into a working site.',tag:'Web Development, Automation, AI',body:'Hello, I am Abubakar Mughal. I build websites and web apps that look good and work well. I also set up automation and AI that follow up, book appointments, and keep business systems clean. GoHighLevel is one of the platforms I work with every day.',note:'Based in Multan, Pakistan, working remotely. Experience across Hashturn, o1e Mortgage and HL Pro Tools.',color:0xffd60a,actions:[['Book a call','https://calendly.com/abubakarmughal1401/30min'],['Main portfolio','https://abubakar-mughal.netlify.app/']]},
 {key:'campusverse',label:'CampusVerse',eyebrow:'01 / Project',title:'CampusVerse',tag:'Next.js, 3D Campus — Next.js 14, React Three Fiber, Three.js, Zoom Meeting SDK',body:'A virtual open-world 3D campus for students, with a central lobby and rooms around it: Library, Course Rooms, Cafe Bar, and TV and Game Room. Students walk around in 3D, meet Layla the librarian in the Library and Rayan the barista in the Cafe Bar and talk to them, doors open on approach, and they can sit, have coffee, listen to music, and join real Zoom meetings by number and passcode inside the rooms.',note:'A 3D lobby with Library, Course Rooms, Cafe Bar and TV and Game Room, characters to talk to, and Zoom meetings inside the rooms.',color:0x38bdf8,actions:[]},
 {key:'hashmovies',label:'Hash Movies',eyebrow:'02 / Project',title:'Hash Movies',tag:'Web Development — Astro, TMDB, YouTube',body:'Movie search with live ratings and trailers. I built the site with Astro. Search and trending lists are fast, ratings come directly from TMDB, and trailers play through YouTube. The API key itself is never put on the site.',note:'Maya is its guide in the earlier version: a fast movie site with ratings from TMDB and trailers through YouTube.',color:0xf472b6,actions:[]},
 {key:'o1e',label:'o1e Mortgage',eyebrow:'03 / Project',title:'o1e Mortgage',tag:'GoHighLevel, CRM — Agency Admin, Jan 2025 to Sep 2025',body:'A dashboard that keeps loan work easy to follow. At o1e Mortgage I was Agency Admin: managing the CRM, pipelines and sub accounts, building and fixing workflows, and keeping follow ups, calendars and conversations in order. I also built an Encompass app that pulls loan data into a dashboard with user stats.',note:'No lead gets forgotten: a clean GoHighLevel CRM and a dashboard the team can follow.',color:0x34d399,actions:[]},
 {key:'hermes',label:'Hermes',eyebrow:'04 / Project',title:'Hermes',tag:'Local AI Agent — Hermes Agent, Ollama, Qwen, 21 tools, 52 skills',body:'My local AI agent with 21 tools and 52 skills, running on my own PC. Hermes Agent with Ollama and a Qwen model. It works from its library and can even reply on WhatsApp.',note:'Give it the repetitive work: a local agent that runs on my own machine, not in someone else\u2019s cloud.',color:0xa78bfa,actions:[]},
 {key:'reports',label:'Daily Reports',eyebrow:'05 / Project',title:'Daily Report Automation',tag:'Power Automate, Microsoft Teams — at Hashturn',body:'End of day reports posted for the team, automatically. A Power Automate flow in Microsoft Teams: a team member submits the end of day form, Power Automate picks it up straight away, and the report posts itself in the Daily Report channel. No chasing, no copy and paste, no missed reports. Shifts, clock in and out, and time off requests live in the same system.',note:'The Daily Report channel in the HashAcademy team, with shifts and time off in the same environment.',color:0xfb923c,actions:[]},
 {key:'chessy',label:'Chessy',eyebrow:'06 / Project',title:'Chessy',tag:'Game Development, Chess — first released game, on itch.io',body:'His first released game. Play chess and become Chessy. It is a downloadable game (chess.zip, 12 MB) on itch.io, status Released, and his only game on itch.io so far. He notes he built his first game and will add patch updates later.',note:'Play / Download on itch.io as ab.mu2713.',color:0xfacc15,actions:[['Play / Download on itch.io','https://abmu2713.itch.io/chessy']]},
 {key:'skills',label:'Skills',eyebrow:'07 / Skills',title:'What I work with.',tag:'Six areas cover most of my work',body:'Web Development (HTML, CSS, JavaScript, TypeScript, Astro). AI Agents and Automation (Agentic AI, Hermes, Grok, Muse AI, RPA). GoHighLevel (CRM, Pipelines, Calendars, Workflows). Game Development (interactive, web games). Next.js and React (Next.js 14, React 18). E-commerce Development (storefronts, product search). Websites first, then the systems and AI that keep them running.',note:'Click All details as text below for the full skills list.',color:0x60a5fa,actions:[]},
 {key:'experience',label:'Experience',eyebrow:'08 / Experience',title:'The work behind the skills.',tag:'HL Pro Tools, Hashturn, o1e Mortgage',body:'HL Pro Tools, Technical Expert, Nov 2025 to Nov 2026: helping people understand issues, fix workflows, and get the most from GoHighLevel. Hashturn, Senior Website Developer and RPA Automation Expert, Oct 2024 to Oct 2025: website development, RPA automation and agentic AI, GoHighLevel workflows, CRM and pipelines. o1e Mortgage, Agency Admin, Jan 2025 to Sep 2025: CRM, pipelines and sub accounts, workflows, follow ups, calendars and conversations.',note:'Certificates and Education are in All details as text: Coursera Feb 2025 certificate, IBM SkillsBuild course completions, UCP Bachelor of Computer Science 2024 to Present.',color:0x4ade80,actions:[]},
 {key:'contact',label:'Contact',eyebrow:'09 / Contact',title:'Work with me.',tag:'Multan, Pakistan, working remotely',body:'I build the site, set up the systems, and keep everything running. Based in Multan, Pakistan, working remotely. Email me at m.abubakarmughal23@gmail.com, book a 30 minute call, or find me on LinkedIn and GitHub.',note:'Book a call, he would love to hear your idea.',color:0xffd60a,actions:[['Book a call','https://calendly.com/abubakarmughal1401/30min'],['Email me','mailto:m.abubakarmughal23@gmail.com'],['LinkedIn','https://www.linkedin.com/in/muhammadabubakarmughal'],['GitHub','https://github.com/MuhmmadAbubakar']]}
];
var stopLabel=document.getElementById('stopLabel');
var dotsWrap=document.getElementById('waypointDots'); var dots=[];
WAYPOINTS.forEach(function(w,i){var b=document.createElement('button');b.type='button';b.textContent=String(i);b.title=w.label;b.setAttribute('aria-label','Jump to '+w.label+' on the carpet');b.addEventListener('click',function(){jumpTo(i);});dotsWrap.appendChild(b);dots.push(b);});
var allList=document.getElementById('allDetailsList');
if(allList){WAYPOINTS.slice(1,7).forEach(function(w){var h=document.createElement('h3');h.textContent=w.title;var p=document.createElement('p');p.textContent=w.tag+'. '+w.body+' '+w.note;allList.appendChild(h);allList.appendChild(p);});}
var current=-1;
function setWaypoint(i){if(i===current)return;current=i;var w=WAYPOINTS[i];if(stopLabel)stopLabel.textContent=(i===0?'Start: ':'Stop '+i+': ')+w.title;dots.forEach(function(d,j){d.classList.toggle('is-active',j===i);});}
function jumpTo(i){var max=document.documentElement.scrollHeight-window.innerHeight;var target=i/(WAYPOINTS.length-1);window.scrollTo({top:max*target,behavior:'smooth'});autoProgress=target;}
var showAllBtn=document.getElementById('showAll');var allDetails=document.getElementById('allDetails');
if(showAllBtn&&allDetails){showAllBtn.addEventListener('click',function(){allDetails.hidden=!allDetails.hidden;if(!allDetails.hidden)allDetails.scrollIntoView({behavior:'smooth'});});}
var auto=false,autoProgress=0;
var toggle=document.getElementById('flyToggle');var speedInput=document.getElementById('flySpeed');
function setAuto(v){auto=v;if(toggle){toggle.textContent=auto?'Pause':'Fly';toggle.setAttribute('aria-pressed',auto?'true':'false');}if(auto)autoProgress=currentProgress();}
if(toggle)toggle.addEventListener('click',function(){setAuto(!auto);});
var restart=document.getElementById('restartFly');if(restart)restart.addEventListener('click',function(){autoProgress=0;window.scrollTo({top:0,behavior:'smooth'});});
function scrollProgress(){var max=document.documentElement.scrollHeight-window.innerHeight;return max>0?Math.min(1,Math.max(0,window.scrollY/max)):0;}
function currentProgress(){return auto?autoProgress:scrollProgress();}
var progressBar=document.getElementById('flyProgress');
var mouseX=0;window.addEventListener('pointermove',function(e){mouseX=(e.clientX/window.innerWidth-0.5)*2;});
window.addEventListener('keydown',function(e){if(e.key==='ArrowDown'||e.key==='PageDown'){autoProgress=Math.min(1,currentProgress()+0.06);if(!auto)setAuto(true);}if(e.key==='ArrowUp'||e.key==='PageUp'){autoProgress=Math.max(0,currentProgress()-0.06);if(!auto)setAuto(true);}});
var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches; if(reduced&&speedInput) speedInput.value='3';
// ---- Red carpet scene, built like the reference: a long carpet receding
// along the Z axis on a dark ground, content laid flat ON the carpet,
// project titles standing beside the carpet at each stop.
var GAP=64,CARPET_W=18,camera,scene,renderer,signs=[];
function wrapText(ctx,text,x,y,maxW,lineH,maxLines){var words=text.split(' '),line='',lines=0;for(var n=0;n<words.length;n++){var test=line?line+' '+words[n]:words[n];if(ctx.measureText(test).width>maxW&&line){ctx.fillText(line,x,y);y+=lineH;lines++;if(lines>=maxLines)return y;line=words[n];}else{line=test;}}if(line&&lines<maxLines){ctx.fillText(line,x,y);y+=lineH;}return y;}
function panelTexture(w){
 var c=document.createElement('canvas');c.width=900;c.height=1280;var x=c.getContext('2d');
 x.fillStyle='#fff8ee';x.fillRect(0,0,900,1280);
 x.strokeStyle='#c8102e';x.lineWidth=10;x.strokeRect(18,18,864,1244);
 x.strokeStyle='#d4af37';x.lineWidth=3;x.strokeRect(38,38,824,1204);
 x.fillStyle='#c8102e';x.font='700 44px Inter, sans-serif';x.fillText(w.eyebrow.toUpperCase(),70,130);
 x.fillStyle='#141414';x.font='700 92px "Space Grotesk", Inter, sans-serif';
 var y=wrapText(x,w.title,70,250,760,100,2);
 x.fillStyle='#7a0c1e';x.font='600 40px Inter, sans-serif';y=wrapText(x,w.tag,70,y+30,760,52,3);
 x.fillStyle='#262626';x.font='400 42px Inter, sans-serif';y=wrapText(x,w.body,70,y+36,760,58,11);
 x.fillStyle='#555';x.font='italic 400 36px Inter, sans-serif';wrapText(x,w.note,70,Math.min(y+30,1130),760,50,3);
 var t=new THREE.CanvasTexture(c);return t;
}
function titleTexture(text,side){
 var c=document.createElement('canvas');c.width=1400;c.height=300;var x=c.getContext('2d');
 x.clearRect(0,0,1400,300);
 x.fillStyle='#d4af37';x.fillRect(side<0?0:1150,238,250,10);
 x.fillStyle='#ffffff';x.font='700 118px "Space Grotesk", Inter, sans-serif';x.textAlign=side<0?'left':'right';
 x.fillText(text,side<0?0:1400,170);
 var t=new THREE.CanvasTexture(c);return t;
}
function initThree(){
 if(!window.THREE) return false;
 var canvas=document.getElementById('flyCanvas');
 try{renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:true});}catch(e){return false;}
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));renderer.setSize(window.innerWidth,window.innerHeight);
 scene=new THREE.Scene();scene.background=new THREE.Color(0x060606);scene.fog=new THREE.Fog(0x060606,60,240);
 camera=new THREE.PerspectiveCamera(68,window.innerWidth/window.innerHeight,0.1,800);
 scene.add(new THREE.AmbientLight(0xffffff,0.75));
 var sun=new THREE.DirectionalLight(0xfff2d9,0.9);sun.position.set(6,30,10);scene.add(sun);
 var total=(WAYPOINTS.length-1)*GAP;
 // dark ground either side of the carpet
 var ground=new THREE.Mesh(new THREE.PlaneGeometry(300,total+220),new THREE.MeshStandardMaterial({color:0x0a0a0a,roughness:1}));
 ground.rotation.x=-Math.PI/2;ground.position.set(0,-0.08,-total/2+10);scene.add(ground);
 // the carpet itself, unrolled along -Z, with gold edges
 var carpet=new THREE.Mesh(new THREE.PlaneGeometry(CARPET_W,total+120),new THREE.MeshStandardMaterial({color:0xa50024,roughness:0.92}));
 carpet.rotation.x=-Math.PI/2;carpet.position.set(0,0,-total/2+16);scene.add(carpet);
 [-1,1].forEach(function(s){var trim=new THREE.Mesh(new THREE.PlaneGeometry(0.7,total+120),new THREE.MeshStandardMaterial({color:0xd4af37,emissive:0x6b5310,roughness:0.5}));trim.rotation.x=-Math.PI/2;trim.position.set(s*(CARPET_W/2-0.6),0.02,-total/2+16);scene.add(trim);});
 // the roll the carpet came off, at the start
 var roll=new THREE.Mesh(new THREE.CylinderGeometry(2.4,2.4,CARPET_W,28),new THREE.MeshStandardMaterial({color:0x7e001a,roughness:0.85}));
 roll.rotation.z=Math.PI/2;roll.position.set(0,2.4,15);scene.add(roll);
 // faint white line-drawn blocks either side, like sketches in the dark
 for(var gz=20;gz>-total-40;gz-=16){[-1,1].forEach(function(s){var h=5+((gz*7*s)%9+9)%9;var box=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(7,h,7)),new THREE.LineBasicMaterial({color:0x8a8a8a,transparent:true,opacity:0.4}));box.position.set(s*(17+((gz*3)%5+5)%5),h/2,gz);scene.add(box);});}
 WAYPOINTS.forEach(function(w,i){
   var z=-i*GAP;
   // gold line across the carpet marking the stop
   var line=new THREE.Mesh(new THREE.PlaneGeometry(CARPET_W,0.55),new THREE.MeshBasicMaterial({color:0xd4af37}));
   line.rotation.x=-Math.PI/2;line.position.set(0,0.03,z+9);scene.add(line);
   // the project's full details, laid flat ON the carpet
   var panel=new THREE.Mesh(new THREE.PlaneGeometry(13.5,19.5),new THREE.MeshBasicMaterial({map:panelTexture(w)}));
   panel.rotation.x=-Math.PI/2;panel.position.set(0,0.06,z-3);scene.add(panel);
   // its title, standing beside the carpet, alternating sides along Z
   var side=i%2===0?-1:1;
   var sign=new THREE.Mesh(new THREE.PlaneGeometry(15,3.2),new THREE.MeshBasicMaterial({map:titleTexture(w.title,side),transparent:true,side:THREE.DoubleSide}));
   sign.position.set(side*(CARPET_W/2+7.6),3.4,z+7);scene.add(sign);signs.push(sign);
   var post=new THREE.Mesh(new THREE.BoxGeometry(0.28,3.4,0.28),new THREE.MeshStandardMaterial({color:0xd4af37}));
   post.position.set(side*(CARPET_W/2+1.2),1.7,z+7);scene.add(post);
   var light=new THREE.PointLight(0xffd98a,0.55,42);light.position.set(0,7,z);scene.add(light);
 });
 window.addEventListener('resize',function(){camera.aspect=window.innerWidth/window.innerHeight;camera.updateProjectionMatrix();renderer.setSize(window.innerWidth,window.innerHeight);});
 return true;
}
var has3D=initThree(); var smooth=0;
function frame(){
 requestAnimationFrame(frame);
 if(auto){autoProgress=Math.min(1,autoProgress+(parseFloat(speedInput.value)/1000)/60*3.2); if(autoProgress>=1)setAuto(false);}
 var p=currentProgress(); smooth+=(p-smooth)*0.06;
 var idx=Math.round(smooth*(WAYPOINTS.length-1)); setWaypoint(Math.max(0,Math.min(WAYPOINTS.length-1,idx)));
 if(progressBar)progressBar.style.width=(smooth*100).toFixed(1)+'%';
 if(has3D&&renderer&&scene&&camera){
   var total=(WAYPOINTS.length-1)*GAP;
   camera.position.set(mouseX*2.4,8.6,13-smooth*(total+13));
   camera.lookAt(mouseX*4,1.2,camera.position.z-26);
   renderer.render(scene,camera);
 }
}
setWaypoint(0); frame();
})();
