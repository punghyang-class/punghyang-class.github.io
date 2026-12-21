'use strict';
// Advanced academy: expanded bank, adaptive difficulty, supportive equipment, replayable seasons.
const expansionV1=expansionDefaults, phaseTrialV1=trialConfig, battleV1=battle, quizV1=quizContent, hallV1=hall, libraryV1=library, dialogV1=renderDialog, actionV1=action, completeV1=complete, victoryV1=victory, nextQuestionV1=newQuestion, dexV1=dex;
const allIndices=QUESTIONS.map((_,i)=>i);
function stateV2(s){expansionV1(s);if(!s)return;let x=s.rpg;x.season??=1;x.seasonsWon??=s.clears.every(Boolean)?1:0;x.legacyClears??=Array(6).fill(0);x.covered??=[...new Set([...(s.questionUsed||[]),...(x.studyUsed||[]),...(s.battle?[s.battle.q]:[])])].filter(i=>Number.isInteger(i)&&i>=0&&i<QUESTIONS.length);x.challengeWins??=0}
expansionDefaults=stateV2;
stateV2(S);if(S)save();
function learnSeen(i){if(Number.isInteger(i)&&!S.rpg.covered.includes(i))S.rpg.covered.push(i)}
function bookTitle(n){return ['','별빛의 각성','빛의 계승','영원의 왕관'][n]||'끝나지 않는 전설'}
function bookLabel(n){return '제'+n+'서 · '+bookTitle(n)}
function bookHonor(n){return ['','별빛의 대마법사','빛의 전설 수호자','영원의 마법왕'][n]||(n>3?'불멸의 대마법사':'')}
function titleName(){return bookHonor(S.rpg.seasonsWon)}
function seasonBadge(){let x=S.rpg;return '<div class="season-badge">'+(x.seasonsWon?'<span class="crown-icon">♛</span><div><strong>'+esc(titleName())+'</strong><small>'+bookLabel(x.season)+' · 완성한 마법의 서 '+x.seasonsWon+'회</small></div>':'<span class="crown-icon">✦</span><div><strong>'+bookLabel(x.season)+' · 수호자의 여정</strong><small>6명의 수호자를 물리치고 우승 칭호에 도전하세요.</small></div>')+'</div>'}
function seasonAllCleared(){return S.clears.every(Boolean)}
function lifetimeClear(i){return (S.clears[i]||0)+(S.rpg?.legacyClears?.[i]||0)}
spellList=function(){return [{id:-1,name:'Lumina',icon:'✦',sk:'빛의 주문'},...ROOMS.map((r,i)=>({...r,id:i})).filter(r=>lifetimeClear(r.id)>0).map(r=>({id:r.id,name:r.spell,icon:r.icon,sk:r.sk}))]}
trialConfig=function(i){let t=phaseTrialV1(i),season=S.rpg?.season||1,n=Math.max(0,season-1),boost=Math.min(30,n*2+Math.floor(Math.sqrt(n)*2));let weights=t.weights.slice();if(n>0){let move=Math.min(weights[0],Math.min(3,n));weights[0]-=move;weights[3]+=move;move=Math.min(weights[1],Math.min(2,n));weights[1]-=move;weights[2]+=move}return {...t,goal:t.goal+boost,hp:t.hp+boost*(30+i*2),weights}}
function candidate(pool,recent,last){let fresh=pool.filter(i=>!S.rpg.covered.includes(i));let available=fresh.length?fresh:pool.filter(i=>!recent.includes(i));if(!available.length)available=pool.slice();let other=available.filter(i=>i!==last);return {i:shuffle(other.length?other:available)[0],reset:!fresh.length&&pool.every(i=>recent.includes(i))}}
nextQ=function(){let b=S.battle,t=trialConfig(b.room);if(!b.mix?.length)b.mix=shuffle(t.weights.flatMap((count,pool)=>Array(count).fill(pool)));let pool=QUESTION_POOLS[b.mix.pop()]||allIndices;let {i,reset}=candidate(pool,S.questionUsed,S.lastQ);if(reset)S.questionUsed=S.questionUsed.filter(q=>!pool.includes(q));if(!S.questionUsed.includes(i))S.questionUsed.push(i);S.lastQ=i;learnSeen(i);return i}
newQuestion=function(){nextQuestionV1();Object.assign(S.battle,{supportUsed:{},guard:false,supportText:''})}
function preferredDifficulty(x){let lv=level(),r=Math.random();if(x.studyStreak<2||lv<4)return r<.80?'쉬움':r<.97?'중간':'도전';if(lv<10)return r<.45?'쉬움':r<.90?'중간':'도전';return r<.25?'쉬움':r<.70?'중간':'도전'}
chooseStudy=function(mode){let x=S.rpg,pool=mode==='wrong'?Object.keys(x.wrong).map(Number).filter(i=>QUESTIONS[i]):mode==='mixed'?allIndices:wordPool;if(!pool.length){x.study=null;save();return}let i;
 if(mode==='wrong'){i=shuffle(pool)[0]}else{let diff=preferredDifficulty(x),fresh=pool.filter(j=>!x.covered.includes(j));let options=fresh.length?fresh:pool;let selected=options.filter(j=>QUESTIONS[j].l===diff);if(selected.length)options=selected;let result=candidate(options,x.studyUsed,x.study?.i);i=result.i;if(result.reset)x.studyUsed=x.studyUsed.filter(j=>!options.includes(j));if(!x.studyUsed.includes(i))x.studyUsed.push(i)}
 learnSeen(i);x.study={i,mode,answer:null,order:[],input:'',done:false,feedback:'',hint:false,supportUsed:{},eliminated:[],supportText:''};save()}
function clue(q,strength,eliminated){if(q.t==='choice'){let left=q.opts.map((_,i)=>i).filter(i=>i!==q.a&&!eliminated.includes(i));let removed=shuffle(left).slice(0,Math.min(left.length,strength>=3?2:1));eliminated.push(...removed);return removed.length?'오답 '+removed.length+'개를 지웠어요. 남은 답을 비교해 보세요.':'정답 후보를 모두 좁혔어요. '+(q.h||'문제를 다시 읽어 보세요.')}
 if(q.t==='order'){let n=Math.max(1,Math.min(q.a.length-1,strength>=3?3:strength>=2?2:1));return '처음 '+n+'개 카드: '+q.a.slice(0,n).map(i=>q.opts[i]).join(' / ')}
 let answer=Array.isArray(q.a)?q.a[0]:q.a;let words=String(answer).split(' ');if(words.length>1){return '문장 시작: '+words.slice(0,Math.min(words.length-1,strength>=3?3:2)).join(' ')+' …'}
 let n=Math.min(Math.max(1,answer.length-1),strength>=3?Math.ceil(answer.length/2):strength>=2?2:1);return '첫 '+n+'글자: '+answer.slice(0,n)+'…'}
function supportPanel(q,z,study){if(!q||q.l==='쉬움'||(study?z.done:z.answered))return '';let used=z.supportUsed||{},p=S.equip.pet,st=petStage(p),wand=ITEMS.wand[S.equip.wand],robe=ITEMS.robe[S.equip.robe],canRobe=robe.power>0||S.rpg.upgrades.robe>0;
 let label=['🦉 지혜의 눈','🐉 불꽃 단서','🔥 회복의 날개','🦊 행운의 단서'][p];return '<section class="support-panel"><div class="support-heading"><strong>✦ '+q.l+' 문제 · 마법 지원</strong><small>장착한 생물과 장비의 마법을 문제마다 한 번씩 사용할 수 있어요.</small></div><div class="support-buttons">'+button(label,study?'studySupport':'battleSupport','secondary','data-kind="pet" '+(used.pet||(!study&&p===0&&z.owlUsed)?'disabled':''))+button('🪄 '+(wand.power?'강화 지팡이 단서':'빛의 단서'),study?'studySupport':'battleSupport','secondary','data-kind="wand" '+(used.wand?'disabled':''))+(!study?button('🛡️ '+(canRobe?'강화 로브 보호막':'견습 로브 보호막'),'battleSupport','secondary','data-kind="robe" '+(used.robe?'disabled':'')):'')+'</div>'+(z.supportText?'<div class="support-feedback" role="status">'+esc(z.supportText)+'</div>':'')+'</section>'}
function useSupport(kind,study){let z=study?S.rpg.study:S.battle,q=z&&QUESTIONS[study?z.i:z.q];if(!z||!q||q.l==='쉬움'||(study?z.done:z.answered))return;z.supportUsed??={};if(z.supportUsed[kind])return;if(!['pet','wand','robe'].includes(kind)||study&&kind==='robe')return;let p=S.equip.pet,st=petStage(p);if(kind==='pet'&&!study&&p===0&&z.owlUsed)return;z.supportUsed[kind]=true;
 if(study)z.eliminated??=[];else z.owlEliminated??=[];let removed=study?z.eliminated:z.owlEliminated;
 if(kind==='robe'){z.guard=true;z.supportText='🛡️ 보호막 발동! 이번 문제에서 다음 오답 피해를 한 번 막아 줍니다.'}
 else if(kind==='pet'&&p===2&&!study){let recover=[12,18,25][st];S.hp=Math.min(100,S.hp+recover);z.supportText='🔥 회복의 날개! 체력을 회복하고 단서를 얻었어요. '+clue(q,st+1,removed)}
 else{let strength=kind==='wand'?Math.min(3,1+Math.floor((ITEMS.wand[S.equip.wand].power+S.rpg.upgrades.wand)/4)):st+1;z.supportText=(kind==='wand'?'🪄 지팡이: ':petName(p)+': ')+clue(q,strength,removed)}
 if(kind==='pet'&&!study&&p===0)z.owlUsed=true;if(removed.includes(z.answer))z.answer=null;save();render()}
quizContent=function(){return quizV1()+supportPanel(question(),S.battle,false)}
library=function(){let x=S.rpg,z=x.study,q=z&&QUESTIONS[z.i];let html=libraryV1().replace('누적 학습 '+x.studyCount+'문제','문제은행 '+QUESTIONS.length.toLocaleString()+'문항 · 만난 문제 '+x.covered.length+'개 · 누적 학습 '+x.studyCount+'문제');if(z&&q)html=html.replace('<div class="quiz-actions">',supportPanel(q,z,true)+'<div class="quiz-actions">');return html}
battle=function(){let b=S.battle;return battleV1().replace('수호자 '+((S.clears[b.room]||0)+1)+'차 도전',bookLabel(S.rpg.season)+' · 수호자 '+((S.clears[b.room]||0)+1)+'차 도전').replace('<section class="panel quiz"><h1>','<section class="panel quiz"><span class="pill quiz-difficulty">'+esc(question().l)+' · 영어 주문</span><h1>')}
hall=function(){let html=hallV1();let season=seasonBadge();return html.replace('<div class="room-list">',season+'<div class="room-list">')}
victory=function(){let html=victoryV1();if(seasonAllCleared())html=html.replace('<div class="flex">','<div class="champion-award"><span>🏆</span><h2>'+esc(titleName())+'</h2><p>'+bookLabel(S.rpg.season)+' 완성 칭호를 획득했습니다!</p><p>전설의 마법사 전당으로 가는 문이 열렸습니다.</p>'+button('전설의 마법사 전당 입장','legendHall','primary wide')+'</div><div class="flex">');return html}
complete=function(){if(!S?.battle||!trialWon(S.battle))return;let room=S.battle.room;if(S.clears.every((v,i)=>i===room||!!v)&&S.rpg.seasonsWon<S.rpg.season){S.rpg.seasonsWon=S.rpg.season;S.coins+=120+S.rpg.season*30}completeV1()}
dex=function(){let html=dexV1();if(S.rpg.seasonsWon)html=html.replace('<div class="shop-tabs">',seasonBadge()+'<div class="shop-tabs">');if(dexTab==='monster')for(let i=0;i<6;i++){let text='수호자 승리 '+S.clears[i]+'회 · 습격 승리 '+S.rpg.ambushWins[i]+'회';html=html.replace(text,'누적 수호자 승리 '+lifetimeClear(i)+'회 · 습격 승리 '+S.rpg.ambushWins[i]+'회')}return html}
function specialDialog(title,body,buttons,cls=''){document.querySelector('.overlay')?.remove();app.insertAdjacentHTML('beforeend','<div class="overlay"><section class="panel dialog academy-dialog '+cls+'" role="dialog" aria-modal="true" aria-label="'+esc(title)+'">'+body+'<div class="flex">'+buttons+'</div></section></div>')}
renderDialog=function(){if(dialog==='enrollmentIntro'){specialDialog('마법학교 입학 안내','<div class="enroll-emblem">✦</div><h2>마법학교에 오신 것을 환영합니다!</h2><p>당신은 풍향 마법학교에 입학하였습니다.</p><p>나만의 기숙사와 마법사를 고르세요. 영어 주문을 배우고, 마법 생물과 함께 새로운 모험을 시작하세요.</p>'+ '<img class="enroll-academy" src="assets/academy.webp" alt="풍향 마법학교">',button('기숙사와 마법사 고르기','introContinue','primary wide'),'enrollment-intro');return}
 if(dialog==='seasonConfirm'){specialDialog('새 마법의 서 펼치기','<div class="enroll-emblem">♛</div><h2>'+bookLabel(S.rpg.season+1)+'를 펼칠까요?</h2><p>수호자 실습실의 진행만 처음부터 다시 시작합니다. 레벨, 주문, 칭호, 골드, 강화 장비, 생물, 기숙사와 학습 기록은 그대로 유지됩니다.</p>',button('현재 마법의 서에 머물기','close','secondary')+button('새 마법의 서 펼치기','confirmSeason','primary'));return}
 dialogV1()}
action=function(a,i,el){
 if(a==='introContinue'){dialog='';render();return}
 if(a==='new'||a==='newConfirm'){actionV1(a,i,el);if(screen==='setup'){dialog='enrollmentIntro';renderDialog()}return}
 if(!S)return actionV1(a,i,el);stateV2(S);
 if(a==='newSeason'){if(seasonAllCleared()){dialog='seasonConfirm';renderDialog()}return}
 if(a==='confirmSeason'){if(seasonAllCleared()&&dialog==='seasonConfirm'){let x=S.rpg;x.legacyClears=x.legacyClears.map((v,j)=>v+S.clears[j]);x.seasonsWon=Math.max(x.season,x.seasonsWon);x.season++;S.clears=Array(6).fill(0);S.battle=null;x.mini=null;x.frog=false;x.hospital=false;S.hp=100;S.lastVictory=null;save();notice='새 마법의 서가 펼쳐졌습니다! 이전에 획득한 마법과 생물이 함께합니다.';go('hall')}return}
 if(a==='battleSupport'||a==='studySupport'){useSupport(el.dataset.kind,a==='studySupport');return}
 if(a==='studyPick'&&(S.rpg.study?.eliminated||[]).includes(i))return;
 return actionV1(a,i,el)
}
expandedScreens.library=library;expandedScreens.dex=dex;
