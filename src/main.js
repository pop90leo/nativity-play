import { startNativityAR, stopNativityAR } from './ar-experience.js';
import './style.css';

const scenes = [
 {time:'00:00',title:'The Promise',ref:'Isaiah 9:6',en:'For generations, the people waited in hope. Into the quiet of the world, God was preparing to send the Light.',mr:'पिढ्यान्‌पिढ्या लोक आशेने वाट पाहत होते. जगाच्या शांततेत देव प्रकाश पाठविण्याची तयारी करीत होता.',visual:'star',tag:'A LIGHT IN THE DARKNESS'},
 {time:'00:45',title:'A Message for Mary',ref:'Luke 1:26–38',en:'The angel Gabriel was sent to Mary. He told her that she would bear a son, and she would call his name Jesus. Mary answered in faith: let it be to me according to your word.',mr:'गब्रीएल देवदूत मरियेकडे पाठविण्यात आला. तिला पुत्र होईल आणि ती त्याचे नाव येशू ठेवील, असे त्याने सांगितले. मरियेने विश्वासाने उत्तर दिले: तुझ्या वचनाप्रमाणे मला होवो.',visual:'angel',tag:'THE ANNUNCIATION'},
 {time:'01:30',title:'Joseph’s Dream',ref:'Matthew 1:18–25',en:'Joseph planned to act quietly. But in a dream, an angel told him not to be afraid to take Mary as his wife, for the child was from the Holy Spirit. He would be called Jesus, for he would save his people from their sins.',mr:'योसेफाने गुप्तपणे तिला सोडण्याचा विचार केला. पण स्वप्नात देवदूताने त्याला भिऊ नकोस, मरियेला पत्नी म्हणून स्वीकार, असे सांगितले. तिच्या पोटी पवित्र आत्म्यापासून झालेला पुत्र होईल; त्याचे नाव येशू ठेव.',visual:'dream',tag:'FEAR NOT'},
 {time:'02:15',title:'The Journey & the Manger',ref:'Luke 2:1–7',en:'Joseph and Mary travelled to Bethlehem. While they were there, the time came for her child to be born. She gave birth to her firstborn son, wrapped him in cloths and laid him in a manger, because there was no guest room available for them.',mr:'योसेफ आणि मरिया बेथलेहेमास गेले. तेथे असताना तिचे प्रसूतीचे दिवस पूर्ण झाले. तिने आपल्या प्रथमपुत्राला जन्म दिला, त्याला वस्त्रात गुंडाळले आणि गव्हाणीत ठेवले, कारण त्यांच्यासाठी उतारशाळेत जागा नव्हती.',visual:'manger',tag:'A CHILD IS BORN'},
 {time:'03:15',title:'Good News for the Shepherds',ref:'Luke 2:8–20',en:'Nearby, shepherds were keeping watch over their flocks. An angel announced good news of great joy: a Saviour had been born. They went and found Mary, Joseph and the baby lying in the manger, and returned glorifying God.',mr:'त्या भागात मेंढपाळ रानात राहून रात्री आपल्या कळपाची राखण करीत होते. देवदूताने मोठ्या आनंदाची सुवार्ता सांगितली: तारणारा जन्मला आहे. त्यांनी जाऊन मरिया, योसेफ आणि गव्हाणीत ठेवलेले बाळ पाहिले आणि देवाची स्तुती करीत परतले.',visual:'shepherd',tag:'GOOD NEWS OF GREAT JOY'},
 {time:'04:15',title:'The Visitors from the East',ref:'Matthew 2:1–12',en:'Later, wise men from the East came to Jerusalem seeking the child. The star led them to the house. They saw the child with Mary, bowed down and worshipped him, and offered gifts of gold, frankincense and myrrh.',mr:'नंतर पूर्वेकडून ज्ञानी लोक यरुशलेमास आले. ताऱ्याने त्यांना घरापर्यंत मार्ग दाखविला. त्यांनी बालकाला मरियेबरोबर पाहिले, नमन करून त्याची उपासना केली आणि सोने, ऊद व गंधरस या भेटी अर्पण केल्या.',visual:'magi',tag:'THE STAR LED THEM'},
 {time:'05:15',title:'The Light of the World',ref:'Isaiah 9:6 · John 8:12',en:'A child has been born to us. A Son has been given to us. Jesus said, “I am the light of the world.” May his light shine in every heart, every home and our church. The Light has come.',mr:'आपल्यासाठी एक बालक जन्मला आहे; आपल्याला एक पुत्र दिला आहे. येशू म्हणाला, “मी जगाचा प्रकाश आहे.” त्याचा प्रकाश प्रत्येक हृदयात, प्रत्येक घरात आणि आपल्या मंडळीत प्रकाशू दे. प्रकाश आला आहे.',visual:'finale',tag:'THE LIGHT HAS COME'}
];
let current=0, mode='story', stream=null, speaking=false, cameraPlaceholder=null;
const app=document.querySelector('#app');
app.innerHTML=`
<header class="topbar"><a class="brand" href="#"><span class="brand-mark">✦</span><span>AMBROLI <i>MARATHI CHURCH</i></span></a><span class="edition">CHRISTMAS EXPERIENCE · MUMBAI</span></header>
<main>
<section class="hero" id="home"><div class="hero-art"><div class="halo"></div><div class="starfield">✦</div><div class="horizon"></div><div class="silhouette"><span class="manger-glow"></span></div><div class="hero-caption">BETHLEHEM · A NIGHT OF HOPE</div></div>
<div class="hero-copy"><p class="eyebrow">A NATIVITY JOURNEY</p><h1>The Light<br><em>Has Come.</em></h1><p class="intro">Step into the story that changed the world. A Christmas experience of promise, wonder and the birth of Jesus Christ.</p><div class="hero-actions"><button class="primary" id="begin">Begin the journey <span>→</span></button><button class="quiet" id="cameraShortcut">✧ Open camera experience</button></div><p class="small-note">7 CHAPTERS · APPROX. 5–6 MINUTES · ENGLISH + मराठी</p></div></section>
<section class="experience" id="experience"><div class="section-head"><div><p class="eyebrow">THE STORY UNFOLDS</p><h2>Journey to Bethlehem</h2></div><div class="mode-switch"><button class="mode active" data-mode="story">Story mode</button><button class="mode" data-mode="camera">Camera mode</button></div></div>
<div class="player"><div class="visual-panel" id="visual"><div class="visual-sky"></div><div class="visual-star">✦</div><div class="visual-ground"></div><div class="visual-scene-label">SCENE 01</div><div class="visual-title" id="visualTitle">The Promise</div><div class="visual-ref" id="visualRef">ISAIAH 9:6</div></div>
<div class="story-panel"><div class="story-meta"><span id="chapter">CHAPTER 01 / 07</span><span id="time">00:00</span></div><div class="progress"><span id="progress"></span></div><p class="eyebrow" id="tag">A LIGHT IN THE DARKNESS</p><h3 id="sceneTitle">The Promise</h3><p class="scripture" id="reference">Isaiah 9:6</p><p class="narration" id="narration"></p><p class="marathi" id="marathi" lang="mr"></p><div class="player-controls"><button class="circle" id="prev" aria-label="Previous scene">←</button><button class="primary play" id="next">Next chapter <span>→</span></button><button class="circle" id="speak" aria-label="Read narration aloud">◖</button></div><div class="sub-controls"><label class="toggle"><input type="checkbox" id="showMarathi" checked> मराठी subtitles</label><label class="toggle"><input type="checkbox" id="autoSpeak"> Read aloud</label></div></div></div>
<div class="chapter-list" id="chapters"></div>
</section>
<section class="camera-section" id="cameraSection"><div class="camera-copy"><p class="eyebrow">BRING THE STORY TO LIFE</p><h2>See it through<br><em>your camera.</em></h2><p>Point your phone at the church Nativity display. This preview prepares your device for the AR experience.</p><ul><li>Use Safari on iPhone or Chrome on Android</li><li>Allow camera access when prompted</li><li>Use a well-lit, steady view of the Nativity display</li></ul><button class="primary" id="startCamera">Enable camera <span>→</span></button><p class="camera-status" id="cameraStatus">Camera is off. Your camera is only accessed after you tap Enable camera.</p></div><div class="camera-frame" id="cameraFrame"><video id="camera" autoplay muted playsinline></video><div class="camera-overlay"><span class="corner tl"></span><span class="corner tr"></span><span class="corner bl"></span><span class="corner br"></span><div class="scan-mark">✦</div><p>ALIGN THE NATIVITY DISPLAY WITHIN THE FRAME</p></div><button class="camera-close" id="stopCamera" hidden>Stop camera</button><div class="character-journey" id="characterJourney" hidden>
<div class="journey-welcome" id="journeyWelcome"><p class="journey-kicker">A MOMENT IN BETHLEHEM</p><h3>Peace be with you.</h3><p>The Nativity story is waiting to be discovered.</p></div>
<div class="journey-picker" id="journeyPicker" hidden><p class="journey-kicker">CHOOSE YOUR STORY</p><h3>Who would you like to meet?</h3><div class="character-options">
<button class="character-choice" data-character="mary"><img src="/nativity-play/characters/mary_baby_manger.webp" alt=""><span>Mary</span></button>
<button class="character-choice" data-character="joseph"><img src="/nativity-play/characters/joseph.webp" alt=""><span>Joseph</span></button>
<button class="character-choice" data-character="shepherd"><img src="/nativity-play/characters/shepherd.webp" alt=""><span>Shepherd</span></button>
<button class="character-choice" data-character="magi"><img src="/nativity-play/characters/magi.webp" alt=""><span>Three Wise Men</span></button>
</div></div>
<div class="character-story" id="characterStory" hidden><button class="journey-back" id="journeyBack">← All characters</button><p class="journey-kicker" id="characterRole"></p><h3 id="characterTitle"></h3><p class="character-scripture" id="characterScripture"></p><video id="characterMotion" class="character-motion" playsinline muted autoplay controls hidden></video><p id="characterEnglish"></p><p class="character-marathi" id="characterMarathi" lang="mr"></p><div class="character-actions"><button class="primary" id="characterListen">Hear this story</button><button class="quiet" id="characterReplay">Choose another</button></div></div>
</div></div><p class="ar-disclaimer">AR image tracking uses the Nativity photo as its target. Keep the printed display well lit and visible to the camera.</p></section>
<section class="closing"><p class="eyebrow">LUKE 2:11</p><h2>“Today in the town of David<br><em>a Saviour has been born to you.”</em></h2><p>May the joy and peace of Christ be with every family of Ambroli Marathi Church.</p><span class="closing-star">✦</span></section>
</main><footer><span>AMBROLI MARATHI CHURCH · CNI · MUMBAI</span><span>THE LIGHT HAS COME</span></footer>`;
const $=s=>document.querySelector(s);
function render(i){current=Math.max(0,Math.min(scenes.length-1,i));const s=scenes[current];$('#chapter').textContent=`CHAPTER ${String(current+1).padStart(2,'0')} / 07`;$('#time').textContent=s.time;$('#tag').textContent=s.tag;$('#sceneTitle').textContent=s.title;$('#reference').textContent=s.ref;$('#narration').textContent=s.en;$('#marathi').textContent=s.mr;$('#marathi').hidden=!$('#showMarathi').checked;$('#progress').style.width=((current+1)/scenes.length*100)+'%';$('#visualTitle').textContent=s.title;$('#visualRef').textContent=s.ref.toUpperCase();$('#visual').dataset.scene=s.visual;$('#visual .visual-scene-label').textContent='SCENE '+String(current+1).padStart(2,'0');$('#next').innerHTML=current===scenes.length-1?'Replay journey <span>↻</span>':'Next chapter <span>→</span>';document.querySelectorAll('.chapter').forEach((el,j)=>el.classList.toggle('selected',j===current));if($('#autoSpeak').checked) speak();}
$('#chapters').innerHTML=scenes.map((s,i)=>`<button class="chapter" data-index="${i}"><span class="chapter-no">0${i+1}</span><span><b>${s.title}</b><small>${s.ref}</small></span><span class="chapter-time">${s.time}</span></button>`).join('');
$('#chapters').addEventListener('click',e=>{const b=e.target.closest('[data-index]');if(b)render(Number(b.dataset.index));});
$('#next').onclick=()=>render(current===scenes.length-1?0:current+1);$('#prev').onclick=()=>render(current===0?0:current-1);
$('#showMarathi').onchange=()=>$('#marathi').hidden=!$('#showMarathi').checked;
function speak(){if(!('speechSynthesis'in window)){alert('Speech playback is not supported in this browser.');return;}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(scenes[current].en);u.lang='en-IN';u.rate=.88;speechSynthesis.speak(u);speaking=true;}
$('#speak').onclick=speak;$('#begin').onclick=()=>$('#experience').scrollIntoView({behavior:'smooth'});$('#cameraShortcut').onclick=()=>$('#cameraSection').scrollIntoView({behavior:'smooth'});
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;document.querySelectorAll('[data-mode]').forEach(x=>x.classList.toggle('active',x===b));(mode==='camera'?$('#cameraSection'):$('#experience')).scrollIntoView({behavior:'smooth'});});
async function startCamera(){
 const status=$('#cameraStatus'),frame=$('#cameraFrame');
 if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia){status.textContent='Camera access requires HTTPS and a supported browser.';return;}
 const ua=navigator.userAgent;
 const isIOS=/iPad|iPhone|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 const isChromeIOS=/CriOS/i.test(ua);
 const useIOSChromeViewport=isIOS&&isChromeIOS;
 // iOS Chrome jumps the document to scrollY=0 when its body is made fixed or
 // when the camera node is reparented during a tap. Keep the node in its
 // original section and leave html/body scrolling styles untouched on this path.
 if(!useIOSChromeViewport){
   cameraPlaceholder=document.createComment('camera-frame-placeholder');
   frame.parentNode.insertBefore(cameraPlaceholder,frame);
   document.body.appendChild(frame);
   document.documentElement.classList.add('camera-active');
   document.body.classList.add('camera-active');
 }
 document.documentElement.classList.toggle('ios-chrome-camera',useIOSChromeViewport);
 frame.classList.add('camera-immersive');
 // Inline viewport sizing is a fallback for iOS in-app browsers that ignore Fullscreen API requests.
 Object.assign(frame.style,{position:'fixed',inset:'0',width:'100vw',height:'100vh',height:'100dvh',minWidth:'100vw',minHeight:'100vh',maxWidth:'none',maxHeight:'none',margin:'0',padding:'0',border:'0',zIndex:'2147483647',overflow:'hidden',background:'#000'});
 // Avoid fullscreen/orientation APIs on iOS browsers. Chrome on iOS uses a
 // changing visual viewport as browser controls expand/collapse; size the camera
 // against that viewport instead of the layout viewport to prevent the jump.
 let viewportHandler=null;
 if(isIOS&&window.visualViewport){
   viewportHandler=()=>{
     const vv=window.visualViewport;
     frame.style.setProperty('--ios-camera-top',Math.round(vv.offsetTop)+'px');
     frame.style.setProperty('--ios-camera-left',Math.round(vv.offsetLeft)+'px');
     frame.style.setProperty('--ios-camera-width',Math.round(vv.width)+'px');
     frame.style.setProperty('--ios-camera-height',Math.round(vv.height)+'px');
     frame.querySelectorAll('video:not(#camera),canvas').forEach(el=>{
       el.style.width='100%';el.style.height='100%';
     });
   };
   viewportHandler();
   window.visualViewport.addEventListener('resize',viewportHandler);
   window.visualViewport.addEventListener('scroll',viewportHandler);
   frame.__nativityViewportHandler=viewportHandler;
 }
 if(isIOS&&!isChromeIOS&&frame.requestFullscreen){
   try{await frame.requestFullscreen({navigationUI:'hide'});}catch(error){console.info('Using iOS immersive viewport fallback.',error);}
 }
 if(!isIOS&&screen.orientation?.lock){
   try{await screen.orientation.lock('landscape');}catch(error){status.textContent='Rotate your phone to landscape for the best full-screen Nativity experience.';}
 }
 try{await startNativityAR(frame,status);$('#stopCamera').hidden=false;}
 catch(e){
  console.error('Image tracking could not start:',e);
  try{
   stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720}}});
   const preview=$('#camera');preview.srcObject=stream;preview.hidden=false;preview.style.cssText='display:block!important;position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:1';
   await preview.play();
   status.textContent='Camera preview is live, but AR tracking could not start: '+(e.message||'check camera permission and reload the page.');
   $('#stopCamera').hidden=false;
   frame.classList.add('camera-preview-only');
  }catch(cameraError){
   console.error('Camera permission or device error:',cameraError);
   frame.classList.remove('camera-immersive');frame.removeAttribute('style');
   document.body.classList.remove('camera-active');document.documentElement.classList.remove('camera-active','ios-chrome-camera');
   if(document.fullscreenElement)await document.exitFullscreen().catch(()=>{});
   status.textContent=cameraError.name==='NotAllowedError'?'Camera permission is blocked. In Chrome, open Site settings → Camera → Allow, then reload.':cameraError.name==='NotFoundError'?'No camera was found on this device.':'Camera could not start: '+(cameraError.message||cameraError.name)+'. Check site permissions and close other apps using the camera.';
  }
 }
}

const characterStories={
mary:{name:'Mary',role:'THE MOTHER OF JESUS',ref:'Luke 1:26–38 · Luke 2:1–7',en:'The angel Gabriel brought Mary a message from God. She trusted God and accepted his word. In Bethlehem, she gave birth to Jesus, wrapped him in cloths and laid him in a manger.',mr:'गब्रीएल देवदूताने मरियेला देवाचा संदेश दिला. तिने देवावर विश्वास ठेवून त्याचे वचन स्वीकारले. बेथलेहेमात तिने येशूला जन्म दिला, त्याला वस्त्रात गुंडाळले आणि गव्हाणीत ठेवले.'},
joseph:{name:'Joseph',role:'THE GUARDIAN OF JESUS',ref:'Matthew 1:18–25 · Luke 2:1–7',en:'Joseph was told in a dream not to be afraid to take Mary as his wife. He obeyed, cared for Mary and travelled with her to Bethlehem, where Jesus was born.',mr:'स्वप्नात योसेफाला मरियेला पत्नी म्हणून स्वीकारण्यास भिऊ नको, असे सांगण्यात आले. त्याने आज्ञा पाळली, मरियेची काळजी घेतली आणि तिच्याबरोबर बेथलेहेमास गेला.'},
shepherd:{name:'The Shepherd',role:'A WITNESS TO THE GOOD NEWS',ref:'Luke 2:8–20',en:'The shepherds were watching their flocks when an angel announced good news of great joy: a Saviour had been born. They went to Bethlehem and found the baby lying in a manger.',mr:'मेंढपाळ आपल्या कळपाची राखण करीत असताना देवदूताने मोठ्या आनंदाची सुवार्ता सांगितली: तारणारा जन्मला आहे. ते बेथलेहेमास गेले आणि गव्हाणीत ठेवलेले बाळ त्यांना आढळले.'},
magi:{name:'The Three Wise Men',role:'VISITORS FROM THE EAST',ref:'Matthew 2:1–12',en:'The wise men followed the star until it led them to the child. They entered the house, saw Jesus with Mary, bowed down and worshipped him, and presented gifts of gold, frankincense and myrrh.',mr:'ज्ञानी लोक ताऱ्याच्या मार्गदर्शनाने बालकापर्यंत पोहोचले. त्यांनी घरात जाऊन मरियेबरोबर येशूला पाहिले, नमन करून त्याची उपासना केली आणि सोने, ऊद व गंधरस या भेटी अर्पण केल्या.'}
};
const journey=$('#characterJourney'),picker=$('#journeyPicker'),welcome=$('#journeyWelcome'),story=$('#characterStory');
let greetingTimer=null,selectedCharacter=null;
function showCharacterPicker(){if(!journey)return;journey.hidden=false;welcome.hidden=false;picker.hidden=true;story.hidden=true;clearTimeout(greetingTimer);greetingTimer=setTimeout(()=>{welcome.hidden=true;picker.hidden=false;},2800);}
function openCharacter(key){const c=characterStories[key];if(!c)return;selectedCharacter=key;welcome.hidden=true;picker.hidden=true;story.hidden=false;$('#characterRole').textContent=c.role;$('#characterTitle').textContent=c.name;$('#characterScripture').textContent=c.ref;$('#characterEnglish').textContent=c.en;$('#characterMarathi').textContent=c.mr;const motion=$('#characterMotion');motion.pause();motion.removeAttribute('src');motion.hidden=true;}
document.querySelectorAll('.character-choice').forEach(b=>b.addEventListener('click',()=>openCharacter(b.dataset.character)));
$('#journeyBack')?.addEventListener('click',()=>{const v=$('#characterMotion');v.pause();story.hidden=true;picker.hidden=false;});
$('#characterReplay')?.addEventListener('click',()=>{const v=$('#characterMotion');v.pause();story.hidden=true;picker.hidden=false;});
const characterVideoLinks={
mary:'https://www.youtube.com/watch?v=SkkccknHURs',
joseph:'https://www.youtube.com/watch?v=UodtcRLjCzg',
shepherd:'https://www.youtube.com/watch?v=3Yugdax_Or4',
magi:'https://www.youtube.com/watch?v=rxVv-NMLwwQ'
};
$('#characterListen')?.addEventListener('click',()=>{
 const videoUrl=characterVideoLinks[selectedCharacter];
 if(!characterStories[selectedCharacter]||!videoUrl)return;
 // Open YouTube from the user's direct tap in a fresh browsing context.
 // This avoids navigating the AR camera page away while it owns the camera,
 // and lets iOS/Android resolve YouTube's HTTPS universal/app link.
 const link=document.createElement('a');
 link.href=videoUrl;
 link.target='_blank';
 link.rel='noopener noreferrer';
 link.referrerPolicy='no-referrer';
 link.style.display='none';
 document.body.appendChild(link);
 link.click();
 link.remove();
 $('#cameraStatus').textContent='Opening the selected story on YouTube…';
});
document.addEventListener('nativity:targetfound',showCharacterPicker);
document.addEventListener('nativity:targetlost',()=>{clearTimeout(greetingTimer);if(journey)journey.hidden=true;const v=$('#characterMotion');if(v)v.pause();if('speechSynthesis'in window)speechSynthesis.cancel();});

async function stopCamera(){if(stream){stream.getTracks().forEach(t=>t.stop());stream=null;}await stopNativityAR();const frame=$('#cameraFrame');if(frame.__nativityViewportHandler&&window.visualViewport){window.visualViewport.removeEventListener('resize',frame.__nativityViewportHandler);window.visualViewport.removeEventListener('scroll',frame.__nativityViewportHandler);delete frame.__nativityViewportHandler;}$('#camera').pause();$('#camera').srcObject=null;$('#camera').hidden=false;$('#camera').removeAttribute('style');frame.classList.remove('camera-preview-only','camera-immersive');frame.removeAttribute('style');$('#cameraStatus').textContent='Camera is off.';$('#stopCamera').hidden=true;document.body.classList.remove('camera-active');document.documentElement.classList.remove('camera-active','ios-chrome-camera');if(document.fullscreenElement)await document.exitFullscreen().catch(()=>{});if(screen.orientation?.unlock)screen.orientation.unlock();if(cameraPlaceholder?.parentNode){cameraPlaceholder.parentNode.insertBefore(frame,cameraPlaceholder);cameraPlaceholder.remove();cameraPlaceholder=null;}}
$('#startCamera').onclick=startCamera;$('#stopCamera').onclick=stopCamera;window.addEventListener('pagehide',stopCamera);
render(0);
