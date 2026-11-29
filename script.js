(function(){
"use strict";
var PROJECTS=[
 {title:"CampusVerse",tag:"Next.js 14, React Three Fiber, Three.js, Zoom Meeting SDK",body:"A virtual open-world 3D campus for students. Lobby with Library, Course Rooms, Cafe Bar and TV/Game Room. Meet Layla the librarian and Rayan the barista, join real Zoom meetings by number and passcode.",note:"My biggest build so far."},
 {title:"Hash Movies",tag:"Astro, TMDB ratings, YouTube trailers",body:"A movie site built with Astro. Ratings pulled directly from TMDB, trailers through YouTube. The API key itself is never put on the site.",note:"Film nights without guesswork."},
 {title:"o1e Mortgage",tag:"GoHighLevel, Encompass, dashboards",body:"Agency Admin work: GoHighLevel CRM, pipelines and sub-accounts, plus an Encompass app pulling loan data into a dashboard with user stats.",note:"Jan 2025 to Sep 2025."},
 {title:"Hermes",tag:"Hermes Agent, Ollama, Qwen, 21 tools, 52 skills",body:"My local AI agent on my own PC. It replies on WhatsApp from its library, any time of day.",note:"21 tools, 52 skills."},
 {title:"Daily Report Automation",tag:"Power Automate, Microsoft Teams, Forms",body:"End of day Forms reports posted automatically into the Daily Report channel in Teams, with shifts, clock in and out, and time-off requests.",note:"Built at Hashturn."},
 {title:"Chessy",tag:"My first game, on itch.io",body:"Play chess and become chessy. Released on itch.io as a downloadable game, chess.zip at 12 MB, under ab.mu2713.",note:"https://abmu2713.itch.io/chessy"}
];
var SKILLS=[["Web Development","HTML, CSS, JavaScript, TypeScript, Astro"],["AI Agents and Automation","Agentic AI, Hermes, Grok, Muse AI, RPA"],["GoHighLevel","CRM, Pipelines, Calendars, Workflows"],["Game Development","Interactive and web games"],["Next.js and React","Next.js 14, React 18"],["E-commerce Development","Storefronts and product search"]];
var REPOS=["Myportfolio — my main portfolio","HASH-Movies — the movie site","study-area — CampusVerse","Portfoilo-hermes — Hermes themed site","-Portfolio-Orion — this room","wintrchess — FrostBoard chess"];
var VIEWS=[
 {name:"Left: the books",cam:[-9,4.8,14],look:[-12,4.2,-8]},
 {name:"Centre: the table",cam:[0,4.8,14],look:[0,3.6,-6]},
 {name:"Right: certificates and GitHub",cam:[9,4.8,14],look:[12,4.2,-8]}
];
var roomLabel=document.getElementById('roomLabel');
var roomDots=document.getElementById('roomDots');var navDots=[];
if(roomDots){VIEWS.forEach(function(r){var s=document.createElement('span');s.className='room-dot';roomDots.appendChild(s);navDots.push(s);});}
var projectList=document.getElementById('projectList');
if(projectList){PROJECTS.forEach(function(p){var h=document.createElement('h3');h.textContent=p.title;var t=document.createElement('p');t.textContent=p.tag+'. '+p.body+' '+p.note;projectList.appendChild(h);projectList.appendChild(t);});}
var current=1,progressTarget=1,progressSmooth=1;
function setViewLabel(){var idx=Math.round(progressSmooth);current=idx;if(roomLabel)roomLabel.textContent=VIEWS[Math.max(0,Math.min(2,idx))].name;navDots.forEach(function(d,j){d.classList.toggle('is-active',j===idx);});var bar=document.getElementById('scrollProgress');if(bar)bar.style.transform='scaleX('+(progressSmooth/2)+')';}
function goTo(i){progressTarget=Math.max(0,Math.min(VIEWS.length-1,i));}
var allDetails=document.getElementById('allDetails');
var showAll=document.getElementById('showAll'),hideAll=document.getElementById('hideAll');
if(showAll)showAll.addEventListener('click',function(){allDetails.hidden=false;});
if(hideAll)hideAll.addEventListener('click',function(){allDetails.hidden=true;});
window.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowDown')goTo(Math.round(progressTarget)+1);if(e.key==='ArrowLeft'||e.key==='ArrowUp')goTo(Math.round(progressTarget)-1);});
window.addEventListener('wheel',function(e){if(allDetails&&!allDetails.hidden)return;e.preventDefault();var d=e.deltaY;if(e.deltaMode===1)d*=33;if(e.deltaMode===2)d*=window.innerHeight;progressTarget=Math.max(0,Math.min(2,progressTarget+d*0.0012));clearTimeout(window.__snapT);window.__snapT=setTimeout(function(){progressTarget=Math.round(progressTarget);},650);},{passive:false});
var touchY=null;
window.addEventListener('touchstart',function(e){touchY=e.touches[0].clientY;},{passive:true});
window.addEventListener('touchmove',function(e){if(touchY===null||(allDetails&&!allDetails.hidden))return;var y=e.touches[0].clientY;progressTarget=Math.max(0,Math.min(2,progressTarget+(touchY-y)*0.004));touchY=y;},{passive:true});
window.addEventListener('touchend',function(){touchY=null;progressTarget=Math.round(progressTarget);},{passive:true});
var mouseLook={x:0,y:0};
window.addEventListener('pointermove',function(e){mouseLook.x=(e.clientX/window.innerWidth-0.5)*3.2;mouseLook.y=(0.5-e.clientY/window.innerHeight)*1.2;},{passive:true});
function wrap(ctx,text,x,y,maxW,lineH,maxLines){var words=text.split(' '),line='',lines=0;for(var n=0;n<words.length;n++){var test=line?line+' '+words[n]:words[n];if(ctx.measureText(test).width>maxW&&line){ctx.fillText(line,x,y);y+=lineH;lines++;if(lines>=maxLines)return y;line=words[n];}else{line=test;}}if(line&&lines<maxLines){ctx.fillText(line,x,y);y+=lineH;}return y;}
function makeTex(w,h,draw){var c=document.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d');draw(x,w,h);var t=new THREE.CanvasTexture(c);if(THREE.sRGBEncoding)t.encoding=THREE.sRGBEncoding;return t;}
function boardTex(title,lines,bg,fg){return makeTex(900,640,function(x){x.fillStyle=bg;x.fillRect(0,0,900,640);x.fillStyle=fg;x.font='700 54px "Space Grotesk", sans-serif';wrap(x,title,50,96,800,62,2);x.font='500 35px Inter, sans-serif';var y=205;lines.forEach(function(l){y=wrap(x,l,50,y,800,48,2)+12;});});}
function certTex(kind,title,line1,dateText){return makeTex(880,620,function(x){x.fillStyle='#fdf6e3';x.fillRect(0,0,880,620);x.strokeStyle='#b07d2b';x.lineWidth=8;x.strokeRect(20,20,840,580);x.lineWidth=2;x.strokeRect(42,42,796,536);x.fillStyle='#7a5a17';x.font='600 32px Inter, sans-serif';x.textAlign='center';x.fillText(kind.toUpperCase(),440,118);x.fillStyle='#1c130a';x.font='700 50px "Space Grotesk", sans-serif';wrap(x,title,440,200,720,58,2);x.font='400 31px Inter, sans-serif';x.fillStyle='#333';x.fillText('Awarded to Abubakar Mughal',440,330);wrap(x,line1,440,392,720,42,2);x.fillText(dateText,440,505);x.textAlign='left';});}
var scene,camera,renderer,trophy=null,openBook=null,bookPage=0,laptopScreen=null,person=null,frameNo=0;
var camPos=null,lookCur=null,pixelRatioCap=1.5,fpsSamples=0,fpsTime=0,fpsLowStreak=0;
function box(w,h,d,color,x,y,z,parent){var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color:color,roughness:0.9}));m.position.set(x,y,z);(parent||scene).add(m);return m;}
function framed(tex,w,h,x,y,z){var g=new THREE.Group();var back=new THREE.Mesh(new THREE.BoxGeometry(w+0.35,h+0.35,0.18),new THREE.MeshStandardMaterial({color:0x6b4f2a,roughness:0.6}));g.add(back);var face=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex}));face.position.z=0.1;g.add(face);g.position.set(x,y,z);scene.add(g);return g;}
var BOOK_PAGES=[
 ["CampusVerse","A virtual 3D campus: Library, Course Rooms, Cafe Bar, TV and Game Room. Layla and Rayan to talk to, Zoom meetings inside.","Hash Movies","Ratings live from TMDB, trailers on YouTube. Built with Astro."],
 ["My Skills","Web Development, GoHighLevel, AI Agents and Automation, Game Development, Next.js and React, E-commerce Development.","Hermes","My local AI agent: 21 tools, 52 skills, replies on WhatsApp."],
 ["Experience","HL Pro Tools, Technical Expert. Hashturn, Senior Website Developer and RPA Expert. o1e Mortgage, Agency Admin.","Chessy","My first game, on itch.io. Play chess and become chessy."]
];
function drawBook(page){
 if(!openBook)return;var x=openBook.x;x.fillStyle='#f7efdb';x.fillRect(0,0,1024,640);x.fillStyle='#d8c9a3';x.fillRect(502,0,20,640);
 x.fillStyle='#1c130a';x.font='700 52px "Space Grotesk", sans-serif';wrap(x,BOOK_PAGES[page][0],56,100,400,60,2);x.font='400 36px Inter, sans-serif';wrap(x,BOOK_PAGES[page][1],56,210,400,50,7);
 x.font='700 52px "Space Grotesk", sans-serif';wrap(x,BOOK_PAGES[page][2],568,100,400,60,2);x.font='400 36px Inter, sans-serif';wrap(x,BOOK_PAGES[page][3],568,210,400,50,7);
 x.fillStyle='#8a6d3f';x.font='600 28px Inter, sans-serif';x.fillText('Page '+(page+1)+' of '+BOOK_PAGES.length+' — click the book to turn',56,590);
 openBook.tex.needsUpdate=true;
}
function drawLaptop(f){
 if(!laptopScreen)return;var x=laptopScreen.x,page=f%3;
 x.fillStyle='#ffffff';x.fillRect(0,0,1024,640);x.fillStyle='#111827';x.fillRect(0,0,1024,84);x.fillStyle='#fff';x.font='700 38px Inter, sans-serif';x.fillText('abubakar-mughal.netlify.app',36,56);x.fillStyle='#ffd98a';x.fillRect(880,24,110,38);
 x.fillStyle='#111827';
 if(page===0){x.font='700 72px "Space Grotesk", sans-serif';wrap(x,'Abubakar Mughal',36,190,940,84,2);x.font='600 46px Inter, sans-serif';wrap(x,'Web Developer and Automation Expert',36,300,940,58,2);x.font='400 38px Inter, sans-serif';wrap(x,'Websites, GoHighLevel, RPA and AI agents. Based in Multan, working remotely.',36,410,940,52,3);}
 else if(page===1){x.font='700 60px "Space Grotesk", sans-serif';x.fillText('Projects',36,170);x.font='500 42px Inter, sans-serif';var y=260;PROJECTS.slice(0,4).forEach(function(p){wrap(x,p.title+' — '+p.tag,36,y,940,54,1);y+=82;});}
 else{x.font='700 60px "Space Grotesk", sans-serif';x.fillText('Skills and Contact',36,170);x.font='500 40px Inter, sans-serif';var y2=260;SKILLS.slice(0,3).forEach(function(s){wrap(x,s[0],36,y2,940,52,1);y2+=76;});wrap(x,'Email: m.abubakarmughal23@gmail.com',36,520,940,52,1);}
 laptopScreen.tex.needsUpdate=true;
}
function buildRoom(){
 // One room: floor, rug, back and side walls, ceiling, window with light
 var floor=new THREE.Mesh(new THREE.PlaneGeometry(36,24),new THREE.MeshStandardMaterial({color:0x7a5a36,roughness:0.95}));floor.rotation.x=-Math.PI/2;scene.add(floor);
 box(16,0.18,10,0x7a1f1f,0,0.1,3);
 var back=new THREE.Mesh(new THREE.PlaneGeometry(36,13),new THREE.MeshStandardMaterial({color:0xE8DCC4,roughness:1}));back.position.set(0,6.5,-11);scene.add(back);
 [-18.2,18.2].forEach(function(off){var side=new THREE.Mesh(new THREE.PlaneGeometry(24,13),new THREE.MeshStandardMaterial({color:0xD9C7A7,roughness:1}));side.rotation.y=off<0?Math.PI/2:-Math.PI/2;side.position.set(off,6.5,0);scene.add(side);});
 var ceil=new THREE.Mesh(new THREE.PlaneGeometry(36,24),new THREE.MeshStandardMaterial({color:0x2a2016,roughness:1}));ceil.rotation.x=Math.PI/2;ceil.position.set(0,13,0);scene.add(ceil);
 var lamp=new THREE.PointLight(0xffe6b8,0.9,55);lamp.position.set(0,10,3);scene.add(lamp);
 // Window on back wall, centre-right
 box(7,6,0.3,0x87b5d6,-4,7.5,-10.8);box(0.25,6,0.35,0x5a4020,-4,7.5,-10.7);box(7,0.25,0.35,0x5a4020,-4,7.5,-10.7);
 framed(boardTex("Abubakar Mughal",["Web Developer and Automation Expert","Welcome to my room. Scroll to look around."],'#1c130a','#f3e9d2'),7.5,5,4.5,8,-10.8);
 // LEFT: bed
 box(9,1.2,5.5,0x5a4020,-12.5,0.7,5);box(9,1,5.5,0xd8d2c4,-12.5,1.6,5);box(8.6,0.7,3.4,0x34558a,-12.5,2,6);box(3.4,0.8,1.6,0xffffff,-15.5,2.2,2.9);box(9,3.6,0.5,0x4a3418,-12.5,2.4,2.1);
 // LEFT WALL: bookshelf full of books
 var shelf=new THREE.Group();shelf.position.set(-13,0,-9.6);scene.add(shelf);box(11,10,1.2,0x5a4020,0,5,0,shelf);
 var cols=[0xa33b3b,0x3b6ea3,0x3ba35a,0xc7a23a,0x7a4a9e,0x3aa3a0,0xc76a3a,0x888888];
 for(var sh=0;sh<4;sh++){box(10.4,0.3,1,0x6e5230,0,1.5+sh*2.3,0.2,shelf);for(var bk=0;bk<11;bk++){var bh=1.3+((bk*37+sh*11)%5)*0.16;box(0.75,bh,0.8,cols[(bk+sh*3)%cols.length],-4.4+bk*0.9,1.65+sh*2.3+bh/2,0.2,shelf);}}
 framed(boardTex("The Bookshelf",["Books on the left side of the room.","The open book on the table turns its pages."],'#1c130a','#f3e9d2'),6,2.6,-13,11.2,-10.8);
 // CENTRE: table, open laptop, open book, mug, and the person
 box(11,0.4,4.2,0x5a4020,0,2.1,4);box(0.5,2,0.5,0x4a3418,-5,1,2.4);box(0.5,2,0.5,0x4a3418,5,1,2.4);box(0.5,2,0.5,0x4a3418,-5,1,5.6);box(0.5,2,0.5,0x4a3418,5,1,5.6);
 // Laptop open at left end of the table, screen facing the person and you
 var lapCanvas=document.createElement('canvas');lapCanvas.width=1024;lapCanvas.height=640;laptopScreen={c:lapCanvas,x:lapCanvas.getContext('2d'),tex:new THREE.CanvasTexture(lapCanvas)};
 box(3.6,0.18,2.6,0x22242a,-3.2,2.4,4.2);
 var lapGroup=new THREE.Group();lapGroup.position.set(-3.2,2.45,3.1);lapGroup.rotation.x=-0.28;scene.add(lapGroup);
 var lapBack=new THREE.Mesh(new THREE.BoxGeometry(3.6,2.5,0.14),new THREE.MeshStandardMaterial({color:0x111318,roughness:0.5}));lapGroup.add(lapBack);
 var lapFace=new THREE.Mesh(new THREE.PlaneGeometry(3.35,2.25),new THREE.MeshBasicMaterial({map:laptopScreen.tex}));lapFace.position.z=0.09;lapGroup.add(lapFace);
 // Open book at right end of the table
 var bookCanvas=document.createElement('canvas');bookCanvas.width=1024;bookCanvas.height=640;openBook={c:bookCanvas,x:bookCanvas.getContext('2d'),tex:new THREE.CanvasTexture(bookCanvas),mesh:null};
 var bookGroup=new THREE.Group();bookGroup.position.set(3.4,2.45,4.4);bookGroup.rotation.x=-Math.PI/2+0.35;scene.add(bookGroup);
 var bookMesh=new THREE.Mesh(new THREE.PlaneGeometry(4.6,2.9),new THREE.MeshBasicMaterial({map:openBook.tex}));bookGroup.add(bookMesh);openBook.mesh=bookGroup;
 box(4.8,0.18,3.1,0x7a1f1f,3.4,2.32,4.4);
 var mug=new THREE.Mesh(new THREE.CylinderGeometry(0.32,0.32,0.7,14),new THREE.MeshStandardMaterial({color:0xc23b3b,roughness:0.6}));mug.position.set(0.6,2.65,3.2);scene.add(mug);
 // The person, seated on a chair at the table, facing the laptop and book
 person=new THREE.Group();person.position.set(0.4,0,7.6);scene.add(person);
 box(2.6,3,0.5,0x4a3418,0,1.5,1.1,person); // chair back behind him
 var torso=box(1.9,2.4,1,0x34558a,0,2.9,0,person);
 var headG=new THREE.Group();headG.position.set(0,4.6,0);person.add(headG);box(1.15,1.25,1.15,0xd9a37a,0,0,0,headG);box(1.25,0.45,1.25,0x241a10,0,0.62,0,headG);
 person.userData.head=headG;
 function arm(side){var g=new THREE.Group();g.position.set(side*1.15,3.9,0);person.add(g);var a=box(0.45,0.45,2.2,0x34558a,0,-0.15,-1,g);return g;}
 person.userData.armL=arm(-1);person.userData.armR=arm(1);
 box(0.65,1.8,0.65,0x2b2b30,-0.55,0.9,-0.4,person);box(0.65,1.8,0.65,0x2b2b30,0.55,0.9,-0.4,person); // seated legs forward
 person.userData.mug=mug;
 // RIGHT WALL: certificates, education, and the GitHub board chart
 framed(certTex("Certificate","Build a Website using an API with HTML, JavaScript, and JSON","Coursera course certificate","February 2025"),6.4,4.5,8.5,8.6,-10.8);
 framed(certTex("Course Completion","Introduction to Artificial Intelligence","IBM SkillsBuild, 1 hour, course completion","20 November 2026"),5.2,3.7,15.2,8.8,-10.8);
 framed(boardTex("Education",["University of Central Punjab, BS Computer Science, 2024 to Present. Vice President, IT Society.","Government Science College, ICS, 2022 to 2024. Soccer team captain.","Government Millat High School, 2020 to 2022."],'#fdf6e3','#1c130a'),7.2,4.4,8.5,3.4,-10.8);
 framed(boardTex("GitHub Board",["github.com/MuhmmadAbubakar","Repositories and the plan:"].concat(REPOS), '#101418','#ffffff'),8.6,5.6,15,3.6,-10.8);
 // Trophy on a pedestal, right side, clickable
 box(2,2.4,2,0x3a2a16,12.5,1.2,3);
 trophy=new THREE.Group();trophy.position.set(12.5,2.4,3);scene.add(trophy);
 var gold=new THREE.MeshStandardMaterial({color:0xd4af37,metalness:0.85,roughness:0.25,emissive:0x4a3805});
 var cup=new THREE.Mesh(new THREE.CylinderGeometry(1,0.6,1.6,20),gold);cup.position.y=1.6;trophy.add(cup);
 var stem=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,0.75,12),gold);stem.position.y=0.5;trophy.add(stem);
 var base=new THREE.Mesh(new THREE.CylinderGeometry(0.8,0.9,0.35,16),gold);base.position.y=0.17;trophy.add(base);
 [-1,1].forEach(function(s){var hd=new THREE.Mesh(new THREE.TorusGeometry(0.6,0.12,10,20,Math.PI),gold);hd.position.set(s*1,1.75,0);hd.rotation.z=s>0?-Math.PI/2:Math.PI/2;trophy.add(hd);});
 var glow=new THREE.PointLight(0xffd98a,0.65,15);glow.position.set(12.5,5,3);scene.add(glow);
}
function animatePerson(now){
 if(!person)return;var t=now/1000,phase=Math.floor(now/3600)%4,u=person.userData;
 var bob=Math.sin(t*7)*0.08;
 if(phase===0){ // typing on the laptop
   u.armL.rotation.x=-0.25+bob*0.4;u.armR.rotation.x=-0.25-bob*0.4;u.head.rotation.y=-0.35;u.head.rotation.x=0.15;
 }else if(phase===1){ // turning the open book's page
   u.armL.rotation.x=-0.2;u.armR.rotation.x=-0.7+Math.sin(t*2)*0.15;u.head.rotation.y=0.4;u.head.rotation.x=0.2;
   if(!animatePerson._turned||animatePerson._phase!==1){bookPage=(bookPage+1)%BOOK_PAGES.length;drawBook(bookPage);animatePerson._turned=true;}
 }else if(phase===2){ // pointing up at the certificates and GitHub board
   u.armL.rotation.x=-0.2;u.armR.rotation.x=-1.5;u.armR.rotation.z=-0.5;u.head.rotation.y=0.55;u.head.rotation.x=-0.1;
 }else{ // coffee, then back to the laptop
   u.armL.rotation.x=-0.25;u.armR.rotation.x=-0.9+Math.sin(t*1.5)*0.08;u.armR.rotation.z=0;u.head.rotation.y=-0.15;u.head.rotation.x=0.05;
 }
 if(phase!==2)u.armR.rotation.z=0;
 animatePerson._phase=phase;
 person.position.y=Math.sin(t*1.6)*0.04;
}
function initThree(){
 if(!window.THREE)return false;
 var canvas=document.getElementById('roomCanvas');
 try{renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:true,powerPreference:'high-performance',stencil:false});}catch(e){return false;}
 pixelRatioCap=Math.min(window.devicePixelRatio||1,1.5);renderer.setPixelRatio(pixelRatioCap);renderer.setSize(window.innerWidth,window.innerHeight);
 if(THREE.sRGBEncoding)renderer.outputEncoding=THREE.sRGBEncoding;
 if(THREE.ACESFilmicToneMapping){renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;}
 scene=new THREE.Scene();scene.background=new THREE.Color(0x17110c);scene.fog=new THREE.Fog(0x17110c,60,200);
 camera=new THREE.PerspectiveCamera(66,window.innerWidth/window.innerHeight,0.1,600);
 scene.add(new THREE.AmbientLight(0xfff4e0,0.55));
 buildRoom();drawBook(0);drawLaptop(0);
 camPos=new THREE.Vector3(VIEWS[1].cam[0],VIEWS[1].cam[1],VIEWS[1].cam[2]);
 lookCur=new THREE.Vector3(VIEWS[1].look[0],VIEWS[1].look[1],VIEWS[1].look[2]);
 var resizeTimer=0;window.addEventListener('resize',function(){if(resizeTimer)cancelAnimationFrame(resizeTimer);resizeTimer=requestAnimationFrame(function(){camera.aspect=window.innerWidth/window.innerHeight;camera.updateProjectionMatrix();renderer.setSize(window.innerWidth,window.innerHeight);});},{passive:true});
 var ray=new THREE.Raycaster(),mouse=new THREE.Vector2();
 function hit(e,obj){if(!obj)return false;mouse.x=(e.clientX/window.innerWidth)*2-1;mouse.y=-(e.clientY/window.innerHeight)*2+1;ray.setFromCamera(mouse,camera);return ray.intersectObject(obj,true).length>0;}
 canvas.addEventListener('click',function(e){if(hit(e,trophy)){window.open('https://github.com/MuhmmadAbubakar','_blank');return;}if(openBook&&hit(e,openBook.mesh)){bookPage=(bookPage+1)%BOOK_PAGES.length;drawBook(bookPage);}});
 var queued=false,lastEv=null;canvas.addEventListener('pointermove',function(e){lastEv=e;if(queued)return;queued=true;requestAnimationFrame(function(){queued=false;if(lastEv)canvas.style.cursor=(hit(lastEv,trophy)||(openBook&&hit(lastEv,openBook.mesh)))?'pointer':'default';});},{passive:true});
 return true;
}
var has3D=initThree();
if(!has3D&&allDetails){allDetails.hidden=false;}
goTo(1);setViewLabel();
var lastLap=0,lapStep=0,lastTime=performance.now();
function damp(cur,target,lambda,dt){return (window.THREE&&THREE.MathUtils)?THREE.MathUtils.damp(cur,target,lambda,dt):cur+(target-cur)*(1-Math.exp(-lambda*dt));}
function frame(now){
 requestAnimationFrame(frame);
 var dt=Math.min(0.05,Math.max(0.001,(now-lastTime)/1000));lastTime=now;frameNo++;
 if(!has3D||document.hidden)return;
 if(allDetails&&!allDetails.hidden)return;
 fpsSamples++;fpsTime+=dt;
 if(fpsTime>=2){var fps=fpsSamples/fpsTime;fpsSamples=0;fpsTime=0;if(fps<42&&pixelRatioCap>1){fpsLowStreak++;if(fpsLowStreak>=2){pixelRatioCap=Math.max(1,pixelRatioCap-0.25);renderer.setPixelRatio(pixelRatioCap);fpsLowStreak=0;}}else fpsLowStreak=0;}
 if(now-lastLap>1400){drawLaptop(lapStep++);lastLap=now;}
 progressSmooth=damp(progressSmooth,progressTarget,4.2,dt);setViewLabel();
 var i0=Math.max(0,Math.min(VIEWS.length-2,Math.floor(progressSmooth))),fr=Math.max(0,Math.min(1,progressSmooth-i0));
 var a=VIEWS[i0],b=VIEWS[i0+1]||a;
 var tc=[a.cam[0]+(b.cam[0]-a.cam[0])*fr,a.cam[1]+(b.cam[1]-a.cam[1])*fr,a.cam[2]+(b.cam[2]-a.cam[2])*fr];
 var tl=[a.look[0]+(b.look[0]-a.look[0])*fr+mouseLook.x,a.look[1]+(b.look[1]-a.look[1])*fr+mouseLook.y,a.look[2]+(b.look[2]-a.look[2])*fr];
 camPos.x=damp(camPos.x,tc[0],3.2,dt);camPos.y=damp(camPos.y,tc[1],3.2,dt);camPos.z=damp(camPos.z,tc[2],3.2,dt);
 lookCur.x=damp(lookCur.x,tl[0],3.2,dt);lookCur.y=damp(lookCur.y,tl[1],3.2,dt);lookCur.z=damp(lookCur.z,tl[2],3.2,dt);
 camera.position.copy(camPos);camera.lookAt(lookCur);
 animatePerson(now);
 if(trophy)trophy.rotation.y+=dt*0.6;
 renderer.render(scene,camera);
}
requestAnimationFrame(frame);
})();
