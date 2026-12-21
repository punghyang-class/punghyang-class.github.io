'use strict';
// Six skill games with a persisted, shuffled rotation. No quiz answers determine these battles.
const baseV2=expansionDefaults, actionV2=action, dialogV2=renderDialog, goV2=go, checkV2=check, trialV2=trialConfig, hallV2=hall, teacherV2=teacher, nextQV2=nextQ, chooseStudyV2=chooseStudy;
const MODES=[
 {name:'불꽃 회랑',sub:'불꽃이 쏟아지는 복도를 통과하세요.',rule:'불길이 닿기 전에 안전한 통로로 이동하세요. 불꽃이 없는 통로는 매번 바뀝니다.',icon:'🔥',accent:'#ff784d'},
 {name:'수정 파편 제거',sub:'필요한 수정만 빠르게 찾아야 합니다.',rule:'제시된 문양과 같은 수정들을 모두 터치하세요. 다른 수정을 누르거나 시간이 끝나면 피격됩니다.',icon:'💎',accent:'#82e5f4'},
 {name:'서리 골렘의 갑옷',sub:'얼음의 약점을 연달아 깨뜨리세요.',rule:'갈라진 얼음에 손가락으로 빠르게 두 번 터치! 균열이 이동하면 계속 찾아 부수세요.',icon:'❄️',accent:'#a8e6ff'},
 {name:'폭풍의 방패',sub:'번개보다 빠르게 방어하세요.',rule:'화살표가 가리키는 방향으로 방패를 들어 번개를 막으세요. 제한 시간 안에 방향을 선택하세요.',icon:'⚡',accent:'#f3d17d'},
 {name:'고대 룬의 기억',sub:'숲의 수호자가 보여 준 룬을 기억하세요.',rule:'룬이 차례대로 빛납니다. 빛이 꺼지면 같은 순서로 문양을 터치하세요.',icon:'🌿',accent:'#a2e5a1'},
 {name:'별빛 봉인진',sub:'별빛이 마법진과 겹쳐지는 순간을 노리세요.',rule:'움직이는 별빛이 밝은 금색 봉인 구간에 들어오는 순간 봉인 버튼을 터치하세요.',icon:'🌟',accent:'#c4a3ff'}
];
const RUNES=['✦','☾','◆','✿','☀','♜'],DIR=['↑','→','↓','←'],POTIONS=[{name:'달빛 꽃잎',icon:'🌙'},{name:'별빛 가루',icon:'✨'},{name:'맑은 샘물',icon:'💧'},{name:'불꽃 고추',icon:'🌶️'},{name:'검은 깃털',icon:'🪶'}];
const CURSE_LIMIT=2;
let arenaClock=null, pendingFrogPopup=false;
function arenaDefaults(s){baseV2(s);if(!s)return;let x=s.rpg;x.miniBag??=[];x.lastMiniMode??=-1;x.miniFailures??=0;x.miniEase??=0;x.miniModeEase??=Array(6).fill(0);x.teacherFound??=false;x.happyFrog??=false;x.potionProgress??=0;x.potionMessage??='';x.lessonVersion??=0;
 if(x.lessonVersion<3){ // changed questions retain all unrelated achievements and preserve in-progress combat.
  x.lessonVersion=3;let changed=i=>QUESTIONS[i]?.revised===true;
  x.covered=x.covered.filter(i=>!changed(i));s.questionUsed=(s.questionUsed||[]).filter(i=>!changed(i));x.studyUsed=x.studyUsed.filter(i=>!changed(i));for(let i of Object.keys(x.wrong))if(changed(Number(i)))delete x.wrong[i];
  if(s.battle && !s.battle.answered && s.battle.hits < s.battle.goal && !s.clears[s.battle.room]){let b=s.battle,inc=[4,4,4,5,5,6][b.room];if(inc){b.goal+=inc;let bonus=inc*(28+b.room*3);b.max+=bonus;b.hp+=bonus}}
  if(s.battle&&changed(s.battle.q)&&!s.battle.answered){let b=s.battle;b.answer=null;b.order=[];b.input='';b.feedback=null;b.owlEliminated=[];b.owlUsed=false;b.supportUsed={};b.supportText='';b.guard=false}
  if(x.study&&changed(x.study.i)&&!x.study.done)x.study=null;
 }
 if(x.mini&&!Number.isInteger(x.mini.mode)){let m=x.mini;m.mode=m.id%6;m.tier=miniTier(s);m.phase='ready';if(m.status==='play')m.status='ready';x.lastMiniMode=m.mode}
 if(x.mini&&['ready','play'].includes(x.mini.status)&&x.mini.misses>=CURSE_LIMIT)x.mini.misses=CURSE_LIMIT-1;
 if(x.mini&&x.mini.balanceVersion!==2){let m=x.mini;m.balanceVersion=2;m.ease=miniEaseFor(x,m.mode);if(m.status==='play'||m.status==='ready'){m.goal=Math.max(m.hits+1,miniGoal(m.tier,m.ease));m.status='ready';m.phase='ready';m.message='균형 조정 완료! 이어서 도전하세요.'}}
}
expansionDefaults=arenaDefaults;arenaDefaults(S);if(S)save();
function miniTier(s=S){let x=s.rpg;return Math.min(5,Math.floor((x.encounters||0)/5)+Math.floor(((x.season||1)-1)/2)+Math.floor((1+Math.floor(s.correct/8))/15))}
function nextMode(x){if(!x.miniBag.length){x.miniBag=shuffle([0,1,2,3,4,5]);if(x.miniBag[0]===x.lastMiniMode)[x.miniBag[0],x.miniBag[1]]=[x.miniBag[1],x.miniBag[0]]}let n=x.miniBag.shift();if(n===x.lastMiniMode&&x.miniBag.length){x.miniBag.push(n);n=x.miniBag.shift()}x.lastMiniMode=n;return n}
function clampMini(v,min,max){return Math.max(min,Math.min(max,v))}
function miniEaseFor(x,mode){return clampMini((x.miniEase||0)*.65+(x.miniModeEase?.[mode]||0)*.35,-1.6,2)}
function miniGoal(t,ease){return ease>.85?4:(ease<-.7&&t>=2?6:5)}
// Performance adjustment: when the success rate is 56%, the expected adjustment is almost zero.
function adjustMiniBalance(x,m,won){let delta=won?-.28:.36;x.miniEase=clampMini((x.miniEase||0)+delta,-1.6,2);x.miniModeEase[m.mode]=clampMini((x.miniModeEase[m.mode]||0)+delta*1.3,-1.6,2)}
function newRound(m){let t=m.tier,m0=m.mode,ease=clampMini((m.ease||0)+m.misses*.18,-1.6,2),scale=1+ease*.19;m.phase='input';m.cueIndex=0;m.progress=0;m.input=[];m.selected=[];m.prompt='';m.stepKey=(m.stepKey||0)+1;
 if(m0===0){m.laneCount=t>=4&&ease<0?5:4;m.safeLane=Math.floor(Math.random()*m.laneCount);m.playerLane=shuffle(Array.from({length:m.laneCount},(_,i)=>i).filter(i=>i!==m.safeLane))[0];m.duration=Math.round(Math.max(1500,(2500-t*100)*scale))}
 if(m0===1){m.targetRune=Math.floor(Math.random()*RUNES.length);m.count=t>=4&&ease<.2?3:2;let a=Array.from({length:12},(_,i)=>i);m.crystals=Array(12).fill(0);let good=shuffle(a).slice(0,m.count);for(let i of a)m.crystals[i]=good.includes(i)?m.targetRune:shuffle([0,1,2,3,4,5].filter(v=>v!==m.targetRune))[0];m.duration=Math.round(Math.max(3000,(4600-t*160)*scale))}
 if(m0===2){m.crack=Math.floor(Math.random()*6);m.crackTaps=0;m.wallBroken=[];m.count=t>=4&&ease<0?3:2;m.duration=Math.round(Math.max(3400,(5400-t*150)*scale))}
 if(m0===3){m.direction=Math.floor(Math.random()*4);m.duration=Math.round(Math.max(1400,(2300-t*85)*scale))}
 if(m0===4){let len=ease>.7?2:(t>=3&&ease<0?4:3);m.sequence=[];for(let n=0;n<len;n++){let prev=m.sequence.at(-1);m.sequence.push(shuffle([0,1,2,3,4,5].filter(i=>i!==prev))[0])}m.phase='show';m.duration=Math.round(Math.max(650,(1000-t*35)*scale))}
 if(m0===5){m.zoneWidth=clampMini(34-t*1.2+ease*5,23,45);m.zone=Math.round(m.zoneWidth/2+4+Math.random()*(92-m.zoneWidth));m.cycle=Math.round(Math.max(1150,(1850-t*70)*scale));m.duration=Math.round(Math.max(3900,(5500-t*130)*scale))}
 m.remaining=m.duration}
function phaseKey(m){return [m.mode,m.round,m.stepKey,m.phase,m.cueIndex].join(':')}
function nowMini(){return Date.now()}
function remainingMini(m){return arenaClock&&arenaClock.key===phaseKey(m)?Math.max(0,arenaClock.deadline-nowMini()):Math.max(0,m.remaining??m.duration??0)}
function stopArena(pause){let m=S?.rpg?.mini;if(arenaClock){if(pause&&m&&m.status==='play'&&arenaClock.key===phaseKey(m)){m.remaining=remainingMini(m);save()}clearTimeout(arenaClock.timer);arenaClock=null}if(miniTimer!==null){clearTimeout(miniTimer);miniTimer=null}}
cancelMiniTimer=function(){stopArena(true)}
function paintArenaClock(m){let rem=remainingMini(m),passed=Math.max(0,m.duration-rem);let fill=$('.rot-time i');if(fill?.style){fill.style.animation='none';fill.style.width=(100*rem/m.duration)+'%';void fill.offsetWidth;fill.style.animation='rot-countdown '+rem+'ms linear forwards'}
 let cursor=$('.seal-cursor');if(cursor?.style){cursor.style.animation='none';void cursor.offsetWidth;cursor.style.animation='seal-sweep '+m.cycle+'ms linear -'+passed+'ms infinite alternate'}}
startMiniTimer=function(){let m=S?.rpg?.mini;if(screen!=='ambush'||!m||m.status!=='play'||document.hidden){stopArena(true);return}
 if(!arenaClock||arenaClock.key!==phaseKey(m)){stopArena(false);let rem=Math.max(1,m.remaining??m.duration);arenaClock={key:phaseKey(m),deadline:nowMini()+rem};arenaClock.timer=setTimeout(()=>expireRound(),rem)}
 paintArenaClock(m)}
function expireRound(){let m=S?.rpg?.mini;if(!m||m.status!=='play'||screen!=='ambush')return;stopArena(false);
 if(m.mode===4&&m.phase==='show'){m.cueIndex++;if(m.cueIndex>=m.sequence.length){m.phase='input';m.duration=Math.round(Math.max(3400,(2700+m.sequence.length*850-m.tier*90)*(1+clampMini((m.ease||0)+m.misses*.18,-1.6,2)*.19)))}m.remaining=m.duration;save();render();return}
 endRound(m.mode===0&&m.playerLane===m.safeLane,m.mode===0?'불꽃이 통로를 휩쓸었어요!':'시간이 끝났어요!')}
function endRound(ok,error='잘못된 마법을 사용했어요!'){let x=S.rpg,m=x.mini;if(!m||m.status!=='play')return;stopArena(false);m.round++;if(ok){m.hits++;m.message=['회피 성공!','수정 제거 성공!','얼음 갑옷 파괴!','번개 방어 성공!','룬의 순서를 기억했어요!','별빛 봉인 성공!'][m.mode]}else{m.misses++;m.message=error;let damage=Math.max(9,19+m.tier*2-ITEMS.robe[S.equip.robe].power-x.upgrades.robe);S.hp=Math.max(1,S.hp-damage)}
 if(m.misses>=CURSE_LIMIT){m.status='frog';adjustMiniBalance(x,m,false);x.miniFailures++;x.frog=true;x.happyFrog=false;x.teacherSpot=Math.floor(Math.random()*teacherPlaces.length);x.searched=[];x.teacherFound=false;x.potionProgress=0;x.potionMessage='';delete x.healingWords;delete x.healerIntro;pendingFrogPopup=true;dialog='frogExplain'}
 else if(m.hits>=m.goal){m.status='win';adjustMiniBalance(x,m,true);let id=m.id;x.ambushWins[id]++;S.coins+=35+m.tier*7+Math.min(40,level());S.hp=Math.min(100,S.hp+10);xpDaily('mini');if(x.ambushWins[id]%5===0){x.rare++;S.coins+=70;m.rare=true}}
 else newRound(m);
 save();render()}
miniStep=function(ok){endRound(ok)}
newAmbush=function(back){arenaDefaults(S);let x=S.rpg;if(x.frog){go('teacher');return}if(x.hospital){go('hospital');return}
 if(!x.mini){let mode=nextMode(x),tier=miniTier(S);let ease=miniEaseFor(x,mode);x.mini={id:mode,mode,tier,ease,balanceVersion:2,goal:miniGoal(tier,ease),back,round:0,hits:0,misses:0,status:'ready',phase:'ready',message:''};x.encounters++;if(!x.seen.includes(mode))x.seen.push(mode);save()}go('ambush')}
function runeButton(i,cls,label,act='arenaTap',disabled=false){return button(label,act,'arena-cell '+cls,'data-i="'+i+'" '+(disabled?'disabled':'')+' aria-label="'+esc(label)+'"')}
function arenaControls(m){let mode=m.mode,head='',body='';switch(mode){
 case 0:head='🔥 불꽃이 떨어지기 전에 빈 통로로 이동!';body='<div class="flame-lanes" style="--lanes:'+m.laneCount+'">'+Array.from({length:m.laneCount},(_,i)=>button('<span class="lane-hazard">'+(i===m.safeLane?'✧':'🔥')+'</span><span class="lane-player">'+(i===m.playerLane?'🧙':'　')+'</span><span>'+(i===m.safeLane?'안전':'불꽃')+'</span>','arenaTap','flame-lane '+(i===m.safeLane?'safe':'danger-lane')+' '+(i===m.playerLane?'player':''),'data-i="'+i+'"')).join('')+'</div>';break;
 case 1:head='💎 같은 룬 '+RUNES[m.targetRune]+' · '+m.selected.length+'/'+m.count+'개';body='<div class="rune-grid crystals">'+m.crystals.map((v,i)=>runeButton(i,'crystal '+(m.selected.includes(i)?'collected':''),m.selected.includes(i)?'✓':RUNES[v],'arenaTap',m.selected.includes(i))).join('')+'</div>';break;
 case 2:head='❄️ 균열을 두 번씩 터치 · '+m.wallBroken.length+'/'+m.count+'개 파괴';body='<div class="ice-grid">'+Array.from({length:6},(_,i)=>runeButton(i,(m.crack===i?'cracking':'')+' '+(m.wallBroken.includes(i)?'shattered':''),m.wallBroken.includes(i)?'✧':m.crack===i?(m.crackTaps?'✷':'⚡'):'❄️','arenaTap',m.wallBroken.includes(i))).join('')+'</div>';break;
 case 3:head='⚡ '+DIR[m.direction]+' 방향의 번개를 막으세요!';body='<div class="thunder-orb"><span>'+DIR[m.direction]+'</span></div><div class="direction-grid">'+DIR.map((d,i)=>runeButton(i,'shield-cell','🛡 '+d)).join('')+'</div>';break;
 case 4:head=m.phase==='show'?'🌿 문양을 기억하세요 · '+(m.cueIndex+1)+'/'+m.sequence.length:'🌿 같은 순서로 터치 · '+m.input.length+'/'+m.sequence.length;body='<div class="memory-progress">'+m.sequence.map((v,i)=>'<span class="'+(m.phase==='show'&&m.cueIndex===i?'active':m.phase==='input'&&i<m.input.length?'done':'')+'">'+(m.phase==='input'&&i<m.input.length?'✓':'•')+'</span>').join('')+'</div><div class="memory-grid">'+RUNES.map((r,i)=>runeButton(i,'memory-cell '+(m.phase==='show'&&m.sequence[m.cueIndex]===i?'lit':''),r,'arenaTap',m.phase==='show')).join('')+'</div>';break;
 case 5:head='🌟 별빛이 금색 영역과 겹칠 순간에 봉인!';body='<div class="seal-track"><span class="seal-zone" style="left:'+(m.zone-m.zoneWidth/2)+'%;width:'+m.zoneWidth+'%"></span><span class="seal-cursor">✦</span></div>'+button('✦ 봉인하기','arenaTap','primary seal-button','data-i="0"');break}
 return '<div class="rot-play"><div class="rot-prompt" role="status">'+head+'</div><div class="rot-time"><i></i></div>'+body+'<p class="mini-message" role="status">'+esc(m.message||'집중하세요!')+'</p></div>'}
function arenaPage(){let m=S.rpg.mini;if(!m)return '<div class="content">'+pageTop('마법학교','실습 도중 몬스터가 나타날 수 있어요.')+button('학교로 돌아가기','hall','primary')+'</div>';let mode=MODES[m.mode],enemy=ambushTypes[m.id],end=['win','frog','lost'].includes(m.status);return '<div class="content ambush-page rotation-page" style="--trial-color:'+mode.accent+'">'+pageTop('돌발 몬스터 습격!',mode.name+' · '+enemy.name)+'<section class="panel ambush-panel rotation-panel"><div class="ambush-head">'+sprite(enemy.art,enemy.name)+'<div><div class="rot-meta"><span class="pill">난이도 '+['도전','상급','극한','수호자','전설','신화'][m.tier]+'</span><span class="pill">'+mode.icon+' '+mode.name+'</span></div><h2>'+enemy.name+'</h2><div class="stat-label"><strong>성공 '+m.hits+'/'+m.goal+'</strong><span>피격 '+Math.min(m.misses,CURSE_LIMIT)+'/'+CURSE_LIMIT+'</span></div>'+meter(m.hits,m.goal,'goldbar')+'<div class="hit-heart" aria-label="남은 방어 기회 '+(Math.max(0,CURSE_LIMIT-m.misses))+'회">'+[0,1].map(i=>'<span class="'+(i<m.misses?'spent':'')+'">♥</span>').join('')+' <small>체력 '+S.hp+'/100</small></div></div></div>'+(end?'<div class="ambush-result"><div class="result-icon">'+(m.status==='win'?'🏆':m.status==='frog'?frogArt('ambush-frog'):'❤️')+'</div><h2>'+(m.status==='win'?'몬스터를 물리쳤어요!':m.status==='frog'?'패배 · 개구리 저주!':'보건실에서 회복하세요.')+'</h2><p>'+(m.status==='win'?'골드 보상 획득!'+(m.rare?' 희귀 별의 결정 +1':''):m.status==='frog'?'마법 공격을 두 번 받아 개구리로 변했어요. 몬스터 도전이 잠겼습니다.':'획득한 성장 기록은 유지돼요.')+'</p>'+(m.status==='frog'?'<div class="frog-actions">'+button('서미현 선생님 찾기','ambushFinish','primary wide')+button('도서관 퀴즈 먼저 하기','frogLibrary','secondary wide')+'</div>':button(m.status==='win'?'모험 계속하기':'보건실로 이동','ambushFinish','primary wide'))+'</div>':m.status==='ready'?'<div class="ambush-result"><h2>'+mode.icon+' '+mode.name+'</h2><p>'+mode.rule+'</p><p class="gold">'+m.goal+'회 성공하면 승리 · 2회 실패하면 개구리 저주</p>'+button('대결 시작','miniStart','primary wide')+'</div>':arenaControls(m))+'</section></div>'}
function arenaTap(i){let m=S.rpg.mini;if(!m||m.status!=='play'||screen!=='ambush'||m.phase!=='input')return;if(remainingMini(m)<=0){expireRound();return}
 switch(m.mode){
 case 0:if(i<m.laneCount){m.playerLane=i;save();render()}return;
 case 1:if(m.selected.includes(i))return;if(m.crystals[i]!==m.targetRune){endRound(false,'다른 룬의 수정에 닿았어요!');return}m.selected.push(i);if(m.selected.length===m.count){endRound(true);return}break;
 case 2:if(m.wallBroken.includes(i))return;if(i!==m.crack){endRound(false,'단단한 얼음에 부딪혔어요!');return}m.crackTaps++;if(m.crackTaps===2){m.wallBroken.push(i);if(m.wallBroken.length===m.count){endRound(true);return}m.crack=shuffle([0,1,2,3,4,5].filter(v=>!m.wallBroken.includes(v)))[0];m.crackTaps=0}break;
 case 3:endRound(i===m.direction,'방패 방향이 틀렸어요!');return;
 case 4:if(m.sequence[m.input.length]!==i){endRound(false,'룬의 순서가 틀렸어요!');return}m.input.push(i);if(m.input.length===m.sequence.length){endRound(true);return}break;
 case 5:{let elapsed=m.duration-remainingMini(m),p=(elapsed/m.cycle)%2;let pos=(p<=1?p:2-p)*100;endRound(Math.abs(pos-m.zone)<=m.zoneWidth/2+3,'별빛이 봉인진 밖에 있었어요!');return}
 }m.remaining=remainingMini(m);save();render()}
const HEALING_WORD_BANK=[
 ['계절',[['봄','spring'],['여름','summer'],['가을','fall'],['겨울','winter'],['일년','year'],['계절','season']]],
 ['과일',[['사과','apple'],['바나나','banana'],['포도','grape'],['복숭아','peach'],['딸기','strawberry'],['수박','watermelon']]],
 ['채소',[['당근','carrot'],['감자','potato'],['양파','onion'],['토마토','tomato'],['오이','cucumber'],['양배추','cabbage']]],
 ['학교 준비물',[['연필','pencil'],['지우개','eraser'],['자','ruler'],['공책','notebook'],['가방','bag'],['가위','scissors']]],
 ['학교 공간',[['교실','classroom'],['도서관','library'],['체육관','gym'],['운동장','playground'],['과학실','science room'],['음악실','music room']]],
 ['교과목',[['영어','English'],['수학','math'],['과학','science'],['음악','music'],['미술','art'],['역사','history']]],
 ['날씨',[['맑은','sunny'],['흐린','cloudy'],['비 오는','rainy'],['눈 오는','snowy'],['바람 부는','windy'],['안개 낀','foggy']]],
 ['옷',[['코트','coat'],['셔츠','shirt'],['치마','skirt'],['바지','pants'],['모자','hat'],['신발','shoes']]],
 ['몸',[['머리','head'],['팔','arm'],['다리','leg'],['손','hand'],['발','foot'],['어깨','shoulder']]],
 ['동물',[['토끼','rabbit'],['사자','lion'],['곰','bear'],['호랑이','tiger'],['원숭이','monkey'],['코끼리','elephant']]],
 ['교통수단',[['버스','bus'],['기차','train'],['비행기','airplane'],['자전거','bicycle'],['지하철','subway'],['택시','taxi']]],
 ['집 안',[['부엌','kitchen'],['화장실','bathroom'],['침실','bedroom'],['거실','living room'],['정원','garden'],['차고','garage']]],
 ['가구',[['의자','chair'],['탁자','table'],['침대','bed'],['책상','desk'],['소파','sofa'],['책장','bookcase']]],
 ['운동',[['축구','soccer'],['농구','basketball'],['야구','baseball'],['테니스','tennis'],['배드민턴','badminton'],['수영','swimming']]],
 ['음악',[['피아노','piano'],['기타','guitar'],['바이올린','violin'],['북','drum'],['플루트','flute'],['리코더','recorder']]],
 ['직업',[['선생님','teacher'],['의사','doctor'],['간호사','nurse'],['요리사','cook'],['경찰관','police officer'],['농부','farmer']]],
 ['기분',[['행복한','happy'],['슬픈','sad'],['화난','angry'],['무서운','scared'],['피곤한','tired'],['신난','excited']]],
 ['일상 동작',[['일어나다','get up'],['씻다','wash'],['먹다','eat'],['마시다','drink'],['공부하다','study'],['잠자다','sleep']]],
 ['요일',[['월요일','Monday'],['화요일','Tuesday'],['수요일','Wednesday'],['목요일','Thursday'],['금요일','Friday'],['토요일','Saturday']]],
 ['색깔',[['빨간색','red'],['파란색','blue'],['초록색','green'],['노란색','yellow'],['보라색','purple'],['주황색','orange']]],
 ['장소',[['은행','bank'],['병원','hospital'],['우체국','post office'],['박물관','museum'],['식당','restaurant'],['공원','park']]],
 ['여행',[['여행','trip'],['표','ticket'],['지도','map'],['여권','passport'],['사진','picture'],['호텔','hotel']]],
 ['자연',[['산','mountain'],['강','river'],['바다','sea'],['숲','forest'],['호수','lake'],['섬','island']]],
 ['건강',[['두통','headache'],['치통','toothache'],['감기','cold'],['약','medicine'],['휴식','rest'],['열','fever']]],
 ['가족',[['어머니','mother'],['아버지','father'],['자매','sister'],['형제','brother'],['할머니','grandmother'],['할아버지','grandfather']]],
 ['동작',[['달리다','run'],['걷다','walk'],['뛰어오르다','jump'],['날다','fly'],['춤추다','dance'],['노래하다','sing']]],
 ['반대말',[['큰','big'],['작은','small'],['긴','long'],['짧은','short'],['빠른','fast'],['느린','slow']]],
 ['환경',[['재활용하다','recycle'],['절약하다','save'],['깨끗한','clean'],['더러운','dirty'],['물','water'],['종이','paper']]],
 ['음식',[['빵','bread'],['밥','rice'],['달걀','egg'],['우유','milk'],['치즈','cheese'],['국','soup']]],
 ['시간',[['아침','morning'],['오후','afternoon'],['저녁','evening'],['밤','night'],['오늘','today'],['내일','tomorrow']]],
 ['과거 행동',[['갔다','went'],['보았다','saw'],['먹었다','ate'],['샀다','bought'],['만들었다','made'],['만났다','met']]],
 ['그림과 미술',[['그리다','draw'],['칠하다','paint'],['자르다','cut'],['붙이다','glue'],['그림','picture'],['종이','paper']]]
];
function getHealingWords(){let x=S.rpg;if(!x.healingWords||x.healingWords.version!==1){let ids=HEALING_WORD_BANK.map((_,i)=>i).filter(i=>i!==x.lastHealingTopic);let id=shuffle(ids)[0];let order=shuffle([0,1,2,3,4,5]).slice(0,3);x.healingWords={version:1,id,order,choices:shuffle([0,1,2,3,4,5]),errors:0};x.lastHealingTopic=id;x.potionProgress=0;save()}return x.healingWords}
function healerMeetingPage(x){
 let step=x.healerIntro,visit=x.healerVisits||1;
 const greeting=visit===1?'어머! 개구리가 되었네! 우리 풍향초에는 개구리 학생이 없었는데… 혹시 '+esc(S.nick)+' 마법사야?':visit%2===0?'어머나! 또 개구리 마법사가 찾아왔네. 연못에 가려던 건 아니지?':'이런, 개굴개굴 소리가 들리더니 우리 '+esc(S.nick)+' 마법사였구나!';
 return '<div class="content">'+pageTop('서미현 선생님을 만났어요!','개구리 저주를 풀어 주는 치유 마법사')+'<section class="panel teacher-panel potion-panel healer-meeting"><div class="healer-scene healer-arrival"><div class="healer-moon"></div><figure class="healer-npc"><img src="assets/teacher-seo.webp" alt="밝게 웃는 단발 펌의 서미현 선생님" draggable="false"><figcaption>서미현 선생님</figcaption></figure><div class="healer-flask" aria-hidden="true">✦</div><figure class="healer-player">'+frogArt('healer-frog')+'<figcaption>'+esc(S.nick)+'</figcaption></figure></div>'+
 (step===0?'<div class="healer-speech"><strong>서미현 선생님</strong><p>“'+greeting+'”</p></div>'+button('개굴개굴… 선생님, 저예요!','healerTalk','primary wide'):
 '<div class="healer-speech frog-reply"><strong>'+esc(S.nick)+' 마법사</strong><p>“개굴개굴! '+(x.happyFrog?'선생님, 개구리 생활도 재미있었어요!':'몬스터에게 공격받았어요. 이제 어떻게 할까요?')+'”</p></div><div class="healer-speech"><strong>서미현 선생님</strong><p>“걱정 마! 선생님이 치유해 줄게. 영어 단어 세 개를 맞히면 다시 마법사가 될 수 있단다. 개구리로 지내며 생물을 돌보고 기숙사를 꾸밀 수도 있어. 어떤 삶을 살지는 네가 선택하렴!”</p></div><div class="frog-choice-buttons">'+button('🪄 치유받고 마법사로 돌아갈래요!','healerTalk','primary wide')+button('🐸 '+(x.happyFrog?'계속 행복한 개구리로 살래요!':'행복한 개구리로 살래요!'),'chooseHappyFrog','secondary wide')+'</div>' )+'</section></div>'
}
function curePage(){let x=S.rpg;if(!x.teacherFound)return teacherV2().replace('개구리 저주를 풀려면 선생님을 만나야 해요.','개구리 저주에 걸려 몬스터 도전에 참여할 수 없어요. 선생님을 찾아 해제하세요.').replace('<div class="frog-large">🐸</div>','<div class="frog-search-scene">'+frogArt('search-frog')+'</div>');if(x.happyFrog)return healerMeetingPage({...x,healerIntro:1});if(x.healerIntro===0||x.healerIntro===1)return healerMeetingPage(x);let h=getHealingWords(),[topic,words]=HEALING_WORD_BANK[h.id],p=x.potionProgress;return '<div class="content">'+pageTop('서미현 선생님의 치료실','선생님이 알려주는 세 단어의 뜻을 순서대로 찾아 치료 마법을 완성하세요.')+'<section class="panel teacher-panel potion-panel"><div class="healer-scene '+(p===0&&x.potionMessage==='선생님을 만났어요!'?'healer-arrival':'')+'"><div class="healer-moon"></div><figure class="healer-npc"><img src="assets/teacher-seo.webp" alt="밝게 웃는 단발 펌의 서미현 선생님, 마법 치유사" draggable="false"><figcaption>서미현 선생님</figcaption></figure><div class="healer-flask" aria-hidden="true">'+(p===3?'✨':'📜')+'</div><figure class="healer-player">'+frogArt('healer-frog')+'<figcaption>'+esc(S.nick)+'</figcaption></figure></div><div class="healer-speech"><strong>서미현 선생님</strong><p>'+(p===3?'“정확한 영어 주문이구나! 이제 저주를 풀어줄게.”':'“'+esc(topic)+'에 관한 세 단어야. 아래 뜻에 맞는 영어를 순서대로 눌러 보렴.”')+'</p></div><div class="healing-word-slots">'+h.order.map((v,i)=>'<div class="healing-word-slot '+(i<p?'done':i===p?'current':'')+'"><span class="heal-num">'+(i<p?'✓':i+1)+'</span><strong>'+esc(words[v][0])+'</strong><small>'+(i<p?esc(words[v][1]):i===p?'다음 단어':'아직 잠김')+'</small></div>').join('')+'</div><p class="gold">'+(p===3?'치료 주문 완성!':(p+1)+'번째 뜻에 맞는 영어를 선택하세요.')+'</p><div class="potion-grid healing-options">'+h.choices.map(v=>button(esc(words[v][1]),'potionAdd','secondary','data-i="'+v+'" '+(p===3||h.order.slice(0,p).includes(v)?'disabled':''))).join('')+'</div><p role="status">'+esc(x.potionMessage||'시간 제한 없으니 천천히 생각해 봐요.')+'</p>'+(p===3?button('선생님의 치료 마법 받기','potionCure','primary wide'):'')+'</section></div>'}

expandedScreens.ambush=arenaPage;expandedScreens.teacher=curePage;
renderDialog=function(){if(dialog==='happyFrogAward'){specialDialog('행복한 개구리','<div class="frog-reveal">'+frogArt('curse-frog')+'</div><h2>🐸 행복한 개구리</h2><div class="healer-speech"><strong>서미현 선생님</strong><p>“그래, 개구리로 사는 것도 멋진 선택이야! 생물 친구들과 즐겁게 지내렴. 생각이 바뀌면 언제든 나에게 오렴.”</p></div><p>전투는 잠기지만, 마법 도서관, 마법 생물 돌보기, 기숙사 꾸미기는 계속할 수 있어요.</p>',button('개굴! 행복한 개구리 생활 시작','close','primary wide'));return}if(dialog==='frogRestored'){specialDialog('치료 마법 성공','<div class="restored-scene"><img class="restored-teacher" src="assets/teacher-seo.webp" alt="서미현 선생님">'+wizardArt(S.avatar,S.equip.robe,S.equip.wand,'restored-wizard')+'<span class="restored-glow" aria-hidden="true">✦</span></div><h2>저주가 풀렸어요!</h2><div class="healer-speech"><strong>서미현 선생님</strong><p>“짜잔! 이제 개굴개굴 안 해도 되겠구나! 훌륭한 마법사가 되기 위한 모험을 계속하렴. 조심해서 다녀와!”</p></div><p>몬스터 도전이 다시 가능해졌어요.</p>',button('모험 계속하기','restoredContinue','primary wide'),'restored-dialog');return}if(dialog==='frogExplain'){specialDialog('개구리 저주','<div class="frog-reveal">'+frogArt('curse-frog')+'</div><h2>마법이 뒤집혔어요!</h2><p>몬스터에게 두 번 공격받아 개구리로 변했습니다.</p><div class="curse-rules"><p><strong>가능:</strong> 도서관 영어 퀴즈, 상점, 기숙사</p><p><strong>잠김:</strong> 몬스터 실습실과 돌발 몬스터 대결</p><p>서미현 선생님을 찾아 영어 단어 세 개로 치료 주문을 완성하면 원래 모습으로 돌아옵니다. 골드와 레벨은 그대로 유지됩니다.</p></div>',button('선생님 찾기','frogTeacher','primary wide')+button('도서관으로 이동','frogLibrary','secondary wide'));return}dialogV2()}
go=function(s){if(S?.rpg?.happyFrog&&['battle','ambush'].includes(s))s='hall';if(S?.rpg?.frog&&s==='ambush'&&S.rpg.mini?.status!=='frog')s='teacher';goV2(s)}
action=function(a,i,el){if(!S)return actionV2(a,i,el);arenaDefaults(S);let x=S.rpg,m=x.mini;
 if(x.frog&&['newSeason','confirmSeason'].includes(a)){go('teacher');return}if(x.happyFrog&&['room','resumeBattle','ambushResume','next'].includes(a)){go('hall');return}
 switch(a){
 case 'miniStart':if(screen==='ambush'&&m?.status==='ready'&&!x.frog){m.status='play';newRound(m);save();render()}return;
 case 'arenaTap':arenaTap(i);return;
 case 'miniTap':return;
 case 'frogTeacher':case 'frogLibrary':if(x.frog){stopArena(false);x.mini=null;dialog='';save();go(a==='frogTeacher'?'teacher':'library')}return;
 case 'ambushFinish':if(m?.status==='frog'){x.mini=null;save();go('teacher');return}break;
 case 'teacherVisit':if(!x.frog){go('hall');return}if(i===x.teacherSpot){x.teacherFound=true;x.potionProgress=0;delete x.healingWords;x.potionMessage='선생님을 만났어요!';x.healerIntro=0;x.healerVisits=(x.healerVisits||0)+1;notice='';save();render();return}break;
 case 'chooseHappyFrog':if(screen==='teacher'&&x.frog&&x.teacherFound&&(x.healerIntro===1||x.happyFrog)){x.happyFrog=true;x.happyFrogEarned=true;x.healerIntro=2;x.mini=null;save();notice='🐸 행복한 개구리 칭호를 얻었어요! 단어장 퀴즈, 생물 돌보기, 기숙사 꾸미기를 즐겨 보세요.';go('hall');dialog='happyFrogAward';renderDialog()}return;
 case 'healerTalk':if(screen==='teacher'&&x.frog&&x.teacherFound){if(x.happyFrog){x.happyFrog=false;x.healerIntro=2;save();render()}else if(x.healerIntro===0||x.healerIntro===1){x.healerIntro++;save();render()}}return;
 case 'potionAdd':if(x.happyFrog)return;if(x.healerIntro===0||x.healerIntro===1)return;if(x.frog&&x.teacherFound&&x.potionProgress<3){let h=getHealingWords(),words=HEALING_WORD_BANK[h.id][1],answer=h.order[x.potionProgress];if(i===answer){x.potionProgress++;h.errors=0;x.potionMessage=x.potionProgress===3?'정확한 주문이구나!':'잘했어요! 다음 단어에 도전해 보세요.'}else{h.errors++;x.potionMessage=h.errors>=2?'힌트: '+words[answer][1][0]+'(으)로 시작해요. 다시 선택해 봐요.':'뜻을 다시 읽고 알맞은 영어 단어를 찾아보세요.'}save();render()}return;
 case 'restoredContinue':dialog='';render();return;
 case 'potionCure':if(!x.happyFrog&&x.frog&&x.teacherFound&&x.potionProgress===3){x.frog=false;x.happyFrog=false;x.teacherFound=false;x.potionProgress=0;x.potionMessage='';delete x.healingWords;delete x.healerIntro;x.searched=[];x.mini=null;S.hp=100;notice='서미현 선생님: “치료 마법 완료! 원래 모습으로 돌아왔구나. 다음 모험에서도 조심하렴.”';save();go('hall');dialog='frogRestored';renderDialog()}return;
 }
 return actionV2(a,i,el)}
// Challenge the first guardian without relying on grammar beyond elementary school.
trialConfig=function(i){let t=trialV2(i),inc=[4,4,4,5,5,6][i],weights=[[5,5,3,1],[4,5,4,2],[3,5,5,3],[2,5,6,4],[1,5,7,5],[1,4,8,6]][i].slice();let season=S.rpg?.season||1;if(season>1){let n=Math.min(weights[0],season-1);weights[0]-=n;weights[3]+=n}return {...t,goal:t.goal+inc,hp:t.hp+inc*(28+i*3),weights}}
check=function(){let b=S?.battle;if(!b||!ready())return;let wasCorrect=correct(),protectedByRobe=b.guard,oldHits=b.hits;checkV2();if(!S.battle||S.rpg.hospital||screen!=='battle')return;if(wasCorrect&&b.hits>oldHits&&b.hits%4===0&&!trialWon(b)){let hit=Math.max(6,15+b.room*2+(S.rpg.season-1)*2-ITEMS.robe[S.equip.robe].power-S.rpg.upgrades.robe);S.hp=Math.max(1,S.hp-hit);b.feedback.text+='\n⚔️ 수호자의 강력한 반격! −'+hit+' HP'}else if(!wasCorrect&&!protectedByRobe){let hit=Math.max(1,5+b.room-Math.floor(S.rpg.upgrades.robe/2));S.hp=Math.max(0,S.hp-hit);if(S.hp===0){S.rpg.hospital=true;save();go('hospital');return}}save();render()}
function lessonFamily(i){let q=QUESTIONS[i];if(!q)return '';return q.topic||((i<300?'base-'+Math.floor(i/12):i<500?'vocab-'+Math.floor((i-300)/8):i<700?'sentence-'+Math.floor((i-500)/10):i<820?'dialogue-'+Math.floor((i-700)/10):'grammar-'+Math.floor((i-820)/6)))}
candidate=function(pool,recent,last){let x=S.rpg,fresh=pool.filter(i=>!x.covered.includes(i)),available=fresh.length?fresh:pool.filter(i=>!recent.includes(i));if(!available.length)available=pool.slice();let prev=x.lastLessonFamily||lessonFamily(last),other=available.filter(i=>i!==last&&lessonFamily(i)!==prev);if(!other.length)other=available.filter(i=>i!==last);let i=shuffle(other.length?other:available)[0];x.lastLessonFamily=lessonFamily(i);return {i,reset:!fresh.length&&pool.every(i=>recent.includes(i))}}
