'use strict';
// A non-timed, three-part search quest; the curse is not a punishment for struggling with a puzzle.
const teacherQuestTreatment=expandedScreens.teacher,teacherQuestAction=action;
const FIND_PLACES=[
 {name:'마법 도서관',icon:'📚',clue:'수천 개의 이야기가 잠든 곳. 종이가 바스락거리고, 속삭이는 주문이 책장 사이를 떠돌아.'},
 {name:'보건실',icon:'🩹',clue:'아픈 마법 생물이 쉬어 가는 곳. 따뜻한 차와 회복 약초 향기가 나.'},
 {name:'별빛 대강당',icon:'🏰',clue:'네 기숙사의 깃발이 함께 걸린 곳. 마법학교의 입학식과 축제가 열리지.'},
 {name:'바람의 탑',icon:'🌀',clue:'가장 높은 곳에서 구름과 바람을 볼 수 있어. 창가에 깃털이 날아다니고 있어.'},
 {name:'마법 상점',icon:'🪄',clue:'동전 소리가 딸랑! 진열장에는 새로운 지팡이와 반짝이는 장식품이 가득해.'},
 {name:'기숙사',icon:'🛏️',clue:'공부와 모험을 마친 마법사들이 잠드는 곳. 각자의 침대와 소중한 장식이 있어.'}
];
const SEARCH_RUNES=[{icon:'☀',name:'해',hint:'아침을 밝히는 빛'},{icon:'☾',name:'달',hint:'밤하늘을 밝히는 초승달'},{icon:'✦',name:'별',hint:'밤하늘에서 반짝이는 작은 빛'},{icon:'❄',name:'눈송이',hint:'겨울에 내리는 하얀 결정'},{icon:'✿',name:'꽃',hint:'봄이 오면 피어나는 꽃잎'},{icon:'◆',name:'수정',hint:'단단하고 반짝이는 마법 보석'}];
function footprintRoute(){for(let attempt=0;attempt<30;attempt++){let path=[Math.floor(Math.random()*16)];while(path.length<5){let p=path.at(-1);let adj=[p-4,p+4,...(p%4?[p-1]:[]),...(p%4<3?[p+1]:[])].filter(i=>i>=0&&i<16&&!path.includes(i));if(!adj.length)break;path.push(shuffle(adj)[0])}if(path.length===5)return path}return [0,1,5,6,10]}
function newTeacherQuest(){let target=shuffle([0,1,2,3,4,5]).slice(0,3);return {stage:0,path:footprintRoute(),walking:false,walk:[],target,wheels:target.map(v=>(v+1+Math.floor(Math.random()*5))%6),place:Math.floor(Math.random()*FIND_PLACES.length),searched:[],tries:0,message:'',hint:false}}
function getTeacherQuest(){let x=S.rpg;if(!x.teacherQuest||!Array.isArray(x.teacherQuest.path)){x.teacherQuest=newTeacherQuest();save()}if(x.teacherQuest.stage===3&&!x.teacherFound)x.teacherQuest.stage=2;return x.teacherQuest}
function questSteps(q){return '<div class="teacher-quest-steps">'+['마법 발자국','룬의 비밀문','마지막 단서'].map((name,i)=>'<div class="'+(q.stage===i?'current':q.stage>i?'done':'')+'"><span>'+(q.stage>i?'✓':i+1)+'</span><strong>'+name+'</strong></div>').join('')+'</div>'}
function questFootprint(q){return '<h2>사라지는 마법 발자국</h2><p>'+(q.walking?'기억한 길을 순서대로 밟으세요.':'선생님이 남긴 빛의 발자국 다섯 개를 순서대로 기억하세요.')+'</p><div class="footprint-grid">'+Array.from({length:16},(_,i)=>{let n=q.path.indexOf(i),v=q.walk.indexOf(i);let shown=!q.walking&&n>=0;let cls=shown?' footprint-lit':v>=0?' footprint-visited':'';let label=shown?'발자국 '+(n+1):v>=0?'발자국 '+(v+1)+' 밟음':'바닥 '+(i+1);return button((shown?n+1:v>=0?'✓':'·'),'teacherFoot','footprint-cell'+cls,'data-i="'+i+'" aria-label="'+label+'" '+(!q.walking||v>=0?'disabled':''))}).join('')+'</div><p class="quest-task-count">'+(q.walking?'추적 '+q.walk.length+' / 5':'준비가 되면 아래 버튼을 눌러 출발!')+'</p>'+(!q.walking?button('기억했어요! 추적 시작','teacherWalkStart','primary wide'):button('발자국 다시 보기','teacherWalkRetry','secondary wide'))}
function questLock(q){return '<h2>별빛 비밀문의 룬</h2><p>단서에 맞는 문양이 나오도록 세 마법 원판을 돌려 주세요.</p><div class="teacher-lock">'+q.target.map((t,i)=>'<div class="lock-column"><small>'+SEARCH_RUNES[t].hint+'</small>'+button(SEARCH_RUNES[q.wheels[i]].icon,'teacherWheel','lock-wheel','data-i="'+i+'" aria-label="룬 '+(i+1)+': '+SEARCH_RUNES[q.wheels[i]].name+', 터치하여 회전"')+'<span>'+SEARCH_RUNES[q.wheels[i]].name+'</span></div>').join('')+'</div>'+button('비밀문 열기','teacherUnlock','primary wide')}
function questMap(q){let destination=FIND_PLACES[q.place];return '<h2>선생님이 남긴 마지막 단서</h2><div class="healer-speech clue-scroll"><strong>빛나는 두루마리</strong><p>“'+esc(destination.clue)+'”</p></div><p>단서가 가리키는 장소를 찾아가세요.</p><div class="teacher-map-grid">'+FIND_PLACES.map((p,i)=>button('<span class="quest-place-icon">'+p.icon+'</span><strong>'+p.name+'</strong>','teacherLocate','quest-place','data-i="'+i+'" '+(q.searched.includes(i)?'disabled':''))).join('')+'</div>'+(q.hint?'<p class="gold">단서의 핵심: '+esc(destination.name.slice(0,2))+'…</p>':'')}
function teacherQuestPage(){let x=S.rpg;if(!x.frog||x.teacherFound)return teacherQuestTreatment();let q=getTeacherQuest();return '<div class="content">'+pageTop('서미현 선생님의 비밀 탐색','마법학교에 남은 흔적을 따라 선생님을 찾아 저주를 풀어 보세요.')+'<section class="panel teacher-panel teacher-quest-panel"><div class="quest-search-banner">'+frogArt('quest-frog')+'<div><strong>개구리 마법사의 특별 임무</strong><p>세 가지 단서를 해결하면 선생님을 만날 수 있어요.</p></div></div>'+questSteps(q)+(q.stage===0?questFootprint(q):q.stage===1?questLock(q):questMap(q))+'<p class="quest-status" role="status">'+esc(q.message||'시간 제한 없이 차근차근 도전하세요.')+'</p></section></div>'}
expandedScreens.teacher=teacherQuestPage;
action=function(a,i,el){
 if(!S)return teacherQuestAction(a,i,el);
 let x=S.rpg;
 if(a==='potionCure'&&!x.happyFrog&&x.frog&&x.teacherFound&&x.potionProgress===3){delete x.teacherQuest;return teacherQuestAction(a,i,el)}
 if(!['teacherWalkStart','teacherFoot','teacherWalkRetry','teacherWheel','teacherUnlock','teacherLocate','teacherVisit'].includes(a))return teacherQuestAction(a,i,el);
 if(!x.frog||x.teacherFound||screen!=='teacher')return;
 let q=getTeacherQuest();
 switch(a){
 case 'teacherWalkStart':if(q.stage===0){q.walking=true;q.walk=[];q.message='첫 번째 발자국부터 밟아 보세요.'}break;
 case 'teacherWalkRetry':if(q.stage===0){q.walking=false;q.walk=[];q.message='다시 천천히 기억해 봐요.'}break;
 case 'teacherFoot':if(q.stage!==0||!q.walking||q.walk.includes(i))return;
  if(i!==q.path[q.walk.length]){q.tries++;q.walk=[];q.walking=false;q.message='앗, 마법 발자국을 놓쳤어요! 같은 길을 다시 기억해 보세요.'}else{q.walk.push(i);q.message='잘 찾았어요!';if(q.walk.length===5){q.stage=1;q.message='발자국을 따라 비밀문을 찾았어요!'}}break;
 case 'teacherWheel':if(q.stage===1&&i>=0&&i<3){q.wheels[i]=(q.wheels[i]+1)%6;q.message='세 문양을 단서와 맞춰 보세요.'}break;
 case 'teacherUnlock':if(q.stage!==1)return;
  if(q.wheels.every((v,j)=>v===q.target[j])){q.stage=2;q.message='비밀문이 열리고 빛나는 두루마리가 나타났어요!'}else{q.tries++;q.message='아직 문양이 맞지 않아요. 단서를 다시 확인해 보세요.'}break;
 case 'teacherLocate':if(q.stage!==2||q.searched.includes(i)||!FIND_PLACES[i])return;
  if(i===q.place){q.stage=3;return teacherQuestAction('teacherVisit',x.teacherSpot,el)}
  q.searched.push(i);q.tries++;q.hint=q.searched.length>=2;q.message='이곳에는 선생님이 안 계세요. 두루마리 단서를 다시 읽어 보세요.';break;
 case 'teacherVisit':return; // The old instant-visit buttons no longer bypass the search.
 }
 save();render();
};
