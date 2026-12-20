import { startNativityAR, stopNativityAR } from './ar-experience.js';
import './style.css';

const scenes = [
 {time:'00:00',title:'The Promise',ref:'Isaiah 9:6',en:'For generations, the people waited in hope. Into the quiet of the world, God was preparing to send the Light.',mr:'पिढ्यान्‌पिढ्या लोक आशेने वाट पाहत होते. जगाच्या शांततेत देव प्रकाश पाठविण्याची तयारी करीत होता.',hi:"पीढ़ियों से लोग आशा के साथ प्रतीक्षा कर रहे थे। संसार की शांति के बीच, परमेश्वर प्रकाश भेजने की तैयारी कर रहा था।",visual:'star',tag:'A LIGHT IN THE DARKNESS'},
 {time:'00:45',title:'A Message for Mary',ref:'Luke 1:26–38',en:'The angel Gabriel was sent to Mary. He told her that she would bear a son, and she would call his name Jesus. Mary answered in faith: let it be to me according to your word.',mr:'गब्रीएल देवदूत मरियेकडे पाठविण्यात आला. तिला पुत्र होईल आणि ती त्याचे नाव येशू ठेवील, असे त्याने सांगितले. मरियेने विश्वासाने उत्तर दिले: तुझ्या वचनाप्रमाणे मला होवो.',hi:"स्वर्गदूत गब्रिएल को मरियम के पास भेजा गया। उसने बताया कि उसके एक पुत्र होगा और वह उसका नाम यीशु रखेगी। मरियम ने विश्वास से उत्तर दिया: तेरे वचन के अनुसार मेरे साथ हो।",visual:'angel',tag:'THE ANNUNCIATION'},
 {time:'01:30',title:'Joseph’s Dream',ref:'Matthew 1:18–25',en:'Joseph planned to act quietly. But in a dream, an angel told him not to be afraid to take Mary as his wife, for the child was from the Holy Spirit. He would be called Jesus, for he would save his people from their sins.',mr:'योसेफाने गुप्तपणे तिला सोडण्याचा विचार केला. पण स्वप्नात देवदूताने त्याला भिऊ नकोस, मरियेला पत्नी म्हणून स्वीकार, असे सांगितले. तिच्या पोटी पवित्र आत्म्यापासून झालेला पुत्र होईल; त्याचे नाव येशू ठेव.',hi:"यूसुफ ने चुपचाप उसे छोड़ने का विचार किया। लेकिन स्वप्न में एक स्वर्गदूत ने उससे कहा कि मरियम को अपनी पत्नी के रूप में स्वीकार करने से मत डर, क्योंकि उसके गर्भ में जो है वह पवित्र आत्मा से है। उसका नाम यीशु रखना, क्योंकि वह अपने लोगों को उनके पापों से बचाएगा।",visual:'dream',tag:'FEAR NOT'},
 {time:'02:15',title:'The Journey & the Manger',ref:'Luke 2:1–7',en:'Joseph and Mary travelled to Bethlehem. While they were there, the time came for her child to be born. She gave birth to her firstborn son, wrapped him in cloths and laid him in a manger, because there was no guest room available for them.',mr:'योसेफ आणि मरिया बेथलेहेमास गेले. तेथे असताना तिचे प्रसूतीचे दिवस पूर्ण झाले. तिने आपल्या प्रथमपुत्राला जन्म दिला, त्याला वस्त्रात गुंडाळले आणि गव्हाणीत ठेवले, कारण त्यांच्यासाठी उतारशाळेत जागा नव्हती.',hi:"यूसुफ और मरियम बैतलहम गए। वहाँ रहते हुए उसके प्रसव का समय आ पहुँचा। उसने अपने पहलौठे पुत्र को जन्म दिया, उसे कपड़ों में लपेटा और चरनी में लिटाया, क्योंकि उनके लिए सराय में जगह नहीं थी।",visual:'manger',tag:'A CHILD IS BORN'},
 {time:'03:15',title:'Good News for the Shepherds',ref:'Luke 2:8–20',en:'Nearby, shepherds were keeping watch over their flocks. An angel announced good news of great joy: a Saviour had been born. They went and found Mary, Joseph and the baby lying in the manger, and returned glorifying God.',mr:'त्या भागात मेंढपाळ रानात राहून रात्री आपल्या कळपाची राखण करीत होते. देवदूताने मोठ्या आनंदाची सुवार्ता सांगितली: तारणारा जन्मला आहे. त्यांनी जाऊन मरिया, योसेफ आणि गव्हाणीत ठेवलेले बाळ पाहिले आणि देवाची स्तुती करीत परतले.',hi:"पास ही चरवाहे रात में अपने झुंडों की रखवाली कर रहे थे। एक स्वर्गदूत ने बड़े आनंद का शुभ समाचार सुनाया: उद्धारकर्ता का जन्म हुआ है। वे गए और उन्होंने मरियम, यूसुफ और चरनी में लेटे हुए बालक को पाया। फिर वे परमेश्वर की स्तुति करते हुए लौटे।",visual:'shepherd',tag:'GOOD NEWS OF GREAT JOY'},
 {time:'04:15',title:'The Visitors from the East',ref:'Matthew 2:1–12',en:'Later, wise men from the East came to Jerusalem seeking the child. The star led them to the house. They saw the child with Mary, bowed down and worshipped him, and offered gifts of gold, frankincense and myrrh.',mr:'नंतर पूर्वेकडून ज्ञानी लोक यरुशलेमास आले. ताऱ्याने त्यांना घरापर्यंत मार्ग दाखविला. त्यांनी बालकाला मरियेबरोबर पाहिले, नमन करून त्याची उपासना केली आणि सोने, ऊद व गंधरस या भेटी अर्पण केल्या.',hi:"बाद में पूर्व से ज्योतिषी उस बालक को खोजते हुए यरूशलेम आए। तारे ने उन्हें उस घर तक पहुँचाया। उन्होंने बालक को मरियम के साथ देखा, झुककर उसकी आराधना की और सोना, लोबान तथा गंधरस भेंट किए।",visual:'magi',tag:'THE STAR LED THEM'},
 {time:'05:15',title:'The Light of the World',ref:'Isaiah 9:6 · John 8:12',en:'A child has been born to us. A Son has been given to us. Jesus said, “I am the light of the world.” May his light shine in every heart, every home and our church. The Light has come.',mr:'आपल्यासाठी एक बालक जन्मला आहे; आपल्याला एक पुत्र दिला आहे. येशू म्हणाला, “मी जगाचा प्रकाश आहे.” त्याचा प्रकाश प्रत्येक हृदयात, प्रत्येक घरात आणि आपल्या मंडळीत प्रकाशू दे. प्रकाश आला आहे.',hi:"हमारे लिए एक बालक उत्पन्न हुआ है, हमें एक पुत्र दिया गया है। यीशु ने कहा, “मैं जगत की ज्योति हूँ।” उसका प्रकाश हर हृदय, हर घर और हमारी कलीसिया में चमके। ज्योति आ गई है।",visual:'finale',tag:'THE LIGHT HAS COME'}
];
let current=0, mode='story', stream=null, speaking=false, cameraPlaceholder=null, currentLanguage='en';
const app=document.querySelector('#app');
app.innerHTML=`
<div class="language-gate" id="languageGate"><div class="language-gate-card"><p class="eyebrow">AMBROLI MARATHI CHURCH</p><h1>Choose your language</h1><p>Select a language to begin the Nativity experience.</p><div class="language-gate-options"><button data-start-language="en">English</button><button data-start-language="mr">मराठी</button><button data-start-language="hi">हिन्दी</button></div></div></div>
<header class="topbar"><a class="brand" href="#"><span class="brand-mark">✦</span><span>AMBROLI <i>MARATHI CHURCH</i></span></a><label class="language-picker" for="siteLanguage"><span>LANGUAGE</span><select id="siteLanguage" aria-label="Choose language"><option value="en">English</option><option value="mr">मराठी</option><option value="hi">हिन्दी</option></select></label><span class="edition">CHRISTMAS EXPERIENCE · MUMBAI</span></header>
<main>
<section class="hero" id="home"><div class="hero-art"><div class="halo"></div><div class="starfield">✦</div><div class="horizon"></div><div class="silhouette"><span class="manger-glow"></span></div><div class="hero-caption">BETHLEHEM · A NIGHT OF HOPE</div></div>
<div class="hero-copy"><p class="eyebrow">A NATIVITY JOURNEY</p><h1>The Light<br><em>Has Come.</em></h1><p class="intro">Step into the story that changed the world. A Christmas experience of promise, wonder and the birth of Jesus Christ.</p><div class="hero-actions"><button class="primary" id="begin">Begin the journey <span>→</span></button><button class="quiet" id="cameraShortcut">✧ Open camera experience</button></div><p class="small-note">7 CHAPTERS · APPROX. 5–6 MINUTES · ENGLISH + मराठी</p></div></section>
<section class="experience" id="experience"><div class="section-head"><div><p class="eyebrow">THE STORY UNFOLDS</p><h2>Journey to Bethlehem</h2></div><div class="mode-switch"><button class="mode active" data-mode="story">Story mode</button><button class="mode" data-mode="camera">Camera mode</button></div></div>
<div class="player"><div class="visual-panel" id="visual"><div class="visual-sky"></div><div class="visual-star">✦</div><div class="visual-ground"></div><div class="visual-scene-label">SCENE 01</div><div class="visual-title" id="visualTitle">The Promise</div><div class="visual-ref" id="visualRef">ISAIAH 9:6</div></div>
<div class="story-panel"><div class="story-meta"><span id="chapter">CHAPTER 01 / 07</span><span id="time">00:00</span></div><div class="progress"><span id="progress"></span></div><p class="eyebrow" id="tag">A LIGHT IN THE DARKNESS</p><h3 id="sceneTitle">The Promise</h3><p class="scripture" id="reference">Isaiah 9:6</p><p class="narration" id="narration"></p><p class="marathi" id="marathi" lang="mr"></p><div class="player-controls"><button class="circle" id="prev" aria-label="Previous scene">←</button><button class="primary play" id="next">Next chapter <span>→</span></button><button class="circle" id="speak" aria-label="Read narration aloud">◖</button></div><div class="sub-controls"><label class="toggle"><input type="checkbox" id="showMarathi" checked> मराठी subtitles</label><label class="toggle"><input type="checkbox" id="autoSpeak"> Read aloud</label></div></div></div>
<div class="chapter-list" id="chapters"></div>
</section>
<section class="camera-section" id="cameraSection"><div class="camera-copy"><p class="eyebrow">BRING THE STORY TO LIFE</p><h2>See it through<br><em>your camera.</em></h2><p>Point your phone at the fixed Mary and Joseph Nativity display. The camera will bring the two figures to life while the physical manger and stable remain in view.</p><ul><li>Use Safari on iPhone or Chrome on Android</li><li>Allow camera access when prompted</li><li>Use a well-lit, steady view of the Nativity display</li></ul><button class="primary" id="startCamera">Enable camera <span>→</span></button><p class="camera-status" id="cameraStatus">Camera is off. Your camera is only accessed after you tap Enable camera.</p></div><div class="camera-frame" id="cameraFrame"><video id="camera" autoplay muted playsinline></video><div class="camera-overlay"><span class="corner tl"></span><span class="corner tr"></span><span class="corner bl"></span><span class="corner br"></span><div class="scan-mark">✦</div><p>ALIGN THE NATIVITY DISPLAY WITHIN THE FRAME</p></div><button class="camera-close" id="stopCamera" hidden>Stop camera</button><div class="character-journey" id="characterJourney" hidden>
<div class="journey-welcome" id="journeyWelcome"><p class="journey-kicker">A MOMENT IN BETHLEHEM</p><h3>Peace be with you.</h3><p>The Nativity story is waiting to be discovered.</p></div>
<div class="journey-picker" id="journeyPicker" hidden><p class="journey-kicker">CHOOSE YOUR STORY</p><h3>Who would you like to meet?</h3><div class="character-options">
<button class="character-choice" data-character="mary"><img src="/nativity-play/characters/mary_baby_manger.webp" alt="Mary"><span>Mary</span></button>
<button class="character-choice" data-character="joseph"><img src="/nativity-play/characters/joseph.webp" alt="Joseph"><span class="character-label">Joseph</span></button>
<button class="character-choice" data-character="shepherd"><img src="/nativity-play/characters/shepherd.webp" alt="Shepherd with sheep"><span class="character-label">Shepherds</span></button>
<button class="character-choice" data-character="magi"><img src="/nativity-play/characters/magi.webp" alt="Three Wise Men"><span class="character-label">Three Wise Men</span></button>
</div></div>
<div class="character-story" id="characterStory" hidden><button class="journey-back" id="journeyBack">← All characters</button><p class="journey-kicker" id="characterRole"></p><h3 id="characterTitle"></h3><p class="character-scripture" id="characterScripture"></p><iframe id="characterMotion" class="character-motion" title="Nativity character story video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" hidden></iframe><p id="characterEnglish"></p><p class="character-marathi" id="characterMarathi" lang="mr"></p><div class="character-actions"><button class="primary" id="characterListen">Hear this story</button><button class="quiet" id="characterReplay">Choose another</button></div></div>
</div></div><p class="ar-disclaimer">The fixed Mary and Joseph display is the AR target. Keep the complete stable well lit and steady in the camera view.</p></section>
<section class="closing"><p class="eyebrow">LUKE 2:11</p><h2>“Today in the town of David<br><em>a Saviour has been born to you.”</em></h2><p>May the joy and peace of Christ be with every family of Ambroli Marathi Church.</p><span class="closing-star">✦</span></section>
</main><footer><span>AMBROLI MARATHI CHURCH · CNI · MUMBAI</span><span>THE LIGHT HAS COME</span></footer>`;
const $=s=>document.querySelector(s);
const uiText={
en:{choose:'Choose your language',select:'Select a language to begin the Nativity experience.',edition:'CHRISTMAS EXPERIENCE · MUMBAI',heroEyebrow:'A NATIVITY JOURNEY',heroTitle:'The Light<br><em>Has Come.</em>',intro:'Step into the story that changed the world. A Christmas experience of promise, wonder and the birth of Jesus Christ.',begin:'Begin the journey <span>→</span>',cameraShortcut:'✧ Open camera experience',small:'7 CHAPTERS · APPROX. 5–6 MINUTES · ENGLISH + मराठी',storyEyebrow:'THE STORY UNFOLDS',journey:'Journey to Bethlehem',storyMode:'Story mode',cameraMode:'Camera mode',chapter:'CHAPTER',next:'Next chapter <span>→</span>',replay:'Replay journey <span>↻</span>',speak:'Read narration aloud',cameraEyebrow:'BRING THE STORY TO LIFE',cameraTitle:'See it through<br><em>your camera.</em>',cameraIntro:'Point your phone at the church Nativity display. This preview prepares your device for the AR experience.',cameraTips:['Use Safari on iPhone or Chrome on Android','Allow camera access when prompted','Use a well-lit, steady view of the Nativity display'],enable:'Enable camera <span>→</span>',cameraOff:'Camera is off. Your camera is only accessed after you tap Enable camera.',align:'ALIGN THE NATIVITY DISPLAY WITHIN THE FRAME',disclaimer:'AR image tracking uses the Nativity photo as its target. Keep the printed display well lit and visible to the camera.',closing:'May the joy and peace of Christ be with every family of Ambroli Marathi Church.',footer:'THE LIGHT HAS COME',characters:'CHOOSE YOUR STORY',who:'Who would you like to meet?',listen:'Hear this story',watch:'Watch this story',all:'← All characters',chooseAnother:'Choose another',mary:'Mary',baby:'Baby Jesus',joseph:'Joseph',shepherd:'Shepherd',magi:'Three Wise Men',shepherds:'Shepherds',wiseMen:'Three Wise Men'},
mr:{choose:'आपली भाषा निवडा',select:'नाताळाच्या अनुभवाची सुरुवात करण्यासाठी भाषा निवडा.',edition:'नाताळाचा अनुभव · मुंबई',heroEyebrow:'येशूच्या जन्माची कथा',heroTitle:'प्रकाश<br><em>आला आहे.</em>',intro:'जग बदलून टाकणाऱ्या कथेत सहभागी व्हा. अभिवचन, आश्चर्य आणि प्रभू येशू ख्रिस्ताच्या जन्माचा नाताळ अनुभव.',begin:'प्रवास सुरू करा <span>→</span>',cameraShortcut:'✧ कॅमेरा अनुभव उघडा',small:'७ प्रकरणे · अंदाजे ५–६ मिनिटे · मराठी',storyEyebrow:'कथा उलगडत जाते',journey:'बेथलेहेमचा प्रवास',storyMode:'कथा',cameraMode:'कॅमेरा',chapter:'प्रकरण',next:'पुढील प्रकरण <span>→</span>',replay:'पुन्हा पाहा <span>↻</span>',speak:'कथा ऐका',cameraEyebrow:'कथा जिवंत अनुभवा',cameraTitle:'आपल्या<br><em>कॅमेऱ्यातून पाहा.</em>',cameraIntro:'चर्चमधील येशूच्या जन्माच्या देखाव्याकडे आपला फोन धरा. AR अनुभवासाठी कॅमेरा सुरू करा.',cameraTips:['iPhone वर Safari किंवा Android वर Chrome वापरा','विचारल्यास कॅमेऱ्याची परवानगी द्या','देखावा प्रकाशात आणि कॅमेऱ्यासमोर स्थिर ठेवा'],enable:'कॅमेरा सुरू करा <span>→</span>',cameraOff:'कॅमेरा बंद आहे. “कॅमेरा सुरू करा” दाबल्यानंतरच कॅमेरा वापरला जाईल.',align:'येशूच्या जन्माचा देखावा चौकटीत ठेवा',disclaimer:'AR साठी येशूच्या जन्माचा फोटो लक्ष्य म्हणून वापरला जातो. छापील देखावा प्रकाशात आणि कॅमेऱ्यासमोर ठेवा.',closing:'अंब्रोली मराठी चर्चमधील प्रत्येक कुटुंबावर ख्रिस्ताचा आनंद आणि शांती असो.',footer:'प्रकाश आला आहे',characters:'आपली कथा निवडा',who:'आपण कोणाला भेटू इच्छिता?',listen:'ही कथा ऐका',watch:'व्हिडिओ पाहा',all:'← सर्व पात्रे',chooseAnother:'दुसरे पात्र निवडा',mary:'मरिया',baby:'बाळ येशू',joseph:'योसेफ',shepherd:'मेंढपाळ',magi:'तीन ज्ञानी पुरुष',shepherds:'मेंढपाळ',wiseMen:'तीन ज्ञानी पुरुष'},
hi:{choose:'अपनी भाषा चुनें',select:'नातिविटी अनुभव शुरू करने के लिए भाषा चुनें।',edition:'क्रिसमस अनुभव · मुंबई',heroEyebrow:'यीशु के जन्म की कहानी',heroTitle:'ज्योति<br><em>आ गई है।</em>',intro:'उस कहानी में प्रवेश करें जिसने संसार को बदल दिया। वादा, आश्चर्य और प्रभु यीशु मसीह के जन्म का क्रिसमस अनुभव।',begin:'यात्रा शुरू करें <span>→</span>',cameraShortcut:'✧ कैमरा अनुभव खोलें',small:'७ अध्याय · लगभग ५–६ मिनट · हिंदी',storyEyebrow:'कहानी आगे बढ़ती है',journey:'बैतलहम की यात्रा',storyMode:'कहानी',cameraMode:'कैमरा',chapter:'अध्याय',next:'अगला अध्याय <span>→</span>',replay:'फिर से देखें <span>↻</span>',speak:'कहानी सुनें',cameraEyebrow:'कहानी को जीवंत देखें',cameraTitle:'अपने<br><em>कैमरे से देखें।</em>',cameraIntro:'चर्च में रखे यीशु के जन्म के दृश्य की ओर अपना फोन करें। AR अनुभव के लिए कैमरा शुरू करें।',cameraTips:['iPhone पर Safari या Android पर Chrome इस्तेमाल करें','पूछे जाने पर कैमरे की अनुमति दें','दृश्य को अच्छी रोशनी में और स्थिर रखें'],enable:'कैमरा शुरू करें <span>→</span>',cameraOff:'कैमरा बंद है। “कैमरा शुरू करें” दबाने पर ही कैमरा इस्तेमाल होगा।',align:'यीशु के जन्म के दृश्य को फ्रेम के भीतर रखें',disclaimer:'AR के लिए यीशु के जन्म की तस्वीर को लक्ष्य बनाया गया है। प्रिंट किए गए दृश्य को रोशनी में कैमरे के सामने रखें।',closing:'अंब्रोली मराठी चर्च के हर परिवार पर मसीह का आनंद और शांति बनी रहे।',footer:'ज्योति आ गई है',characters:'अपनी कहानी चुनें',who:'आप किससे मिलना चाहेंगे?',listen:'यह कहानी सुनें',watch:'वीडियो देखें',all:'← सभी पात्र',chooseAnother:'दूसरा पात्र चुनें',mary:'मरियम',baby:'बालक यीशु',joseph:'यूसुफ',shepherd:'चरवाहे',magi:'तीन ज्योतिषी',shepherds:'चरवाहे',wiseMen:'तीन ज्योतिषी'}
};
const sceneTitles={
mr:['अभिवचन','मरियेला संदेश','योसेफाचे स्वप्न','प्रवास आणि गव्हाणी','मेंढपाळांसाठी सुवार्ता','पूर्वेकडून आलेले पाहुणे','जगाचा प्रकाश'],
hi:['प्रतिज्ञा','मरियम के लिए संदेश','यूसुफ का सपना','यात्रा और चरनी','चरवाहों के लिए खुशखबरी','पूरब से आए मेहमान','जगत की ज्योति']
};
const sceneTags={
mr:['अंधारातील प्रकाश','मरियेला देवाचा संदेश','भिऊ नकोस','बालकाचा जन्म झाला','आनंदाची सुवार्ता','ताऱ्याने मार्ग दाखविला','प्रकाश आला आहे'],
hi:['अंधकार में ज्योति','मरियम को संदेश','मत डर','बालक का जन्म हुआ','बड़े आनंद का समाचार','तारे ने राह दिखाई','ज्योति आ गई है']
};
function applyLanguage(){
 const t=uiText[currentLanguage]||uiText.en;
 const set=(s,v)=>{const e=$(s);if(e)e.innerHTML=v;};
 set('.language-gate-card h1',t.choose);set('.language-gate-card>p:not(.eyebrow)',t.select);
 set('.edition',t.edition);set('.hero-copy .eyebrow',t.heroEyebrow);set('.hero h1',t.heroTitle);set('.intro',t.intro);set('#begin',t.begin);set('#cameraShortcut',t.cameraShortcut);set('.small-note',t.small);
 set('.section-head .eyebrow',t.storyEyebrow);set('.section-head h2',t.journey);document.querySelector('[data-mode="story"]').textContent=t.storyMode;document.querySelector('[data-mode="camera"]').textContent=t.cameraMode;
 set('.camera-copy .eyebrow',t.cameraEyebrow);set('.camera-copy h2',t.cameraTitle);set('.camera-copy>p:not(.eyebrow)',t.cameraIntro);$('#cameraStatus').textContent=t.cameraOff;set('#startCamera',t.enable);$('#cameraOverlayText')?.replaceChildren(document.createTextNode(t.align));
 const tips=$('.camera-copy ul');if(tips)tips.innerHTML=t.cameraTips.map(x=>'<li>'+x+'</li>').join('');
 set('.ar-disclaimer',t.disclaimer);set('.camera-overlay p',t.align);set('.closing>p:not(.eyebrow)',t.closing);document.querySelector('footer span:last-child').textContent=t.footer;
 set('#journeyPicker .journey-kicker',t.characters);set('#journeyPicker h3',t.who);
 const names={mary:t.mary,joseph:t.joseph,shepherd:t.shepherds,magi:t.wiseMen};document.querySelectorAll('.character-choice').forEach(b=>{const k=b.dataset.character;const label=b.querySelector('.character-label')||b.querySelector('span');if(label)label.textContent=names[k];});
 $('#journeyBack').textContent=t.all;$('#characterReplay').textContent=t.chooseAnother;$('#characterListen').textContent=t.watch;
 document.querySelector('.hero-caption').textContent=currentLanguage==='mr'?'बेथलेहेम · आशेची रात्र':currentLanguage==='hi'?'बैतलहम · आशा की रात':'BETHLEHEM · A NIGHT OF HOPE';
 document.querySelector('.visual-scene-label').textContent=(currentLanguage==='mr'?'दृश्य ':'दृश्य ')+String(current+1).padStart(2,'0');
 document.querySelectorAll('.chapter').forEach((el,i)=>{el.querySelector('b').textContent=currentLanguage==='en'?scenes[i].title:sceneTitles[currentLanguage][i];});
 render(current);
}

function render(i){current=Math.max(0,Math.min(scenes.length-1,i));const s=scenes[current];$('#chapter').textContent=`CHAPTER ${String(current+1).padStart(2,'0')} / 07`;$('#time').textContent=s.time;$('#tag').textContent=currentLanguage==='en'?s.tag:sceneTags[currentLanguage][current];$('#sceneTitle').textContent=currentLanguage==='en'?s.title:sceneTitles[currentLanguage][current];$('#reference').textContent=s.ref;$('#narration').textContent=s[currentLanguage]||s.en;$('#narration').lang=currentLanguage;$('#marathi').hidden=true;$('#progress').style.width=((current+1)/scenes.length*100)+'%';$('#visualTitle').textContent=s.title;$('#visualRef').textContent=s.ref.toUpperCase();$('#visual').dataset.scene=s.visual;$('#visual .visual-scene-label').textContent='SCENE '+String(current+1).padStart(2,'0');$('#next').innerHTML=current===scenes.length-1?(uiText[currentLanguage].replay):(uiText[currentLanguage].next);document.querySelectorAll('.chapter').forEach((el,j)=>el.classList.toggle('selected',j===current));if($('#autoSpeak').checked) speak();}
$('#chapters').innerHTML=scenes.map((s,i)=>`<button class="chapter" data-index="${i}"><span class="chapter-no">0${i+1}</span><span><b>${s.title}</b><small>${s.ref}</small></span><span class="chapter-time">${s.time}</span></button>`).join('');
$('#chapters').addEventListener('click',e=>{const b=e.target.closest('[data-index]');if(b)render(Number(b.dataset.index));});
$('#next').onclick=()=>render(current===scenes.length-1?0:current+1);$('#prev').onclick=()=>render(current===0?0:current-1);
$('#showMarathi').checked=false;$('#showMarathi').parentElement.hidden=true;$('#siteLanguage').value=currentLanguage;$('#siteLanguage').onchange=()=>{currentLanguage=$('#siteLanguage').value;document.documentElement.lang=currentLanguage;applyLanguage();if(selectedCharacter)openCharacter(selectedCharacter);};
document.querySelectorAll('[data-start-language]').forEach(b=>b.onclick=()=>{currentLanguage=b.dataset.startLanguage;$('#siteLanguage').value=currentLanguage;document.documentElement.lang=currentLanguage;$('#languageGate').hidden=true;applyLanguage();});
function speak(){if(!('speechSynthesis'in window)){alert('Speech playback is not supported in this browser.');return;}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(scenes[current][currentLanguage]||scenes[current].en);u.lang=currentLanguage==='mr'?'mr-IN':currentLanguage==='hi'?'hi-IN':'en-IN';u.rate=.88;speechSynthesis.speak(u);speaking=true;}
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
 // Keep the camera in the device's current orientation (portrait is supported).
 try{await startNativityAR(frame,status);$('#stopCamera').hidden=false;showCharacterPicker();}
 catch(e){
  console.error('Image tracking could not start:',e);
  try{
   stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720}}});
   const preview=$('#camera');preview.srcObject=stream;preview.hidden=false;preview.style.cssText='display:block!important;position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:1';
   await preview.play();
   status.textContent='Camera preview is live, but AR tracking could not start: '+(e.message||'check camera permission and reload the page.');
   $('#stopCamera').hidden=false;
   frame.classList.add('camera-preview-only');
   showCharacterPicker();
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
baby:{name:'Baby Jesus',role:'THE SAVIOUR',ref:'Luke 2:1–20',en:'Jesus was born in Bethlehem. Mary wrapped him in cloths and laid him in a manger. The angels announced his birth as good news of great joy: a Saviour had been born.',mr:'येशूचा जन्म बेथलेहेमात झाला. मरियेने त्याला वस्त्रात गुंडाळून गव्हाणीत ठेवले. देवदूतांनी मोठ्या आनंदाची सुवार्ता सांगितली: तारणाऱ्याचा जन्म झाला आहे.',hi:'यीशु का जन्म बैतलहम में हुआ। मरियम ने उसे कपड़ों में लपेटकर चरनी में लिटाया। स्वर्गदूतों ने बड़े आनंद का शुभ समाचार दिया: उद्धारकर्ता का जन्म हुआ है।'},
mary:{name:'Mary',role:'THE MOTHER OF JESUS',ref:'Luke 1:26–38 · Luke 2:1–7',en:'The angel Gabriel brought Mary a message from God. She trusted God and accepted his word. In Bethlehem, she gave birth to Jesus, wrapped him in cloths and laid him in a manger.',mr:'गब्रीएल देवदूताने मरियेला देवाचा संदेश दिला. तिने देवावर विश्वास ठेवून त्याचे वचन स्वीकारले. बेथलेहेमात तिने येशूला जन्म दिला, त्याला वस्त्रात गुंडाळले आणि गव्हाणीत ठेवले.',hi:"स्वर्गदूत गब्रिएल मरियम के पास परमेश्वर का संदेश लेकर आया। उसने परमेश्वर पर भरोसा किया और उसके वचन को स्वीकार किया। बैतलहम में उसने यीशु को जन्म दिया, उसे कपड़ों में लपेटा और चरनी में लिटाया।"},
joseph:{name:'Joseph',role:'THE GUARDIAN OF JESUS',ref:'Matthew 1:18–25 · Luke 2:1–7',en:'Joseph was told in a dream not to be afraid to take Mary as his wife. He obeyed, cared for Mary and travelled with her to Bethlehem, where Jesus was born.',mr:'स्वप्नात योसेफाला मरियेला पत्नी म्हणून स्वीकारण्यास भिऊ नको, असे सांगण्यात आले. त्याने आज्ञा पाळली, मरियेची काळजी घेतली आणि तिच्याबरोबर बेथलेहेमास गेला.',hi:"स्वप्न में यूसुफ से कहा गया कि मरियम को अपनी पत्नी के रूप में स्वीकार करने से मत डर। उसने परमेश्वर की आज्ञा मानी, मरियम की देखभाल की और उसके साथ बैतलहम गया, जहाँ यीशु का जन्म हुआ।"},
shepherd:{name:'The Shepherd',role:'A WITNESS TO THE GOOD NEWS',ref:'Luke 2:8–20',en:'The shepherds were watching their flocks when an angel announced good news of great joy: a Saviour had been born. They went to Bethlehem and found the baby lying in a manger.',mr:'मेंढपाळ आपल्या कळपाची राखण करीत असताना देवदूताने मोठ्या आनंदाची सुवार्ता सांगितली: तारणारा जन्मला आहे. ते बेथलेहेमास गेले आणि गव्हाणीत ठेवलेले बाळ त्यांना आढळले.',hi:"जब चरवाहे अपने झुंडों की रखवाली कर रहे थे, तब एक स्वर्गदूत ने बड़े आनंद का शुभ समाचार सुनाया: उद्धारकर्ता का जन्म हुआ है। वे बैतलहम गए और उन्होंने बालक को चरनी में लेटा हुआ पाया।"},
magi:{name:'The Three Wise Men',role:'VISITORS FROM THE EAST',ref:'Matthew 2:1–12',en:'The wise men followed the star until it led them to the child. They entered the house, saw Jesus with Mary, bowed down and worshipped him, and presented gifts of gold, frankincense and myrrh.',mr:'ज्ञानी लोक ताऱ्याच्या मार्गदर्शनाने बालकापर्यंत पोहोचले. त्यांनी घरात जाऊन मरियेबरोबर येशूला पाहिले, नमन करून त्याची उपासना केली आणि सोने, ऊद व गंधरस या भेटी अर्पण केल्या.',hi:"ज्ञानी लोग तारे के पीछे चलते हुए उस बालक तक पहुँचे। उन्होंने घर में मरियम के साथ यीशु को देखा, झुककर उसकी आराधना की और सोना, लोबान तथा गंधरस भेंट किए।"}
};
const journey=$('#characterJourney'),picker=$('#journeyPicker'),welcome=$('#journeyWelcome'),story=$('#characterStory');
let greetingTimer=null,selectedCharacter=null;
function showCharacterPicker(){if(!journey)return;journey.hidden=false;welcome.hidden=true;picker.hidden=false;story.hidden=true;clearTimeout(greetingTimer);}
function openCharacter(key){const c=characterStories[key];if(!c)return;selectedCharacter=key;welcome.hidden=true;picker.hidden=true;story.hidden=false;const localizedRoles={baby:{mr:'जगाचा तारणारा',hi:'जगत का उद्धारकर्ता'},mary:{mr:'येशूची माता',hi:'यीशु की माता'},joseph:{mr:'येशूचे पालनकर्ता',hi:'यीशु के संरक्षक'},shepherd:{mr:'सुवार्तेचा साक्षीदार',hi:'शुभ समाचार का साक्षी'},magi:{mr:'पूर्वेकडून आलेले पाहुणे',hi:'पूरब से आए अतिथि'}};const localizedNames={baby:{mr:'बाळ येशू',hi:'बालक यीशु'},mary:{mr:'मरिया',hi:'मरियम'},joseph:{mr:'योसेफ',hi:'यूसुफ'},shepherd:{mr:'मेंढपाळ',hi:'चरवाहे'},magi:{mr:'तीन ज्ञानी पुरुष',hi:'तीन ज्योतिषी'}};$('#characterRole').textContent=currentLanguage==='en'?c.role:localizedRoles[key][currentLanguage];$('#characterTitle').textContent=currentLanguage==='en'?c.name:localizedNames[key][currentLanguage];$('#characterScripture').textContent=c.ref;$('#characterEnglish').textContent=c[currentLanguage]||c.en;$('#characterEnglish').lang=currentLanguage;$('#characterMarathi').hidden=true;const selectedVideo=characterVideoLinks[key]?.[currentLanguage];$('#characterListen').disabled=!selectedVideo;$('#characterListen').textContent=selectedVideo?uiText[currentLanguage].watch:(currentLanguage==='mr'?'या पात्राचा व्हिडिओ उपलब्ध नाही':currentLanguage==='hi'?'इस पात्र का वीडियो उपलब्ध नहीं है':'Video not available for this character yet');const motion=$('#characterMotion');motion.removeAttribute('src');motion.hidden=true;}
document.querySelectorAll('.character-choice').forEach(b=>b.addEventListener('click',()=>openCharacter(b.dataset.character)));
$('#journeyBack')?.addEventListener('click',()=>{selectedCharacter=null;const v=$('#characterMotion');v.removeAttribute('src');v.hidden=true;story.hidden=true;picker.hidden=false;});
$('#characterReplay')?.addEventListener('click',()=>{selectedCharacter=null;const v=$('#characterMotion');v.removeAttribute('src');v.hidden=true;story.hidden=true;picker.hidden=false;});
const characterVideoLinks={
mary:{en:'https://youtu.be/SkkccknHURs',mr:'https://youtu.be/EtOH-enAySI',hi:'https://youtu.be/IKfDPJstu0Q'},
joseph:{en:'https://youtu.be/UodtcRLjCzg',mr:'https://youtu.be/kFRnIuc36QM',hi:'https://youtu.be/uepCDZoCdpw'},
shepherd:{en:'https://youtu.be/3Yugdax_Or4',mr:'https://youtu.be/giNqkik1QAg',hi:'https://youtu.be/r4FsFRG5M8U'},
magi:{en:'https://youtu.be/rxVv-NMLwwQ',mr:'https://youtu.be/ohDRtJfw-Xg',hi:'https://youtu.be/PUeGxzbMg9I'}
};
$('#characterListen')?.addEventListener('click',()=>{
 const videoUrl=characterVideoLinks[selectedCharacter]?.[currentLanguage];
 if(!characterStories[selectedCharacter])return;
 if(!videoUrl){$('#cameraStatus').textContent=currentLanguage==='mr'?'या पात्रासाठी स्वतंत्र व्हिडिओ उपलब्ध नाही.':'इस पात्र के लिए अलग वीडियो उपलब्ध नहीं है।';return;}
 // Play the selected YouTube story inside the camera experience.
 // The iframe is created only after a direct user tap, so mobile browsers
 // permit playback controls without navigating away from the AR camera.
 const videoId=videoUrl.match(/(?:youtu\.be\/|youtube\.com\/watch\?v=)([A-Za-z0-9_-]{11})/)?.[1];
 if(!videoId)return;
 const player=$('#characterMotion');
 player.src=`https://www.youtube.com/embed/${videoId}?autoplay=1&playsinline=1&controls=1&rel=0&iv_load_policy=3`;
 player.hidden=false;
});
document.addEventListener('nativity:targetfound',()=>{
 // Do not replace an open character story when tracking reacquires the image.
 if(!selectedCharacter)showCharacterPicker();
});
document.addEventListener('nativity:targetlost',()=>{
 // Keep the selected story and its YouTube player alive if tracking briefly drops
 // while the visitor taps the story panel or moves the phone.
 if('speechSynthesis'in window)speechSynthesis.cancel();
});

async function stopCamera(){if(stream){stream.getTracks().forEach(t=>t.stop());stream=null;}await stopNativityAR();const frame=$('#cameraFrame');if(frame.__nativityViewportHandler&&window.visualViewport){window.visualViewport.removeEventListener('resize',frame.__nativityViewportHandler);window.visualViewport.removeEventListener('scroll',frame.__nativityViewportHandler);delete frame.__nativityViewportHandler;}$('#camera').pause();$('#camera').srcObject=null;$('#camera').hidden=false;$('#camera').removeAttribute('style');frame.classList.remove('camera-preview-only','camera-immersive');frame.removeAttribute('style');$('#cameraStatus').textContent='Camera is off.';$('#stopCamera').hidden=true;document.body.classList.remove('camera-active');document.documentElement.classList.remove('camera-active','ios-chrome-camera');if(document.fullscreenElement)await document.exitFullscreen().catch(()=>{});if(screen.orientation?.unlock)screen.orientation.unlock();if(cameraPlaceholder?.parentNode){cameraPlaceholder.parentNode.insertBefore(frame,cameraPlaceholder);cameraPlaceholder.remove();cameraPlaceholder=null;}}
$('#startCamera').onclick=startCamera;$('#stopCamera').onclick=stopCamera;window.addEventListener('pagehide',stopCamera);
render(0);applyLanguage();
