"use strict";
const core={go,render,check,next,setup,questionObj,questionVisual,map,header,home,hatch,win,hall,profile,showHelp,evolved,rareWin};
const ranks=["새싹 탐험가","음표 수집가","리듬 탐험가","가락 여행자","멜로디 수호자","음악 조련사","몬스터 수호대장","음악의 현자","그랜드 음악 마스터","전설의 음악 마스터"];
const thresholds=[0,10,25,45,65,85,110,135,160,180];
const avatarNames=["루카","테오","노아","루나","미아","하나"];
EXPLORER_TITLES.splice(0,EXPLORER_TITLES.length,...ranks);EXPLORER_THRESHOLDS.splice(0,EXPLORER_THRESHOLDS.length,...thresholds);
function state(){
 S.adventure??={wins:0,failures:0,attacks:0,solved:0,nextAt:9,frog:false};
 S.study??={errors:{},attempts:{},mastered:{},seen:{},replacements:{},classes:{},reviews:0,correct:0};
 S.bag??={scroll:2,lens:1,pouch:0};
 S.avatar??=0;S.study.assigned??={};S.adventure.islandRewards??=[];S.adventure.milestoneRewards??=[];S.adventure.miniBalance??=2;S.adventure.miniModes??={};return S.study
}
const STUDIED_KEY=KEY+"-studied";
let lifetimeSeen={};
try{const old=JSON.parse(localStorage.getItem(STUDIED_KEY));if(old&&typeof old==="object"&&!Array.isArray(old))lifetimeSeen=old}catch{}
state();for(const [id,n] of Object.entries(state().seen))lifetimeSeen[id]=Math.max(lifetimeSeen[id]||0,n||0);
function saveSeen(){try{localStorage.setItem(STUDIED_KEY,JSON.stringify(lifetimeSeen))}catch{}}
saveSeen();
const exposure=q=>(Number(lifetimeSeen[q.id])||0);
const lifetimeUnique=()=>Object.keys(lifetimeSeen).filter(id=>MUSIC_BANK.some(q=>q.id===id)).length;
const lifetimeAttempts=()=>Object.values(lifetimeSeen).reduce((n,v)=>n+Math.max(0,Number(v)||0),0);
let academy=null,practice=null,lessonResult=null,encounter=null,miniTimer=null,miniResume=false,frogReturnScreen=null,healing=null,hidden=[],lastHint="",avatarPick=S.avatar,returnFromBook="map",returnFromProfile="map";
const nextEncounter=()=>8+Math.floor(Math.random()*5);
function xp(){return mainCount()+count(S.rare)+evoTotal()+S.evoExtra.reduce((n,a)=>n+count(a),0)+state().correct+Object.values(state().classes).reduce((n,v)=>n+v,0)*3}
explorerXP=xp;
explorerLevel=function(){let n=0;while(n<9&&xp()>=thresholds[n+1])n++;return complete()?10:n+1};
explorerTier=()=>explorerLevel()-1;
function avatarArt(i,cls=""){return `<div class="avatar-art ${cls}" role="img" aria-label="${avatarNames[i]} 탐험가" style="--ax:${i%3*50}%;--ay:${Math.floor(i/3)*100}%"></div>`}
explorerArt=function(cls=""){return isFrog()?`<div class="explorer-portrait frog-explorer ${cls}" role="img" aria-label="개구리 탐험가"></div>`:avatarArt(S.avatar,"explorer-portrait "+cls)};
function playerRank(){return `Lv. ${explorerLevel()} · ${ranks[explorerTier()]}`}
playerHud=function(){if(!S.started||screen==="home")return "";let id=companionId(),l=explorerLevel(),base=thresholds[l-1],goal=thresholds[l]??base,progress=goal===base?100:Math.min(100,(xp()-base)/(goal-base)*100);return `<div class="player-hud"><button class="player-hud-profile" data-act="profile" aria-label="내 프로필 열기" ${screen==="mini"?"disabled":""}>${explorerArt("hud-avatar")}<div class="hud-companion">${companionArt(id)}</div><span class="hud-identity"><strong>${esc(S.nickname||"탐험가")}</strong><small class="hud-level">${S.expedition}회차 · ${isFrog()?"🐸 개구리":playerRank()}</small></span></button><div class="hud-right"><span class="hud-buddy">동행 · ${companionName(id)}</span><div class="hud-xp"><span>${xp()} XP · ${l===10?"최고 등급":"다음 등급까지 "+Math.max(0,goal-xp())+" XP"}</span><div class="hud-meter"><i style="width:${progress}%"></i></div></div><span class="hud-gold">♪ ${S.adventure.wins}</span></div></div>`};
header=function(){return core.header().replace('풍향섬 <b>MONSTER ISLAND</b><small>몬스터 음악 탐험대</small>','풍향섬 <b>MONSTER ISLAND</b><small>몬스터 아일랜드</small>').replace('<nav class="nav">','<nav class="nav">'+(S.started&&screen!=="home"?btn("🏫 음악학교","school","navbtn")+btn("🎒 가방","bag","navbtn")+btn("📓 노트","notebook","navbtn"):"")).replace("</header>",(S.started&&isFrog()&&!["home","frog","heal","healed","mini"].includes(screen)?`<div class="frog-return-bar" role="region" aria-label="개구리 모험"><span class="frog-return-status">🐸 개구리로 탐험 중</span>${btn("선생님 만나러 가기","frogVisit","frog-return-button")}</div>`:"")+"</header>")};
home=function(){return `<main class="title-screen"><section class="title-scene new-title"><div class="title-vignette"></div><div class="title-floaters" aria-hidden="true">${[0,1,2,3,4,5].map((i)=>`<div class="floating-monster float-${i}">${monsterArt(i,0)}</div>`).join("")}</div><div class="title-logo premium-logo cinematic-logo"><h1 class="island-wordmark"><img src="assets/punghyang-logo.png?v=5" alt="풍향섬 – 몬스터 아일랜드 (MONSTER ISLAND)" width="1838" height="856"></h1></div><div class="title-menu"><div class="title-tagline slogan">몬스터를 모아<br><strong>전설의 음악 마스터가 되자!</strong></div><div class="credit">Created by 서미현 선생님</div>${btn(S.started?"이어서 탐험하기":"새 모험 시작","newStart","title-play")}${S.started?btn("새 게임","reset","title-option"):""}${btn("명예의 전당 관람","hall","title-option")}${btn("게임 방법","help","title-option")}${S.started?`<div class="title-save">${esc(S.nickname)} · ${S.expedition}회차 · ${playerRank()} · 몬스터 ${caught()}/6</div>`:""}</div></section></main>`};
function chooseAvatar(){let edit=screen==="editProfile";return `<main class="choose-page"><div class="choose-intro"><h1>${edit?"탐험가 바꾸기":"나의 탐험가를 선택해요!"}</h1></div><div class="avatar-grid">${avatarNames.map((n,i)=>`<button data-act="avatar" data-i="${i}" class="avatar-choice ${avatarPick===i?"chosen":""}" aria-pressed="${avatarPick===i}">${avatarArt(i)}<strong>${n}</strong>${avatarPick===i?"<span>선택 완료 ✓</span>":"<span>선택하기</span>"}</button>`).join("")}</div><div class="choose-form"><label for="explorer-name">탐험가 별명</label><input id="explorer-name" maxlength="20" placeholder="별명을 입력하세요" autocomplete="off" value="${esc(S.nickname||"")}"><small id="name-error" role="status"></small>${btn(edit?"변경 저장":"모험 시작",edit?"saveProfile":"beginAdventure","primary")}${btn(edit?"취소":"돌아가기",edit?"cancelProfile":"home","secondary")}</div></main>`};
const miniLock=()=>screen==="mini";
const hallAvailable=()=>true;
map=function(){let m=core.map();let academyPin=`<button class="pin academy-pin ready" style="--x:13%;--y:46%;--accent:#f4d286" data-act="school"><span class="pin-icon">🏫</span><span class="pin-label">음악학교</span></button>`;
 let hallPin=`<button class="pin hall-pin ready" style="--x:56%;--y:10%;--accent:#f6d67c" data-act="hall"><span class="pin-icon">♛</span><span class="pin-label">명예의 전당 · ${complete()?"입성":"관람"}</span></button>`;
 m=m.replace('<div class="map-legend">',academyPin+hallPin+'<div class="map-legend">').replace('풍향섬 탐험 지도','몬스터 아일랜드 지도').replace('현재 탐험할 지역을 선택하고 잃어버린 몬스터 알을 찾아보세요.',`${S.expedition}회차 탐험 · 누적 음악 문항 ${lifetimeUnique()}/600`).replace('</aside></div></main>',`<button class="route-item academy-route" data-act="school"><span class="route-icon">🏫</span><span><b>서미현선생님의 음악학교</b><small>다시 배우고 성장하기</small></span><strong>${Object.keys(state().classes).length}/12</strong></button><button class="route-item sanctuary" data-act="hall"><span class="route-icon">♛</span><span><b>명예의 전당</b><small>${complete()?"전설의 음악 마스터 입성":"북쪽 황금 성전 · 누구나 관람"}</small></span><strong>개방</strong></button></aside></div></main>`);

 if(state().pending)m=m.replace('<div class="map-grid">',`<div class="resume-study">🏫 ${LESSONS[state().pending.concept].title} 재학습이 기다리고 있어요. ${btn("수업 이어하기","resumeSchool","primary small")}</div><div class="map-grid">`);
 return m;
};
function qKey(){return [kind,region,kind==="evo"?evoStage:0,index].join(":")}
questionObj=function(){let st=state(),key=qKey(),replacement=st.replacements[key],base=core.questionObj();if(replacement)return MUSIC_BANK.find(q=>q.id===replacement)||base;if(st.assigned[key])return MUSIC_BANK.find(q=>q.id===st.assigned[key])||base;let used=new Set(Object.values(st.assigned)), candidates=bankFor(base.concept).filter(q=>!used.has(q.id));if(!candidates.length)candidates=bankFor(base.concept);candidates=candidates.sort((a,b)=>exposure(a)-exposure(b)||a.id.localeCompare(b.id));let min=exposure(candidates[0]), fresh=candidates.filter(q=>exposure(q)===min);let hash=0;for(let k of S.runId+key)hash=(hash*31+k.charCodeAt(0))>>>0;let q=fresh[hash%fresh.length];st.assigned[key]=q.id;save();return q};
function fDiagram(holes){return `<div class="recorder-figure" role="img" aria-label="리코더 운지 그림. 검은색은 막음, 흰색은 열기"><div class="rec-back"><small>뒤</small><span class="hole ${holes.includes(0)?"closed":""}"></span><small>0</small></div><div class="rec-front"><small>앞</small>${Array.from({length:7},(_,j)=>`<div><small>${j+1}</small><span class="hole ${holes.includes(j+1)?"closed":""}"></span></div>`).join("")}</div><div class="rec-legend"><span>● 막음</span><span>○ 열림</span></div></div>`};
function barVisual(bar){return `<div class="notation-bar" role="img" aria-label="${bar.meter}/4박자의 한 마디, 빈칸에 알맞은 기호를 넣으세요"><div class="notation-lines" aria-hidden="true"></div><span class="notation-clef music-glyph" aria-hidden="true">𝄞</span><span class="notation-meter"><b>${bar.meter}</b><b>4</b></span><div class="notation-marks">${bar.marks.map(g=>g==="?"?'<span class="notation-blank">?</span>':`<span class="notation-symbol music-glyph">${g}</span>`).join("")}</div><i class="notation-end"></i></div>`}
function pianoVisual(n){return `<div class="piano-diagram" role="img" aria-label="피아노 건반 하나가 빛나는 그림"><div class="white-keys">${Array.from({length:8},(_,i)=>`<span class="piano-white ${i===n?"highlighted":""}">${i===n?"✦":""}</span>`).join("")}</div><div class="black-keys">${[1,2,4,5,6].map(i=>`<span class="piano-black" style="left:${i*12.5}%"></span>`).join("")}</div></div>`}
questionVisual=function(q){if(q.bar)return barVisual(q.bar);if(Number.isInteger(q.piano))return pianoVisual(q.piano);if(q.holes)return fDiagram(q.holes);if(q.glyph)return `<div class="glyph-visual music-glyph" role="img" aria-label="음악 기호 그림">${esc(q.glyph)}</div>`;return core.questionVisual(q)};
function hintUI(){return `<div class="hint-items"><span>🎒 음악 가방</span>${btn("📜 두루마리 "+S.bag.scroll,"scrollHint","hint-item",submitted||!S.bag.scroll?"disabled":"")}${btn("🔍 돋보기 "+S.bag.lens,"lensHint","hint-item",submitted||!S.bag.lens||hidden.length?"disabled":"")}</div>${lastHint&&!submitted?`<div class="feedback hint">${esc(lastHint)}</div>`:""}`};
question=function(){let q=questionObj(),r=REGIONS[region],list=listFor(),name=kind==="region"?r.name:kind==="final"?"별빛 성소":kind==="evo"?monsterName(region)+"의 진화":"비밀 동굴",acc=kind==="region"?r.color:"#dbb657";let out=qUI(q);for(const i of hidden)out=out.replace(new RegExp('(<button class="option [^"]*" data-act="select" data-i="'+i+'")'),'$1 disabled aria-hidden="true" style="opacity:.24"');return `<main class="question-page" style="--accent:${acc}"><div class="question-top"><div><h1>${r.icon} ${name}</h1></div><div class="quest-progress"><strong>${count(list)}/${list.length} 완료</strong><div class="energy-meter"><i style="width:${100*count(list)/list.length}%"></i></div></div></div><div class="quest-grid"><aside class="journal"><div class="egg-card"><div class="egg-glow">${kind==="evo"?monsterArt(region,evoStage-1,"egg-image"):art(14,"egg-image","몬스터 알")}</div><div class="egg-info"><b>음악 에너지</b><strong>${count(list)}/${list.length}</strong></div><div class="energy-meter"><i style="width:${100*count(list)/list.length}%"></i></div></div><div class="story-card"><h2>탐험 일지</h2><p>${esc(r.story)}</p></div></aside><section class="q-card"><h2>${musicText(q.q)}</h2>${questionVisual(q)}${out}${feedback?`<div class="feedback ${feedback.type}" role="status"><b>${feedback.type==="good"?"정답!":"괜찮아요!"}</b> ${esc(feedback.text)}</div>`:""}${submitted&&kind==="region"&&count(list)===10?`<div class="midpoint-reward">${teacherPose(5,"midpoint-pose")}<div><b>절반을 해냈구나!</b><p>음악 에너지가 자라고 있어. 조금만 더 힘내!</p></div></div>`:""}${submitted?`<div class="answer-cheer"><span aria-hidden="true">✦ ♪ ✦</span><strong>${["좋아, 한 걸음 성장했어!","멋진 음악 탐험가야!","잘했어, 다음 미션도 힘내!","음악 에너지가 빛나고 있어!"][index%4]}</strong></div>`:""}${submitted?"":hintUI()}<div class="q-actions">${btn("음악학교에서 배우기","learnThis","light",submitted?"disabled":"")}${submitted?btn(count(list)===list.length?"보상 확인":"다음 미션","next","primary"):btn("정답 확인","submit","primary",ready(q)?"":"disabled")}</div></section></div></main>`};
function mark(q,ok,school=false){let st=state(),c=q.concept;st.seen[q.id]=(st.seen[q.id]||0)+1;lifetimeSeen[q.id]=(Number(lifetimeSeen[q.id])||0)+1;saveSeen();st.attempts[c]=(st.attempts[c]||0)+1;if(ok){st.mastered[c]=(st.mastered[c]||0)+1;if(school)st.correct++}else if(!school){st.errors[c]=(st.errors[c]||0)+1}}
function setPending(q){let st=state();st.pending={concept:q.concept,kind,region,index,evoStage,key:qKey(),from:q.id};save()}
function finishQuestion(){let q=questionObj();if(!ready(q)||submitted)return;let ok=sel===q.a;mark(q,ok);if(ok){S.adventure.solved++;if(kind==="region"&&count(listFor())===9&&!S.adventure.milestoneRewards.includes(region)){S.adventure.milestoneRewards.push(region);S.bag.scroll++;}if(S.adventure.solved%5===0)S.bag.scroll++;if(S.adventure.solved%10===0)S.bag.lens++;lastHint="";core.check();return}
 S.misses++;sel=null;hidden=[];lastHint="";if(state().errors[q.concept]>=2){setPending(q);startLesson(q.concept,true);return}
 feedback={type:"bad",text:"다시 생각해요. 필요하면 힌트 아이템을 사용하거나 음악학교에서 배울 수 있어요."};save();fx("bad");render()};
check=finishQuestion;
setup=function(...a){miniResume=false;if(state().pending){resumeLesson();return}lastHint="";hidden=[];return core.setup(...a)};
next=function(){hidden=[];lastHint="";if(S.adventure.solved>=S.adventure.nextAt&&!all(listFor())&&kind!=="rare"){if(isFrog()){S.adventure.nextAt=S.adventure.solved+nextEncounter();save()}else{miniStart();return}}core.next()};
function lessonVisual(c){let l=LESSONS[c];if(l.visual==="notes"||l.visual==="rests"){let rows=vals.slice(l.visual==="rests"?4:0,l.visual==="rests"?8:4);return `<div class="lesson-note-table">${rows.map(([n,v,g])=>`<div class="note-example"><span class="music-glyph">${g}</span><b>${n}</b><small>${beats(v)}</small><i style="--w:${v/8*100}%"></i></div>`).join("")}</div>`}
 if(c==="staff")return `<div class="lesson-staff-grid">${[0,2,4,6,7,9].map(i=>`<div>${questionVisual({staff:i})}<b>${names[i]}</b></div>`).join("")}</div>`;
 if(c==="recorder")return `<div class="lesson-recorder-grid">${fingers.slice(0,5).map(([n,h])=>`<div>${fDiagram(h)}<b>${n}</b></div>`).join("")}</div>`;
 if(c==="dynamics")return `<div class="dynamic-samples">${signs.map(([s,n],i)=>`<div><strong>${s}</strong><div class="volume-line" style="width:${40+(i*20)}%"></div><b>${n}</b></div>`).join("")}</div>`;
 if(c==="meter")return `<div class="meter-examples">${[2,3,4].map(n=>`<div><b>${n}/4박자</b><span>${"♩ ".repeat(n)}</span><small>한 마디 ${n}박</small></div>`).join("")}</div>`;
 if(c==="western"||c==="korean"){let rows=(c==="western"?western:korean).filter(x=>Number.isInteger(x[3])&&x[3]!==6);return `<div class="lesson-instruments">${rows.map(([n,d,m,i])=>`<div>${questionVisual({instrument:i})}<b>${n}</b><small>${m}</small></div>`).join("")}</div>`}
 if(c==="daechwita")return `<div class="lesson-dual"><div><span>🌬️</span><b>불어서</b><p>태평소 · 나발 · 나각</p></div><div><span>🥁</span><b>쳐서</b><p>용고 · 징 · 자바라</p></div></div>`;
 if(c==="march")return `<div class="march-steps"><span>👣</span><span>👣</span><span>👣</span><span>👣</span><b>일정한 박 · 씩씩한 걸음</b></div>`;
 return `<div class="lesson-dual"><div><span>🚶</span><b>안단테</b><p>걸어가는 듯한 빠르기</p></div><div><span>🏃</span><b>알레그로</b><p>빠르게</p></div></div>`
}
function schoolPage(){let st=state();return `<main class="academy-page"><section class="academy-hero"><div class="school-copy"><h1>서미현선생님의 음악학교</h1><p class="school-slogan">틀려도 괜찮아!<br>다시 배우면 더 강해질 수 있어.</p>${st.pending?btn("기다리는 맞춤 수업","resumeSchool","primary"):""}${btn("자유 복습 시작","freePractice","secondary")}</div>${teacherPose(0,"academy-pose")}</section><div class="school-summary"><span>🏅 수료한 교실 <b>${Object.keys(st.classes).length}/12</b></span><span>📚 복습 정답 <b>${st.correct}</b></span><span>✨ 재학습 완료 <b>${st.reviews}</b></span></div><h2 class="section-title">오늘의 음악 교실</h2><div class="class-grid">${Object.entries(LESSONS).map(([c,l])=>`<button class="class-card" style="--lesson:${l.color}" data-act="lesson" data-c="${c}"><span class="class-icon music-glyph">${l.icon}</span><div><b>${l.title}</b>${st.classes[c]?`<small>수료 ${st.classes[c]}회</small>`:st.errors[c]?"<small>복습 추천</small>":""}</div>${st.classes[c]?"<span>✓</span>":"<span>입장</span>"}</button>`).join("")}</div><div class="reveal-actions">${btn("탐험 지도","map","primary")}</div></main>`};
function selectLessonQuestions(c,n=3,avoid=[]){let st=state();return bankFor(c).filter(q=>!avoid.includes(q.id)).sort((a,b)=>exposure(a)-exposure(b)||a.id.localeCompare(b.id)).slice(0,n)}
function startLesson(c,mandatory=false){if(!LESSONS[c])return;let pending=state().pending;
 academy={c,mandatory,phase:"study",qs:selectLessonQuestions(c,3,pending?[pending.from]:[]),step:0,score:0,answer:null,all:[],round:1};screen="lesson";render();window.scrollTo(0,0)}
function lessonPage(){let a=academy,l=LESSONS[a.c],q=a.qs[a.step];return `<main class="lesson-page" style="--lesson:${l.color}"><div class="lesson-heading"><div><h1>${l.title} 교실</h1></div><span class="lesson-progress">${a.phase==="study"?"개념 알아보기":"확인 "+(a.step+1)+"/3"}</span></div><div class="lesson-stage"><aside class="mentor">${teacherPose(a.phase==="study"?1:5,"mentor-pose")}<strong>서미현 선생님</strong><p>“${a.phase==="study"?"어서 오렴! 모르는 건 부끄러운 일이 아니야. 그림과 설명을 함께 살펴보고 준비가 되면 바로 탐험으로 돌아가자.":"잘 기억하고 있니? 새 문제에 도전해 보자!"}”</p></aside><section class="lesson-card">${a.phase==="study"?`<h2>${l.intro}</h2>${lessonVisual(a.c)}<ul class="fact-list">${l.facts.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><div class="lesson-actions">${a.mandatory?btn("배웠어요! 탐험으로 돌아가기","lessonDirect","primary"):btn("연습 문제 풀기","lessonQuiz","primary")}${!a.mandatory?btn("다른 교실","school","secondary"):""}</div>`:`<h2>${musicText(q.q)}</h2>${questionVisual(q)}<div class="school-options">${q.opts.map((x,i)=>btn(musicText(x),"lessonAnswer","option "+(a.answer!==null&&i===q.a?"correct":a.answer===i?"incorrect":""),`data-i="${i}" ${a.answer!==null?"disabled":""}`)).join("")}</div>${a.answer!==null?`<div class="feedback ${a.answer===q.a?"good":"bad"}">${a.answer===q.a?"정답!":"다시 떠올려 봐요."} ${esc(q.why)}</div>${btn(a.step===2?"수업 결과 확인":"다음 확인 문제","lessonNext","primary")}`:""}`}</section></div></main>`};
function lessonAnswer(i){let a=academy;if(a.answer!==null)return;let q=a.qs[a.step];a.answer=i;a.all.push(q.id);if(i===q.a){a.score++;mark(q,true,true);fx("good")}else{mark(q,false,true);fx("bad")}save();render()}
function lessonNext(){let a=academy;if(a.answer===null)return;if(a.step<2){a.step++;a.answer=null;render();return}
 if(a.score>=2){let st=state();st.classes[a.c]=(st.classes[a.c]||0)+1;st.errors[a.c]=0;if(a.mandatory)st.reviews++;S.bag.scroll++;S.adventure.wins++;lessonResult={c:a.c,mandatory:a.mandatory,score:a.score};screen="lessonDone";save();fx("hatch");render()}
 else{a.phase="study";a.step=0;a.score=0;a.answer=null;a.round++;a.qs=selectLessonQuestions(a.c,3,a.all);if(a.qs.length<3)a.qs=selectLessonQuestions(a.c,3);render()}}
function lessonDone(){let l=LESSONS[lessonResult.c];return `<main class="lesson-done reveal-page"><div class="school-celebration"><span>🏅</span><h1>${l.title} 수업 완료!</h1><p>서미현 선생님과 함께 새로운 음악 능력을 얻었어요.</p><div class="school-reward">경험치 · 골든 음표 +1 · 두루마리 +1</div></div><div class="lesson-done-mentor">${teacherPose(6,"lesson-celebrate-pose")}<p>“참 잘했어! 틀려도 괜찮아. 다시 배우면 더 강해질 수 있단다.”</p></div>${btn(lessonResult.mandatory?"새로운 문제로 다시 도전":"음악학교로 돌아가기","lessonReturn","primary")}</main>`};
function resumeLesson(){let p=state().pending;if(p)startLesson(p.concept,true);else go("school")}
function lessonDirect(){if(!academy?.mandatory||!state().pending)return;const st=state(),p=st.pending;st.errors[p.concept]=0;st.reviews++;lessonResult={c:academy.c,mandatory:true,score:0};save();lessonReturn()}
function lessonReturn(){let p=state().pending;if(lessonResult.mandatory&&p){let st=state();kind=p.kind;region=p.region;index=p.index;evoStage=p.evoStage;let q=selectLessonQuestions(p.concept,1,[p.from,...academy.all])[0]||bankFor(p.concept).find(x=>x.id!==p.from);st.replacements[p.key]=q.id;delete st.pending;sel=null;submitted=false;feedback=null;hidden=[];lastHint="";save();go("question")}else go("school")}
function practicePick(){let st=state(),q=MUSIC_BANK.slice().sort((a,b)=>exposure(a)-exposure(b)||a.id.localeCompare(b.id))[0];practice={q,answer:null};go("practice")}
function practicePage(){let {q,answer}=practice;return `<main class="lesson-page practice-new"><div class="lesson-heading"><div><h1>음악 탐험</h1></div><span class="lesson-progress">복습 정답 ${state().correct}개</span></div><section class="lesson-card"><h2>${musicText(q.q)}</h2>${questionVisual(q)}<div class="school-options">${q.opts.map((x,i)=>btn(musicText(x),"practiceAnswer","option "+(answer!==null&&i===q.a?"correct":answer===i?"incorrect":""),`data-i="${i}" ${answer!==null?"disabled":""}`)).join("")}</div>${answer!==null?`<div class="feedback ${answer===q.a?"good":"bad"}">${esc(q.why)}</div>${btn("다음 문제","freePractice","primary")}`:""}${btn("음악학교","school","secondary")}</section></main>`};
function profilePage(){let st=state(),id=companionId();return `<main class="profile-page"><section class="profile-hero"><div class="profile-title"><h1>${esc(S.nickname)}</h1><div class="profile-rank">${playerRank()}</div><div class="profile-edit-button">${btn("캐릭터 · 별명 바꾸기","editProfile","primary")}</div></div><div class="profile-duo"><div class="profile-person">${explorerArt()}<strong>${ranks[explorerTier()]}</strong></div><div class="profile-pet">${companionArt(id)}<strong>${companionName(id)}</strong></div></div><div class="profile-stats"><div><b>${xp()}</b><span>경험치</span></div><div><b>${caught()}/6</b><span>몬스터</span></div><div><b>${st.reviews}</b><span>재학습 완료</span></div><div><b>${S.adventure.wins}</b><span>골든 음표</span></div></div></section><section class="profile-select"><h2>함께 다닐 몬스터</h2><div class="companion-grid">${companionChoices().map(i=>`<button class="companion-choice ${i===id?"chosen":""}" data-act="companion" data-i="${i}">${companionArt(i)}<b>${companionName(i)}</b></button>`).join("")||"첫 몬스터를 만나면 동행할 수 있어요."}</div></section><section class="profile-select"><h2>성장 단계</h2><div class="rank-track">${ranks.map((n,i)=>`<div class="${i<explorerLevel()?"achieved":""}"><strong>Lv.${i+1}</strong> ${n} <small>${thresholds[i]} XP</small></div>`).join("")}</div></section>${btn("모험 계속하기","returnProfile","primary")}</main>`};profile=profilePage;
function bagPage(){return `<main class="bag-page"><h1>나의 음악 가방</h1><div class="bag-grid">${[["📜","지혜의 두루마리","음악 개념에 관한 힌트",S.bag.scroll],["🔍","음악 돋보기","오답 선택지 하나 지우기",S.bag.lens],["🎵","치유의 음악주머니","개구리에서 바로 회복",S.bag.pouch],["✦","골든 음표","섬 미션·미니게임·음악학교에서 얻는 보상",S.adventure.wins]].map(([e,n,d,v])=>`<article><span>${e}</span><h2>${n}</h2><p>${d}</p><strong>${v}개</strong></article>`).join("")}</div><p>두루마리와 돋보기는 정답 확인 전에 사용할 수 있어요. 5개 정답마다 두루마리, 10개 정답마다 돋보기를 얻어요.</p>${btn("돌아가기","returnBook","primary")}</main>`};
function notebook(){let st=state();return `<main class="notebook-page"><h1>나의 음악 탐험 노트</h1><p>배운 개념을 모아 보고, 복습할 교실을 선택해요.</p><div class="lifetime-study"><div><b>${lifetimeUnique()}/600</b><span>누적 만나 본 음악 문항</span></div><div><b>${lifetimeAttempts()}</b><span>누적 도전 횟수</span></div><div><b>${hallRecords().length}</b><span>완주 기록</span></div></div><div class="notebook-summary"><div><b>${Object.keys(st.seen).length}</b> 만나 본 문제</div><div><b>${st.reviews}</b> 보충 수업</div></div><div class="class-grid">${Object.entries(LESSONS).map(([c,l])=>`<button class="class-card" data-act="lesson" data-c="${c}" style="--lesson:${l.color}"><span class="class-icon music-glyph">${l.icon}</span><div><b>${l.title}</b><small>${st.mastered[c]||0}번 정답 · ${st.errors[c]||0}번 복습 필요</small></div><span>학습</span></button>`).join("")}</div>${btn("돌아가기","returnBook","primary")}</main>`};
const praiseLines=[
 "숲의 친구가 깨어났구나! 포기하지 않고 도전한 네가 정말 멋져.",
 "바다의 음악 에너지를 되찾았네! 차근차근 배운 힘이 모였단다.",
 "어려운 미션도 끝까지 해냈구나! 네 용기에 박수를 보낼게.",
 "얼음이 녹고 음악이 다시 흐르네! 실수해도 다시 도전한 덕분이야.",
 "소중한 음악의 보석을 찾았구나! 이제 또 한 걸음 성장했어.",
 "마지막 섬까지 해냈구나! 별빛 성소에서 네 실력을 펼쳐 보렴."
];
const teacherPoseLabels=["손을 흔들며 반겨요","지휘봉으로 음악을 알려 줘요","놀라서 두 손을 들어요","치유 음악주머니를 건네요","빛나는 마법을 사용해요","엄지손가락을 들어 응원해요","기뻐하며 박수 쳐요","몬스터의 성장에 놀라워해요","황금 트로피를 건네요"];
function teacherPose(i=0,cls=""){
 i=Number.isInteger(i)&&i>=0&&i<9?i:0;
 return `<span class="teacher-motion pose-${i} ${cls}" role="img" aria-label="서미현 선생님이 ${teacherPoseLabels[i]}" style="--pose-x:${(i%3)*50}%;--pose-y:${Math.floor(i/3)*50}%"><span class="teacher-sprite"></span><span class="pose-spark" aria-hidden="true">✦</span></span>`
}
function poseForScene(){return ({hatch:6,evolved:7,rareWin:5,win:8,hall:8,miniWin:5,miniLose:0,mini:2,frog:healerStep===0?2:healerStep===1?0:3,healed:4,lessonDone:6,lesson:1})[screen]??0}
function teacherTalk(message,extra="",pose=poseForScene()){
 return `<section class="teacher-dialogue animated-teacher" aria-label="서미현 선생님과의 대화">${teacherPose(pose,"dialogue-pose")}<div class="dialogue-text"><strong>서미현 선생님</strong><p>“${esc(message)}”</p>${extra}</div></section>`
}
function confetti(){return `<div class="confetti" aria-hidden="true">${Array.from({length:48},(_,i)=>`<i style="--x:${i*73%100}%;--d:${i%9*.08}s;--r:${i*39%360}deg;--c:${["#ffc744","#4ed9ac","#8ca8ff","#ff84bb","#fff7cd"][i%5]}"></i>`).join("")}</div>`};
hatch=function(){if(done(region)&&!S.adventure.islandRewards.includes(region)){S.adventure.islandRewards.push(region);S.bag.scroll+=2;S.bag.lens+=1;S.adventure.wins++;save()}return core.hatch().replace('<main class="reveal-page"','<main class="reveal-page island-clear"').replace('<div class="reveal-sparks">',''+confetti()+'<div class="clear-banner">🏆 섬 미션 완료!</div><div class="reveal-sparks">').replace('새로운 몬스터가 태어났어요!','몬스터 발견! 음악의 보석 획득!').replace('<div class="reveal-actions">','<div class="island-reward">🎁 섬 첫 완료 보상 · 두루마리 2개 · 돋보기 1개 · 골든 음표 1개</div>'+teacherTalk(praiseLines[region],`<p class="celebrate-reply"><b>${esc(S.nickname||"탐험가")}</b> · “선생님, 해냈어요!”</p>`)+'<div class="reveal-actions">')};
evolved=function(){return core.evolved().replace('<main class="reveal-page"','<main class="reveal-page island-clear"').replace('<h1>',confetti()+'<div class="clear-banner">✨ 진화 미션 완료!</div><h1>').replace('<div class="reveal-actions">',teacherTalk("와! 음악 친구가 더 큰 힘을 얻었구나. 네가 꾸준히 배운 덕분이야!")+'<div class="reveal-actions">')};
rareWin=function(){return core.rareWin().replace('<main class="reveal-page"','<main class="reveal-page island-clear"').replace('<h1>',confetti()+'<h1>').replace('<div class="reveal-actions">',teacherTalk("숨겨진 친구까지 찾아냈구나! 새로운 도전을 해낸 너를 축하해.")+'<div class="reveal-actions">')};
win=function(){return core.win().replace('<div class="win-banner">','<div class="win-banner festival">'+confetti()).replace('<h2 class="more-title">',teacherTalk("모든 음악 미션을 해냈구나! 네 끈기와 성장에 큰 박수를 보낼게. 명예의 전당으로 가자!")+'<h2 class="more-title">').replace('모든 음악 탐험을 해냈어요. 멋진 음악 탐험가예요!','모든 섬과 별빛 성소를 완료했어요. 명예의 전당에 이름을 남길 수 있어요!').replace('아직 시간이 남았다면?','전설의 무지개섬 · 추가 탐험')};
function recordDuration(n){n=Math.max(0,Math.floor(Number(n)||0));return Math.floor(n/60)+"분 "+n%60+"초"}
function recordCard(r,i,current){
 const levels=Array.from({length:6},(_,j)=>Math.max(0,Math.min(EVO_MAX,Number(r.levels?.[j])||0)));
 const stamp=new Date(r.date),date=Number.isNaN(stamp.getTime())?"지난 모험":stamp.toLocaleDateString("ko-KR",{year:"numeric",month:"long",day:"numeric"});
 const avatar=Number.isInteger(r.avatar)&&r.avatar>=0&&r.avatar<avatarNames.length?r.avatar:0;
 return `<article class="legend-record ${current?"current-record":""}"><div class="legend-record-head"><div class="record-avatar">${avatarArt(avatar)}</div><div><span class="record-date">${esc(date)} · ${r.expedition||Math.max(1,hallRecords().length-i)}회차 ${current?"이번 탐험":"완주"}</span><h3>${esc(r.name||"탐험가")}</h3><strong>♛ 전설의 음악 마스터</strong></div><span class="record-trophy" aria-hidden="true">🏆</span></div><div class="record-stat-grid"><div><b>${Number.isFinite(r.missions)?r.missions:"완료"}</b><small>주요 미션</small></div><div><b>${7+(r.rare?1:0)+(r.memory?1:0)}</b><small>몬스터</small></div><div><b>${recordDuration(r.seconds)}</b><small>탐험 시간</small></div><div><b>${Math.max(0,Number(r.notes)||0)}</b><small>골든 음표</small></div></div><div class="record-achievements"><span>몬스터 ${7+(r.rare?1:0)+(r.memory?1:0)}/9</span><span>진화 ${levels.reduce((n,x)=>n+x,0)}/24</span>${levels.every(x=>x===EVO_MAX)?`<span class="legend-complete">✨ 모든 진화 완료</span>`:""}${r.rare&&r.memory?`<span class="legend-complete">✦ 모든 몬스터 수집</span>`:""}</div><div class="record-monsters">${levels.map((lv,j)=>`<div>${monsterArt(j,lv)}<small>${esc(monsterName(j,lv))}</small></div>`).join("")}</div></article>`
}
hall=function(){return sharedHallPage()};

function hallNewAdventure(){
 if(!complete())return;
 if(!archiveRun()){alert("명예의 전당에 기록을 저장하지 못했어요. 저장 공간을 확인하고 다시 시도해 주세요.");return}
 if(!confirm("지금까지의 모험 기록은 명예의 전당에 남겨 두고 새로운 탐험을 시작할까요?"))return;
 saveSeen();miniStop();miniResume=false;frogReturnScreen=null;encounter=null;academy=null;practice=null;lessonResult=null;frogStage=0;healerStep=0;hidden=[];lastHint="";sel=null;feedback=null;submitted=false;
 const nickname=S.nickname,avatar=S.avatar,music=S.music,sfx=S.sfx,miniBalance=S.adventure.miniBalance,miniModes=S.adventure.miniModes;
 S={...initial(),nickname,avatar,music,sfx};state();S.adventure.miniBalance=miniBalance;S.adventure.miniModes=miniModes;avatarPick=S.avatar;save();go("choose")
}
showHelp=function(){help.innerHTML=`<div class="dialog-head"><h2>모험 안내</h2>${btn("닫기","close-help","light")}</div><ol><li>탐험가를 고르고 지도에서 섬을 탐험해요.</li><li>모르는 문제가 있거나 두 번 틀리면 음악학교에서 다시 배울 수 있어요. 설명을 읽으면 확인 문제 없이 바로 돌아가요.</li><li>5개 정답마다 두루마리, 10개 정답마다 돋보기를 얻어요. 가방에서 힌트를 확인하세요.</li><li>미니게임에서 두 번의 기회를 모두 놓치면 개구리가 돼요. 선생님을 찾아 대화하고 마음에 드는 음악 마법 물약을 고르면 원래 모습으로 돌아올 수 있어요. 개구리로 탐험 중에는 화면 상단의 ‘선생님 만나러 가기’ 버튼을 언제든 누를 수 있어요.</li><li>명예의 전당은 북쪽 황금 성전에서 누구나 관람할 수 있어요. 6개 섬과 별빛 성소를 완료하면 닉네임을 등록할 수 있어요. 기록을 보관하고 새로운 탐험을 시작하거나 진화와 희귀 몬스터에 더 도전할 수 있어요.</li></ol><p>같은 기기에서 이어서 탐험할 수 있어요.</p>`;help.showModal()};
const miniTitles=["빛나는 별의 숲","보물상자의 비밀","몬스터 기억 카드","폭풍 하늘길","보석 호수","달빛 미로","별비 받기","바위 언덕 달리기"];
const miniDescriptions=["반짝이는 별을 빠르게 찾아 터치해요.","빛나는 문양의 순서를 기억하고 그대로 터치해요.","카드를 뒤집어 같은 몬스터끼리 찾아요.","폭풍 구름을 피해 안전한 비행길을 선택해요.","보석이 황금 구역에 닿는 순간 낚아요.","빛의 발자국을 기억하고 같은 길을 따라가요.","내려오는 별과 같은 위치의 바구니를 터치해요.","바위가 초록색 점프 구역에 들어오면 뛰어넘어요."];
const miniIcons=["🌟","💎","🃏","🌪️","🎣","🌙","⭐","🐾"];
let frogStage=0,frogPlace=0,frogMessage="",healerStep=0;
function miniStop(){clearInterval(miniTimer);miniTimer=null}
function randTarget(prev,size){let n;do{n=Math.floor(Math.random()*size)}while(n===prev);return n}
function routePath(length){
 const steps=[-4,4,-1,1];
 for(let trial=0;trial<50;trial++){
  const path=[Math.floor(Math.random()*16)];
  while(path.length<length){
   const last=path.at(-1),choices=steps.map(d=>last+d).filter(n=>n>=0&&n<16&&!path.includes(n)&&Math.abs(n%4-last%4)+Math.abs(Math.floor(n/4)-Math.floor(last/4))===1);
   if(!choices.length)break;path.push(choices[Math.floor(Math.random()*choices.length)]);
  }if(path.length===length)return path;
 }return [0,1,5,6,10,11,15].slice(0,length)
}
function miniStart(retry=false){
 miniStop();miniResume=true;
 const a=S.adventure;if(isFrog()){frogStage=0;go("frog");return}
 if(!Array.isArray(a.miniBag)||!a.miniBag.length)a.miniBag=shuffle([0,1,2,3,4,5,6,7]);
 if(a.miniBag.length>1&&a.miniBag[0]===a.lastMini)[a.miniBag[0],a.miniBag[1]]=[a.miniBag[1],a.miniBag[0]];
 const type=retry&&encounter?encounter.type:a.miniBag.shift();a.lastMini=type;
 if(!retry){a.attacks++;a.nextAt=a.solved+nextEncounter();save()}
 const tier=Math.max(0,Math.min(5,Math.round(a.miniBalance+(a.miniModes[type]||0)))),ease=0,goal=5+tier,path=routePath(Math.min(7,4+tier));
 const pattern=[];while(pattern.length<Math.min(8,3+tier))pattern.push(randTarget(pattern.at(-1),4));
 encounter={type,step:0,goal,target:Math.floor(Math.random()*9),pattern,phase:"ready",start:0,showIndex:-1,deadline:0,path,pairs:shuffle([0,0,1,1,2,2,3,3,4,4,5,5]),open:[],matched:[],busy:false,fish:0,misses:0,tier,ease,message:"",lastTick:Date.now()};
 screen="mini";fx("attack");render();window.scrollTo(0,0)
}
function roundLength(e){
 if(e.type===2)return 46000-e.tier*4500;
 if(e.type===1||e.type===5)return 6800-e.tier*700;
 if(e.type===4||e.type===7)return 4500-e.tier*400;
 return Math.max(950,3600-e.tier*530);
}
function showBeat(e){return 890-e.tier*90}
function timingZone(e){const width=36-e.tier*4,center=e.type===7?61:52;return [center-width/2,center+width/2]}
function timingPeriod(e){return 2500-e.tier*200}

function beginRound(e,show=false){
 e.start=Date.now();e.lastTick=e.start;e.showIndex=-1;e.phase=show?"show":"play";e.deadline=e.start+(show?(e.type===1?e.pattern.length*showBeat(e):e.path.length*showBeat(e))+500:roundLength(e));e.fish=0
}
function miniBegin(){
 const e=encounter;if(!e||e.phase!=="ready")return;
 beginRound(e,e.type===1||e.type===5);render();miniStop();miniTimer=setInterval(()=>{
  if(encounter!==e||screen!=="mini"){miniStop();return}
  const now=Date.now(),delta=now-e.lastTick;e.lastTick=now;
  if(document.hidden){e.deadline+=delta;e.start+=delta;return}
  if(e.phase==="show"){
   const seq=e.type===1?e.pattern:e.path,j=Math.floor((now-e.start)/showBeat(e));
   if(j>=seq.length){beginRound(e);render();return}
   if(j!==e.showIndex){e.showIndex=j;render()}
  }else{
   if(e.type===4||e.type===7){const period=timingPeriod(e);e.fish=((now-e.start)%period)/period*100;const marker=document.querySelector(".fish-marker");if(marker)marker.style.left=e.fish+"%"}
   if(now>=e.deadline){miniWrong("시간이 다 됐어! 다시 집중해 보자.");return}
  }
  const clock=document.querySelector("#mini-clock"),gauge=document.querySelector(".round-gauge i");
  if(clock)clock.textContent=Math.max(0,Math.ceil((e.deadline-now)/1000))+"초";
  if(gauge)gauge.style.width=Math.min(100,Math.max(0,(e.deadline-now)/(e.deadline-e.start)*100))+"%";
 },70)
}
function miniGoal(e){return e.type===1?e.pattern.length:e.type===2?6:e.type===5?e.path.length:e.type===4||e.type===7?Math.max(4,e.goal-1):e.goal}
function miniShow(){
 const e=encounter;if(!e)return "";
 const t=e.type,goal=miniGoal(e),n=e.type===2?e.matched.length/2:e.step;
 if(e.phase==="ready")return `<main class="reveal-page encounter-intro"><div class="encounter-art">${monsterArt(region,0)}<span>${miniIcons[t]}</span></div><div class="clear-banner">돌발 모험</div><h1>${miniTitles[t]}</h1>${teacherTalk("앗, 신비한 음악 에너지가 나타났구나! "+miniDescriptions[t])}<div class="reveal-actions">${btn("도전 시작","miniBegin","primary")}${btn("탐험 계속하기","miniSkip","secondary")}</div></main>`;
 let cells="",zone=timingZone(e),zoneStyle="left:"+zone[0]+"%;width:"+(zone[1]-zone[0])+"%";
 if(t===4)cells=`<div class="fish-pond"><div class="pond-gem">💎</div><div class="fish-track"><i class="fish-zone" style="${zoneStyle}"></i><i class="fish-marker" style="left:${e.fish}%"></i></div>${btn("보석 낚기!","miniHit","primary",`data-i="0"`)}</div>`;
 else if(t===3){let safe=e.target%3;cells=`<div class="flight-scene"><div class="flight-clouds">☁️　☁️　☁️</div><div class="flight-lanes">${Array.from({length:3},(_,i)=>btn(i===safe?"🪽":"🌪️","miniHit","flight-lane "+(i===safe?"safe":"storm"),`data-i="${i}" aria-label="${i+1}번 비행길"`)).join("")}</div></div>`}
 else if(t===6)cells=`<div class="catch-scene"><div class="fall-stars">${Array.from({length:3},(_,i)=>`<div>${i===e.target%3?"⭐":""}</div>`).join("")}</div><div class="catch-baskets">${Array.from({length:3},(_,i)=>btn("🧺","miniHit","catch-basket",`data-i="${i}" aria-label="${i+1}번 바구니"`)).join("")}</div></div>`;
 else if(t===7)cells=`<div class="runner-scene"><div class="runner-track"><div class="runner-zone" style="${zoneStyle}"></div><i class="fish-marker runner-marker" style="left:${e.fish}%">🪨</i><div class="runner-hero">🐾</div></div>${btn("점프!","miniHit","primary",`data-i="0"`)}</div>`;
 else if(t===2)cells=`<div class="mini-grid pairs">${e.pairs.map((p,i)=>btn(e.open.includes(i)||e.matched.includes(i)?["🌿","💧","🔥","❄️","🌙","🌸"][p]:"✦","miniHit","mini-cell "+(e.matched.includes(i)?"used":""),`data-i="${i}" ${e.matched.includes(i)||e.busy||e.open.includes(i)?"disabled":""} aria-label="${i+1}번 카드"`)).join("")}</div>`;
 else if(t===1)cells=`<div class="mini-grid four">${["🌿","💧","🔥","❄️"].map((v,i)=>btn(v,"miniHit","mini-cell "+(e.phase==="show"&&e.pattern[e.showIndex]===i?"lit":""),`data-i="${i}" ${e.phase==="show"?"disabled":""}`)).join("")}</div>`;
 else if(t===5)cells=`<div class="mini-grid maze-grid">${Array.from({length:16},(_,i)=>btn(e.phase==="show"&&e.path[e.showIndex]===i?"✨":e.phase==="play"&&e.path.slice(0,e.step).includes(i)?"🐾":"·","miniHit","mini-cell "+(e.phase==="show"&&e.path[e.showIndex]===i?"lit":e.phase==="play"&&e.path.slice(0,e.step).includes(i)?"used":""),`data-i="${i}" ${e.phase==="show"?"disabled":""} aria-label="${i+1}번 발판"`)).join("")}</div>`;
 else cells=`<div class="mini-grid star-field">${Array.from({length:9},(_,i)=>btn(i===e.target?"🌟":"·","miniHit","mini-cell "+(i===e.target?"lit":""),`data-i="${i}" aria-label="${i+1}번 위치"`)).join("")}</div>`;
 return `<main class="reveal-page mini-page live-arena"><h1>${miniTitles[t]}</h1><p>${e.phase==="show"?"빛나는 순서를 잘 기억해요!":miniDescriptions[t]}</p><div class="mini-meta"><strong>${n}/${goal}</strong><span class="mini-hearts" aria-label="남은 기회 ${2-e.misses}회">${"♥".repeat(2-e.misses)}${"♡".repeat(e.misses)}</span><span id="mini-clock">${Math.ceil(Math.max(0,e.deadline-Date.now())/1000)}초</span></div><div class="mini-stars" aria-hidden="true">${Array.from({length:goal},(_,j)=>`<span class="${j<n?"collected":""}">${j<n?"★":"☆"}</span>`).join("")}</div><div class="round-gauge"><i></i></div>${cells}<p class="mini-message" role="status">${esc(e.message||"집중해요! 성공하면 골든 음표와 돋보기를 얻어요.")}</p>${btn("이번 미니게임 건너뛰기","miniSkip","secondary")}</main>`
}
function miniWrong(message){
 const e=encounter;if(!e||e.phase!=="play")return;e.misses++;e.message=message;fx("bad");
 if(e.misses>=2){miniFinish(false);return}
 if(e.type===1||e.type===5){e.step=0;beginRound(e,true)}
 else if(e.type===2){e.open=[];e.busy=false;beginRound(e)}
 else {if([0,3,6].includes(e.type))e.target=randTarget(e.target%(e.type===0?9:3),e.type===0?9:3);beginRound(e)}
 render()
}
function miniHit(i){
 const e=encounter;if(!e||e.phase!=="play"||e.busy)return;const t=e.type;
 if(Date.now()>=e.deadline){miniWrong("시간이 다 됐어!");return}
 if(t===2){
  if(e.open.includes(i)||e.matched.includes(i))return;e.open.push(i);
  if(e.open.length===2){const [a,b]=e.open;if(e.pairs[a]===e.pairs[b]){e.matched.push(a,b);e.open=[];e.message="짝을 찾았어요!";fx("good");if(e.matched.length===12)return miniFinish(true)}else{e.busy=true;setTimeout(()=>{if(encounter!==e||screen!=="mini")return;e.open=[];e.busy=false;render()},650)}}render();return
 }
 let ok=true;if(t===4||t===7){const [lo,hi]=timingZone(e);ok=e.fish>=lo&&e.fish<=hi;}
 else if(t===1)ok=i===e.pattern[e.step];
 else if(t===5)ok=i===e.path[e.step];
 else if(t===3||t===6)ok=i===e.target%3;
 else ok=i===e.target;
 if(!ok){miniWrong("아깝다! 한 번 더 기회가 있어.");return}
 e.step++;e.message=["멋진 솜씨야!","좋아, 집중!","잘했어!"][e.step%3];fx("tap");
 if(e.step>=miniGoal(e))return miniFinish(true);
 if([0,3,6].includes(t))e.target=randTarget(e.target%(t===0?9:3),t===0?9:3);
 beginRound(e);render()
}
function miniFinish(ok){
 miniStop();const x=S.adventure,mode=encounter?.type;const delta=ok?.55:-.55;x.miniBalance=Math.max(0,Math.min(5,x.miniBalance+delta));if(Number.isInteger(mode))x.miniModes[mode]=Math.max(-1.5,Math.min(1.5,(x.miniModes[mode]||0)+(ok?.45:-.45)));if(ok){x.wins++;x.failures=0;S.bag.lens++;fx("miniWin");screen="miniWin"}
 else{x.failures++;x.frog=true;frogReturnScreen=null;frogStage=0;frogMessage="";frogPlace=Math.floor(Math.random()*3);healerStep=0;fx("frog");screen="frog"}save();render();window.scrollTo(0,0)
}
function continueMini(){miniStop();if(frogReturnScreen){const destination=frogReturnScreen;frogReturnScreen=null;miniResume=false;go(destination);return}if(miniResume){miniResume=false;screen="question";core.next()}else go("map")}
const frogPlaces=[{name:"별빛 도서관",icon:"📚",clue:"책장마다 음악 이야기와 악보가 가득한 곳"},{name:"음악 정원",icon:"🌷",clue:"꽃과 나무 사이로 맑은 새소리가 들리는 곳"},{name:"달빛 연못",icon:"🌙",clue:"달이 물에 비치고 작은 개구리가 노래하는 곳"}];
function frogPage(){
 if(!isFrog())return `<main class="reveal-page">${teacherTalk("이미 원래 모습이구나. 언제든 다시 놀러 오렴!")}${btn("돌아가기","miniContinue","primary")}</main>`;
 if(frogStage===0)return `<main class="reveal-page frog-page transformation"><div class="magic-vortex"></div><div class="transform-sparks">✦　♪　✧</div><h1>앗! 개구리 변신!</h1><div class="transform-stage">${avatarArt(S.avatar,"transform-human")}<span class="transform-flash">✦</span><img src="assets/frog-wizard.webp" alt="개구리로 변신한 탐험가" class="transform-frog"></div><p>“개굴개굴! 내 모습이 바뀌었어!”</p><p>음악 미션의 성과는 그대로예요. 서미현 선생님을 찾아가요.</p>${btn("선생님 찾으러 가기","frogSearch","primary")}${btn("개구리로 탐험 계속하기","frogRest","secondary")}</main>`;
 if(frogStage===1)return `<main class="reveal-page frog-search"><h1>선생님의 발자취</h1><div class="search-stage"><img src="assets/frog-wizard.webp" alt="개구리 탐험가"><div class="clue-scroll"><strong>빛나는 두루마리</strong><p>“${frogPlaces[frogPlace].clue}에서 기다리고 있단다.”</p></div></div><div class="frog-places">${frogPlaces.map((p,i)=>btn(`<span>${p.icon}</span><b>${p.name}</b>`,"frogLocate","frog-place",`data-i="${i}"`)).join("")}</div><p role="status">${esc(frogMessage)}</p>${btn("개구리로 탐험 계속하기","frogRest","secondary")}</main>`;
 if(frogStage===3)return `<main class="reveal-page potion-page"><h1>음악 마법 공방</h1><div class="healing-pictures">${teacherPose(1,"healer-pose")}<img src="assets/frog-wizard.webp" alt="개구리 탐험가"></div>${teacherTalk("마음에 드는 음악 물약을 골라 보렴! 세 가지 모두 마법을 풀어 준단다.","",1)}<div class="potion-grid">${curePotions.map((p,i)=>btn(`<span class="potion-bottle" style="--potion:${p.color}"><i></i><b>♪</b></span><strong>${p.name}</strong><small>${p.desc}</small>`,"potionChoose","potion-choice",`data-i="${i}"`)).join("")}</div>${S.adventure.cureCount?btn("이번에는 바로 마법 풀기","cureSkip","secondary"):""}${btn("개구리로 탐험 계속하기","frogRest","secondary")}</main>`;
 if(frogStage===4){const p=curePotions[curePick];return `<main class="reveal-page potion-page magic-cure" style="--potion:${p.color}"><h1>${p.name}의 마법!</h1><div class="cure-stage">${teacherPose(1,"cure-conductor")}<div class="cure-orbit" aria-hidden="true">${["♪","♫","✦","♩","✧","♪","♫","✦"].map((x,i)=>`<i style="--i:${i}">${x}</i>`).join("")}</div><img src="assets/frog-wizard.webp" alt="" class="cure-frog">${avatarArt(S.avatar,"cure-human")}<span class="cure-flash">✦</span></div>${teacherTalk("하나, 둘, 셋! 음악의 힘으로 네 모습을 되찾자!","",4)}${btn("마법의 선물 열기","cureFinish","primary")}</main>`}
 const lines=["어머! 개구리 친구가 찾아왔네. 무슨 일이 있었니?","그랬구나. 미니게임에서 실수해도 괜찮아. 네가 배운 음악과 모험은 사라지지 않는단다.","우리 함께 음악 마법을 써 보자. 네가 가장 마음에 드는 물약을 골라도 좋단다!"];
 const replies=["개굴개굴! 모험 중에 개구리로 변했어요.","다행이에요! 다시 탐험하고 싶어요.","고맙습니다, 선생님!"];
 return `<main class="reveal-page healer-meeting"><h1>서미현 선생님을 만났어요!</h1><div class="healing-pictures">${teacherPose(healerStep===0?2:healerStep===1?0:3,"healer-pose")}<img src="assets/frog-wizard.webp" alt="개구리 탐험가"></div>${teacherTalk(lines[healerStep])}<div class="player-dialogue"><strong>${esc(S.nickname||"탐험가")}</strong><p>“${replies[healerStep]}”</p></div>${btn(healerStep===2?"마법 공방으로 가기":"대답하기","healerTalk","primary")}${S.bag.pouch?btn("음악주머니 사용","healPouch","secondary"):""}${btn("개구리로 탐험 계속하기","frogRest","secondary")}</main>`
}
function frogSearch(){frogStage=1;frogPlace=Math.floor(Math.random()*3);frogMessage="";render()}
function visitTeacher(){if(!isFrog()||["home","frog","heal","healed","mini"].includes(screen))return;frogReturnScreen=screen;miniResume=false;frogStage=1;frogPlace=Math.floor(Math.random()*3);frogMessage="";healerStep=0;go("frog")}
function frogLocate(i){if(frogStage!==1)return;if(i===frogPlace){frogStage=2;healerStep=0;fx("teacher")}else{frogMessage="여기는 아니야. 두루마리의 단서를 다시 읽어 보자."}render()}
const curePotions=[{name:"햇살의 선율",desc:"따뜻한 피아노 소리",color:"#ff725a"},{name:"달빛의 화음",desc:"맑은 종소리",color:"#58bcff"},{name:"숲의 리듬",desc:"싱그러운 숲의 음악",color:"#61db85"}];
let curePick=0,cureGift="";
function healerTalk(){if(frogStage!==2||!isFrog())return;if(healerStep<2){healerStep++;render()}else{frogStage=3;render()}}
function cureChoose(i){if(frogStage!==3||!isFrog()||!curePotions[i])return;curePick=i;frogStage=4;fx(["potionRed","potionBlue","potionGreen"][i]);render()}
function cureIsland(){return kind==="region"||kind==="evo"?String(region):kind==="final"?"final":"rare"}

function healStart(){frogSearch()}
function healPage(){return frogPage()}
function healed(){if(!isFrog())return;S.adventure.frog=false;S.adventure.failures=0;S.adventure.cureCount=(S.adventure.cureCount||0)+1;S.adventure.cureRewards??={};cureGift="마법의 힘으로 회복했어요!";const island=cureIsland();if(!S.adventure.cureRewards[island]){S.adventure.cureRewards[island]=true;const gifts=[["pouch","치유의 음악주머니 +1"],["scroll","지혜의 두루마리 +1"],["lens","음악 돋보기 +1"]];const gift=gifts[Math.floor(Math.random()*gifts.length)];S.bag[gift[0]]++;cureGift=gift[1]}save();fx("heal");go("healed")}
function healAnswer(){healerTalk()}
function adventureResult(){
 const won=screen==="miniWin";
 if(screen==="healed")return `<main class="reveal-page gift-page island-clear">${confetti()}<h1>원래 모습으로 돌아왔어요!</h1><div class="gift-stage">${teacherPose(4,"gift-teacher-pose")}<div class="gift-pouch"><div class="gift-bag">🎵</div><b>${esc(cureGift)}</b></div>${explorerArt("gift-explorer")}</div>${teacherTalk("잘 돌아왔구나! 네가 배운 음악은 그대로란다. 반짝이는 문을 지나 다시 모험을 떠나렴!")}${btn("빛나는 문으로 돌아가기","miniContinue","primary")}</main>`;
 return `<main class="reveal-page adventure-result">${won?confetti():""}<div class="big-note">${won?"♪":"🌪️"}</div><h1>${won?"보너스 미션 성공!":"괜찮아요, 다시 도전!"}</h1><div class="island-reward">${won?"골든 음표 +1 · 음악 돋보기 +1":"음악 미션은 그대로예요."}</div>${teacherTalk(won?"정말 멋진 도전이었어! 이 선물을 가방에 넣고 모험을 계속하렴.":"실수해도 괜찮아. 다시 도전할 수 있단다.")}${won?"":btn("다시 도전","miniRetry","primary")}${btn("모험 계속하기","miniContinue",won?"primary":"secondary")}</main>`
}
go=function(s){if(["frog","heal","healed"].includes(screen)&&!["frog","heal","healed"].includes(s)){frogReturnScreen=null;miniResume=false;}if(screen==="mini"&&s!=="mini")miniStop();core.go(s);if(s==="hall")sharedHallOpen()};
render=function(){state();let m={choose:chooseAvatar,editProfile:chooseAvatar,school:schoolPage,lesson:lessonPage,lessonDone,practice:practicePage,bag:bagPage,notebook,mini:miniShow,frog:frogPage,heal:healPage,miniWin:adventureResult,miniLose:adventureResult,healed:adventureResult};
 if(m[screen]){app.classList.remove("title-mode");app.innerHTML=header()+m[screen]()+'<footer>풍향섬 · MONSTER ISLAND</footer>';return}core.render()};
document.addEventListener("click",e=>{
 let b=e.target.closest("[data-act]");if(!b||b.disabled)return;let a=b.dataset.act,i=Number(b.dataset.i),c=b.dataset.c;
 const intercept=["newStart","avatar","beginAdventure","profile","editProfile","saveProfile","cancelProfile","returnProfile","school","resumeSchool","lesson","lessonDirect","lessonQuiz","lessonAnswer","lessonNext","lessonReturn","freePractice","practiceAnswer","learnThis","scrollHint","lensHint","bag","notebook","returnBook","miniBegin","miniHit","miniSkip","miniContinue","miniRetry","healStart","healAnswer","healPouch","frogRest","frogVisit","frogSearch","frogLocate","healerTalk","potionChoose","cureFinish","cureSkip","hall","hallNewAdventure"];
 if(screen==="mini"&&!["miniBegin","miniHit","miniSkip","music","sfx"].includes(a)){e.stopImmediatePropagation();return}
 if(!intercept.includes(a))return;e.stopImmediatePropagation();audioStart();state();
 if(a==="newStart"){if(S.started){if(state().pending)resumeLesson();else go("map")}else{avatarPick=S.avatar;go("choose")}}
 if(a==="profile"&&S.started){if(screen!=="profile"&&screen!=="editProfile"){returnFromProfile=screen;go("profile")}}
 if(a==="editProfile"&&screen==="profile"){avatarPick=S.avatar;go("editProfile")}
 if(a==="cancelProfile"&&screen==="editProfile"){avatarPick=S.avatar;go("profile")}
 if(a==="returnProfile"){go(["profile","editProfile","choose","home"].includes(returnFromProfile)?"map":returnFromProfile)}
 if(a==="saveProfile"&&screen==="editProfile"){let input=document.querySelector("#explorer-name"),n=input.value.trim().slice(0,20);if(!n){document.querySelector("#name-error").textContent="별명을 입력해 주세요.";input.focus();return}S.nickname=n;S.avatar=avatarPick;save();go("profile")}
 if(a==="avatar"&&(screen==="choose"||screen==="editProfile")&&Number.isInteger(i)&&i>=0&&i<avatarNames.length){let n=document.querySelector("#explorer-name")?.value||"";avatarPick=i;render();document.querySelector("#explorer-name").value=n}
 if(a==="beginAdventure"){let input=document.querySelector("#explorer-name"),n=input.value.trim().slice(0,20);if(!n){document.querySelector("#name-error").textContent="별명을 입력해 주세요.";input.focus();return}S.nickname=n;S.avatar=avatarPick;S.started=true;save();go("map")}
 if(a==="school")go("school");if(a==="resumeSchool")resumeLesson();if(a==="lesson")startLesson(c);
 if(a==="learnThis"){setPending(questionObj());startLesson(questionObj().concept,true)}
 if(a==="lessonDirect")lessonDirect();if(a==="lessonQuiz"){academy.phase="quiz";render()}if(a==="lessonAnswer")lessonAnswer(i);if(a==="lessonNext")lessonNext();if(a==="lessonReturn")lessonReturn();
 if(a==="freePractice")practicePick();
 if(a==="practiceAnswer"&&practice.answer===null){let q=practice.q;practice.answer=i;mark(q,i===q.a,i===q.a);if(i===q.a){S.adventure.practiceCount=(S.adventure.practiceCount||0)+1;if(S.adventure.practiceCount%5===0)S.bag.scroll++}else if(state().errors[q.concept]>=2){save();startLesson(q.concept,false);return}save();render()}
 if(a==="scrollHint"&&S.bag.scroll>0&&!submitted){S.bag.scroll--;lastHint=LESSONS[questionObj().concept].facts.join(" ");save();render()}
 if(a==="lensHint"&&S.bag.lens>0&&!submitted&&!hidden.length){let q=questionObj();let wrong=q.opts.findIndex((_,j)=>j!==q.a);hidden=[wrong];if(sel===wrong)sel=null;S.bag.lens--;save();render()}
 if(a==="bag"||a==="notebook"){returnFromBook=screen;go(a)}if(a==="returnBook")go(["bag","notebook","home"].includes(returnFromBook)?"map":returnFromBook);
 if(a==="miniBegin")miniBegin();if(a==="miniHit")miniHit(i);if(a==="miniSkip"||a==="miniContinue")continueMini();if(a==="miniRetry")miniStart(true);if(a==="healStart")healStart();if(a==="healAnswer")healAnswer(i);if(a==="healPouch"&&isFrog()&&S.bag.pouch>0){S.bag.pouch--;S.adventure.frog=false;S.adventure.failures=0;save();continueMini()}
 if(a==="frogSearch")frogSearch();if(a==="frogLocate")frogLocate(i);if(a==="healerTalk")healerTalk();if(a==="potionChoose")cureChoose(i);if(a==="cureFinish"&&frogStage===4)healed();if(a==="cureSkip"&&frogStage===3&&S.adventure.cureCount)healed();if(a==="frogRest")continueMini();if(a==="frogVisit")visitTeacher();if(a==="hall"&&hallAvailable())go("hall");if(a==="hallNewAdventure")hallNewAdventure();
},true);
document.addEventListener("keydown",e=>{if((screen==="choose"||screen==="editProfile")&&e.key==="Enter"&&e.target.id==="explorer-name"&&!e.isComposing){e.preventDefault();document.querySelector(screen==="editProfile"?'[data-act="saveProfile"]':'[data-act="beginAdventure"]')?.click()}});
render();
