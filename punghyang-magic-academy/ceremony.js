'use strict';
// Each clear has a brief, skippable celebration; opening a new door never awards twice.
const ceremonyBaseAction=action,ceremonyBaseGo=go;
function ceremonyVictoryInfo(){
 if(!S?.lastVictory||!ROOMS[S.lastVictory.room])return null;
 const v=S.lastVictory,r=ROOMS[v.room],final=v.room===ROOMS.length-1&&seasonAllCleared(),next=v.room+1<ROOMS.length?ROOMS[v.room+1]:null;
 return {v,r,final,next,first:!!v.first};
}
function magicSparks(){
 return '<div class="ceremony-sparks" aria-hidden="true">'+Array.from({length:22},(_,i)=>'<i style="--sx:'+((i*37+11)%97)+'%;--sy:'+((i*23+9)%89)+'%;--delay:'+((i%7)*.12)+'s;--spark:'+(['#ffdf89','#fff9dc','#b0a6ff','#86dbff'][i%4])+'">'+(i%3===0?'✦':i%3===1?'✧':'·')+'</i>').join('')+'</div>';
}
function stageSeals(){
 return '<div class="ceremony-seals" aria-label="수호자 '+S.clears.filter(Boolean).length+'/6 봉인 해제">'+ROOMS.map((r,i)=>'<span class="'+(S.clears[i]?'released':'')+'" title="'+esc(r.name)+'" aria-label="'+esc(r.name)+(S.clears[i]?' 봉인 해제':' 잠김')+'">'+r.icon+'<small>'+(S.clears[i]?'✓':'🔒')+'</small></span>').join('')+'</div>';
}
victory=function(){
 const info=ceremonyVictoryInfo();if(!info)return hall();
 const {v,r,final,next,first}=info;
 const champion=final&&first,bonus=champion?120+S.rpg.season*30:0;
 return '<div class="content ceremony-page"><section class="panel ceremony-panel '+(champion?'champion-ceremony':'')+'" style="--ceremony-accent:'+r.color+'">'+
 '<div class="ceremony-hero">'+magicSparks()+'<div class="ceremony-rays" aria-hidden="true"></div><div class="ceremony-topline">'+(champion?'✦ '+bookLabel(S.rpg.season)+' 완성 ✦':'✦ 수호자 봉인 성공 ✦')+'</div><div class="ceremony-portrait">'+currentWizardArt('ceremony-wizard')+'<span class="ceremony-crown" aria-hidden="true">'+(champion?'♛':'✦')+'</span></div><div class="ceremony-defeated">'+sprite(r.art,r.kr)+'<span>✓ '+esc(r.kr)+' 격파!</span></div><div class="ceremony-title"><h1>'+(champion?'전설의 대마법사 탄생!':first?'마법 대결 승리!':'또 한 번의 마법 대결 승리!')+'</h1><p>'+(champion?esc(S.nick)+' 마법사님, 여섯 수호자의 시련을 모두 이겨냈습니다!':esc(S.nick)+' 마법사님, '+esc(r.kr)+'의 봉인을 풀었습니다!')+'</p></div></div>'+
 '<div class="ceremony-detail">'+(champion?'<div class="ceremony-champion-title"><span aria-hidden="true">♛</span><div><small>우승 칭호 획득</small><h2>'+esc(titleName())+'</h2></div></div>':'')+stageSeals()+
 '<div class="ceremony-rewards"><div><span>✦</span><strong>+'+(v.gold+(bonus||0))+' G</strong><small>승리 보상'+(bonus?' · 우승 보너스 포함':'')+'</small></div><div><span>♥</span><strong>체력 회복</strong><small>다음 모험 준비 완료</small></div>'+(v.first?'<div><span>'+r.icon+'</span><strong>'+esc(r.spell)+'</strong><small>'+esc(r.sk)+' 습득</small></div>':'')+'</div>'+
 '<div class="ceremony-actions">'+button('학교로 돌아가기','hall','secondary')+button('마법 상점','shop','secondary')+(final?button(champion?'전설의 마법사 전당 문 열기':'명예의 전당 방문','ceremonyGate','primary'):next?button(first?'새 실습실 문 열기':'다음 실습실 보기','ceremonyGate','primary'):button('다시 도전','room','primary','data-i="5"'))+'</div></div></section></div>';
};
function ceremonyGatePage(){
 const info=ceremonyVictoryInfo();if(!info||S.rpg.frog)return hall();
 const {v,final,next,first}=info;if(!final&&!next)return hall();
 const dest=final?'전설의 마법사 전당':next.name,accent=final?'#f5d291':next.color;
 return '<div class="content ceremony-page"><section class="panel gate-panel" style="--gate-accent:'+accent+'"><div class="gate-copy"><span class="gate-kicker">✦ '+(final?'전설의 문':first?'새로운 실습실 해금':'다음 실습실')+' ✦</span><h1>'+esc(dest)+'</h1><p>'+(final?'여섯 수호자의 별빛이 모여 비밀의 전당을 열었습니다.':first?'마법 봉인이 풀렸습니다. 새로운 수호자가 기다리고 있어요.':'다음 수호자에게 도전할 준비를 하세요.')+'</p></div><div class="gate-scene '+(final?'gate-legend':'gate-room')+'">'+magicSparks()+(final?'<img class="gate-hall-art" src="assets/legend-hall.webp" alt="황금빛 왕관과 별빛이 빛나는 전설의 마법사 전당">':'<div class="gate-arch"><div class="gate-rune-ring" aria-hidden="true"></div><div class="gate-monster">'+sprite(next.art,next.kr)+'</div><span class="gate-rune-star" aria-hidden="true">✦</span></div>')+'<div class="gate-door left" aria-hidden="true"><span>✦</span></div><div class="gate-door right" aria-hidden="true"><span>✦</span></div><div class="gate-shimmer" aria-hidden="true"></div></div>'+
 '<div class="gate-bottom"><div class="gate-destination"><span class="gate-open-icon" aria-hidden="true">'+(final?'♛':'🔓')+'</span><div><strong>'+(final?'우승자만 입장 가능한 공간':esc(next.kr))+'</strong><small>'+(final?'칭호와 학습 기록을 확인하고 새로운 마법의 서를 펼치세요.':esc(next.spell)+' · 새로운 마법 주문을 획득할 수 있어요.')+'</small></div></div>'+stageSeals()+'<div class="ceremony-actions">'+button('학교로 돌아가기','hall','secondary')+button(final?'전설의 마법사 전당 입장':'새 실습실 입장',final?'legendHall':'room','primary',final?'':'data-i="'+(v.room+1)+'"')+'</div></div></section></div>';
}
expandedScreens.ceremonyGate=ceremonyGatePage;
go=function(s){if(s==='ceremonyGate'&&(!ceremonyVictoryInfo()||S.rpg.frog))s=S?'hall':'home';return ceremonyBaseGo(s)};
action=function(a,i,el){if(a==='ceremonyGate'){const info=ceremonyVictoryInfo();if(info&&!S.rpg.frog&&(info.final||info.next))go('ceremonyGate');return}return ceremonyBaseAction(a,i,el)};
render();
