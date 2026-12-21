'use strict';
const previousLegendPage=expandedScreens.legendHall,chronicleBaseAction=action,chronicleBaseGo=go;
let chronicleMembers=[],chronicleEvents=[],chronicleReady=false,chronicleBusy=false,chronicleError='',chronicleLast=0,chronicleSignature='',chronicleSeen=null,chroniclePending=[],chronicleNotice=null;
function chronicleValid(p){return p&&Number.isInteger(p.id)&&validPresenceAlias(p.nickname)&&[0,1,2,3].includes(p.house)&&[0,1,2,3].includes(p.avatar)&&[0,1,2,3,4,5].includes(p.robe)&&[0,1,2,3,4,5].includes(p.wand)&&Number.isInteger(p.book)&&p.book>0&&Number.isFinite(p.entered_at)}
function chronicleDate(t){return new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',year:'numeric',month:'long',day:'numeric'}).format(new Date(t))}
function chronicleBody(){
 let history=chronicleEvents.slice().reverse().map(p=>'<li><span>✦</span><div><strong>'+esc(p.nickname)+'</strong> · '+esc(bookLabel(p.book))+' 완성<small>'+chronicleDate(p.entered_at)+' · '+esc(bookHonor(p.book))+'</small></div></li>').join('');
 let cards=chronicleMembers.map(p=>'<article class="chronicle-card" style="--hc:'+HOUSES[p.house].color+'">'+wizardArt(p.avatar,p.robe,p.wand,'chronicle-avatar')+'<div><small>'+house(p.house)+'</small><h3>'+esc(p.nickname)+'</h3><strong>'+esc(bookHonor(p.book))+'</strong><p>'+esc(bookLabel(p.book))+' 완성</p><small>'+chronicleDate(p.entered_at)+' 기록</small></div></article>').join('');
 return '<div class="chronicle-head"><div><h2>전설의 연대기</h2><p>이 기기에 보관한 나의 마법 기록'+(chronicleReady?' · '+chronicleMembers.length+'명':'')+'</p></div>'+button('새로고침','chronicleRefresh','ghost')+'</div>'+
 (S.rpg.chronicleConsent?'<div class="chronicle-consent"><span>나의 마법사 기록을 이 기기에 보관하고 있어요.</span>'+button('내 기록 삭제','chronicleRemove','ghost')+'</div>':'<div class="chronicle-consent"><div><strong>당신의 이름을 역사에 새기세요!</strong><p>등록하면 별명, 기숙사, 장비, 칭호와 날짜가 이 기기에만 저장됩니다.</p></div>'+button('연대기에 이름 새기기','chronicleJoin','primary')+'</div>')+
 (chronicleError?'<p role="status">'+esc(chronicleError)+'</p>':'')+
 (!chronicleReady?'<p>연대기를 불러오는 중…</p>':cards?'<div class="chronicle-grid">'+cards+'</div>':'<p class="chronicle-empty">아직 첫 번째 전설을 기다리고 있어요.</p>')+
 (history?'<details class="chronicle-history"><summary>전당의 최근 역사</summary><ol>'+history+'</ol></details>':'');
}
expandedScreens.legendHall=function(){return previousLegendPage().replace('<section class="panel legend-next">','<section class="panel chronicle-panel" id="chronicle-panel">'+chronicleBody()+'</section><section class="panel legend-next">')};
function chroniclePaint(){let el=document.getElementById('chronicle-panel');if(el)el.innerHTML=chronicleBody()}
function chronicleApply(data){chronicleMembers=(data.members||[]).filter(chronicleValid);chronicleEvents=(data.events||[]).filter(chronicleValid);let max=Math.max(0,...chronicleEvents.map(p=>p.id));if(chronicleSeen!==null){for(let p of chronicleEvents.filter(p=>p.id>chronicleSeen).reverse())chroniclePending.push(p)}chronicleSeen=Math.max(chronicleSeen||0,max);chronicleReady=true;chronicleError='';chroniclePaint();chronicleAnnounce()}
function chronicleAnnounce(){if(!chroniclePending.length||!S||dialog||document.hidden||!['hall','dorm','shop','presence','legendHall'].includes(screen))return;chronicleNotice=chroniclePending.shift();dialog='chronicleAward';renderDialog()}
const chronicleDialog=renderDialog;
renderDialog=function(){if(dialog==='chronicleAward'&&chronicleNotice){let p=chronicleNotice;specialDialog('전설의 연대기','<div class="award-crown-large">♛</div><h2>마법학교의 새로운 역사!</h2><p><strong>'+esc(p.nickname)+'</strong> 마법사가 '+esc(bookLabel(p.book))+'를 완성했습니다.</p><p><strong>'+esc(bookHonor(p.book))+'</strong> 칭호가 전설의 연대기에 새겨졌습니다!</p>',button('축하합니다!','chronicleDismiss','primary wide'));return}if(dialog==='chronicleRemove'){specialDialog('연대기 기록 삭제','<h2>나의 기록을 지울까요?</h2><p>전설의 연대기에서 나의 기록만 삭제됩니다. 실제 게임의 진행과 칭호는 그대로 남아요.</p>',button('취소','close','secondary')+button('기록 삭제','chronicleConfirmRemove','primary'));return}chronicleDialog()};
async function chronicleSync(force=false){
 if(!S||['home','setup','ambush'].includes(screen)||document.hidden||chronicleBusy)return;
 let consent=S.rpg?.chronicleConsent&&S.rpg.seasonsWon>0&&validPresenceAlias(S.presenceName);
 let payload=consent?{session:presenceToken(),nickname:S.presenceName,house:S.house,avatar:S.avatar,robe:S.equip.robe,wand:S.equip.wand,book:S.rpg.seasonsWon}:null;
 let sig=JSON.stringify(payload),now=Date.now();if(!force&&now-chronicleLast<20000&&sig===chronicleSignature)return;
 let post=payload&&(sig!==chronicleSignature||force);chronicleLast=now;chronicleBusy=true;
 try{let r=await localGameRequest('/api/legend',post?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)}:{cache:'no-store'});if(!r.ok)throw Error();chronicleSignature=sig;chronicleApply(await r.json())}catch{chronicleError='연대기에 연결하지 못했어요. 잠시 뒤 다시 확인해 주세요.';chroniclePaint()}finally{chronicleBusy=false}
}
function bookOpeningPage(){let n=S.rpg.season;return '<div class="content ceremony-page"><section class="panel book-opening"><div class="book-header"><span>✦ 새로운 마법의 서 ✦</span><h1>'+esc(bookLabel(n))+'</h1><p>당신의 전설은 아직 끝나지 않았습니다.</p></div><div class="book-scene">'+magicSparks()+'<div class="magic-book"><div class="book-leaf left"><span>✦</span><h2>제'+n+'서</h2>'+currentWizardArt('book-wizard')+'</div><div class="book-leaf right"><span>✧</span><h2>'+esc(bookTitle(n))+'</h2><div class="book-runes">🔥 🌊 ❄️ ⚡ 🌿 🌟</div><p>더 강력해진 여섯 수호자<br>새로운 주문의 시련</p><span>✦</span></div></div></div><div class="book-footer"><p>지금까지 얻은 마법, 장비, 생물, 골드와 기숙사가 함께합니다.</p>'+button('새로운 모험 시작','hall','primary wide')+'</div></section></div>'}
expandedScreens.bookOpening=bookOpeningPage;
go=function(s){let result=chronicleBaseGo(s);if(s==='legendHall')chronicleSync(true);else chronicleSync();chronicleAnnounce();return result};
action=function(a,i,el){
 if(a==='chronicleJoin'){if(!legendUnlocked()||!S.rpg.seasonsWon)return;S.rpg.chronicleConsent=true;save();chroniclePaint();chronicleSync(true);return}
 if(a==='chronicleRefresh'){chronicleSync(true);return}
 if(a==='chronicleRemove'){dialog='chronicleRemove';renderDialog();return}
 if(a==='chronicleConfirmRemove'){if(chronicleBusy)return;chronicleBusy=true;localGameRequest('/api/legend',{method:'DELETE',headers:{'Content-Type':'application/json'},body:JSON.stringify({session:presenceToken()})}).then(async r=>{if(!r.ok)throw Error();S.rpg.chronicleConsent=false;save();chronicleSignature='';dialog='';render();chronicleApply(await r.json())}).catch(()=>{dialog='';render();chronicleError='기록을 삭제하지 못했어요. 다시 시도해 주세요.';chroniclePaint()}).finally(()=>{chronicleBusy=false});return}
 if(a==='chronicleDismiss'){dialog='';render();chronicleAnnounce();return}
 let old=S?.rpg?.season,result=chronicleBaseAction(a,i,el);
 if(a==='confirmSeason'&&S?.rpg?.season>old)go('bookOpening');
 return result;
};
setInterval(()=>{chronicleSync();chronicleAnnounce()},20000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)chronicleSync(true)});
render();chronicleSync();
