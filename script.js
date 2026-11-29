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
var panel={eyebrow:document.getElementById('wpEyebrow'),title:document.getElementById('wpTitle'),tag:document.getElementById('wpTag'),body:document.getElementById('wpBody'),note:document.getElementById('wpNote'),actions:document.getElementById('wpActions')};
var dotsWrap=document.getElementById('waypointDots'); var dots=[];
WAYPOINTS.forEach(function(w,i){var b=document.createElement('button');b.type='button';b.textContent=String(i);b.title=w.label;b.setAttribute('aria-label','Fly to '+w.label);b.addEventListener('click',function(){jumpTo(i);});dotsWrap.appendChild(b);dots.push(b);});
var allList=document.getElementById('allDetailsList');
if(allList){WAYPOINTS.slice(1,7).forEach(function(w){var h=document.createElement('h3');h.textContent=w.title;var p=document.createElement('p');p.textContent=w.tag+'. '+w.body+' '+w.note;allList.appendChild(h);allList.appendChild(p);});}
var current=-1;
function setWaypoint(i){if(i===current)return;current=i;var w=WAYPOINTS[i];panel.eyebrow.textContent=w.eyebrow;panel.title.textContent=w.title;panel.tag.textContent=w.tag;panel.body.textContent=w.body;panel.note.textContent=w.note;panel.actions.innerHTML='';w.actions.forEach(function(a){var link=document.createElement('a');link.className='btn btn-accent btn-small';link.href=a[1];link.textContent=a[0];if(a[1].indexOf('http')===0){link.target='_blank';link.rel='noopener';}panel.actions.appendChild(link);});dots.forEach(function(d,j){d.classList.toggle('is-active',j===i);});}
function jumpTo(i){var max=document.documentElement.scrollHeight-window.innerHeight;var target=i/(WAYPOINTS.length-1);window.scrollTo({top:max*target,behavior:'smooth'});autoProgress=target;}
var showAllBtn=document.getElementById('showAll');var allDetails=document.getElementById('allDetails');
if(showAllBtn&&allDetails){showAllBtn.addEventListener('click',function(){allDetails.hidden=!allDetails.hidden;if(!allDetails.hidden)allDetails.scrollIntoView({behavior:'smooth'});});}
// Flight state: progress 0..1 from scroll, or auto-fly advancing it
var auto=false,autoProgress=0,lastScrollProgress=0;
var toggle=document.getElementById('flyToggle');var speedInput=document.getElementById('flySpeed');
function setAuto(v){auto=v;if(toggle){toggle.textContent=auto?'Pause':'Fly';toggle.setAttribute('aria-pressed',auto?'true':'false');}if(auto)autoProgress=currentProgress();}
if(toggle)toggle.addEventListener('click',function(){setAuto(!auto);});
var restart=document.getElementById('restartFly');if(restart)restart.addEventListener('click',function(){autoProgress=0;window.scrollTo({top:0,behavior:'smooth'});});
function scrollProgress(){var max=document.documentElement.scrollHeight-window.innerHeight;return max>0?Math.min(1,Math.max(0,window.scrollY/max)):0;}
function currentProgress(){return auto?autoProgress:scrollProgress();}
var progressBar=document.getElementById('flyProgress');
var mouseX=0,mouseY=0;window.addEventListener('pointermove',function(e){mouseX=(e.clientX/window.innerWidth-0.5)*2;mouseY=(e.clientY/window.innerHeight-0.5)*2;});
window.addEventListener('keydown',function(e){if(e.key==='ArrowDown'||e.key==='PageDown'){autoProgress=Math.min(1,currentProgress()+0.06);if(!auto)setAuto(true);}if(e.key==='ArrowUp'||e.key==='PageUp'){autoProgress=Math.max(0,currentProgress()-0.06);if(!auto)setAuto(true);}});
var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches; if(reduced) speedInput.value='3';
// Three.js fly-through
var GAP=60,camera,scene,renderer,gates=[];
function initThree(){
 if(!window.THREE) return false;
 var canvas=document.getElementById('flyCanvas');
 try{renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:true,alpha:false});}catch(e){return false;}
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));renderer.setSize(window.innerWidth,window.innerHeight);
 scene=new THREE.Scene();scene.background=new THREE.Color(0x040816);scene.fog=new THREE.FogExp2(0x040816,0.012);
 camera=new THREE.PerspectiveCamera(72,window.innerWidth/window.innerHeight,0.1,600);
 scene.add(new THREE.AmbientLight(0x8899ff,0.7));
 // starfield / particles tunnel
 var N=1400,pos=new Float32Array(N*3);
 for(var i=0;i<N;i++){pos[i*3]=(Math.random()-0.5)*90;pos[i*3+1]=(Math.random()-0.5)*60;pos[i*3+2]=-Math.random()*(WAYPOINTS.length*GAP+80)+20;}
 var geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
 scene.add(new THREE.Points(geo,new THREE.PointsMaterial({color:0xbcd2ff,size:0.55})));
 // gates + floating panels for each waypoint
 WAYPOINTS.forEach(function(w,i){
   var z=-i*GAP;
   var gate=new THREE.Mesh(new THREE.TorusGeometry(11,0.45,12,48),new THREE.MeshBasicMaterial({color:w.color}));
   gate.position.set(0,0,z);scene.add(gate);gates.push(gate);
   for(var k=0;k<7;k++){var box=new THREE.Mesh(new THREE.BoxGeometry(3.2,2,0.35),new THREE.MeshStandardMaterial({color:w.color,emissive:w.color,emissiveIntensity:0.25,metalness:0.3,roughness:0.4}));
     var side=k%2===0?-1:1;box.position.set(side*(14+Math.random()*7),(Math.random()-0.5)*14,z-6-Math.random()*22);box.rotation.y=side*0.5;scene.add(box);gates.push(box);}
   var light=new THREE.PointLight(w.color,1.1,55);light.position.set(0,4,z-4);scene.add(light);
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
   camera.position.z=8-smooth*(total+18);
   camera.position.x=mouseX*3.2; camera.position.y=-mouseY*2.2;
   camera.lookAt(mouseX*5,-mouseY*3,camera.position.z-20);
   camera.rotation.z+=mouseX*0.04;
   gates.forEach(function(g,i){g.rotation.z+=0.0015+(i%3)*0.0006;});
   renderer.render(scene,camera);
 }
}
setWaypoint(0); frame();
})();
