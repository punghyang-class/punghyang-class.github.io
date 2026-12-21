'use strict';
// Champions earn permanent access across seasons. The hall is a celebration, not an extra exam.
const legendPreviousHall=hall,legendPreviousGo=go,legendPreviousAction=action;
function legendUnlocked(){return !!S?.rpg&&(S.rpg.seasonsWon>0||S.clears.every(Boolean))}
function legendPortal(){
 const open=legendUnlocked(),count=S.clears.filter(Boolean).length;
 return '<section class="panel legend-portal '+(open?'legend-unlocked':'legend-locked')+'"><div class="legend-portal-seal" aria-hidden="true">'+(open?'♛':'✦')+'</div><div><h2>전설의 마법사 전당</h2><p>'+(open?'오직 수호자들의 시련을 넘어선 마법사에게 허락된 장소입니다.':'여섯 수호자의 봉인을 모두 풀면 비밀의 문이 열립니다. · '+count+'/6')+'</p></div>'+button(open?'전당 입장':'🔒 잠겨 있음','legendHall',open?'primary':'secondary',open?'':'disabled')+'</section>'
}
hall=function(){return legendPreviousHall().replace('<div class="room-list">',legendPortal()+'<div class="room-list">')};
function legendHallPage(){
 if(!legendUnlocked())return '<div class="content">'+pageTop('전설의 마법사 전당','여섯 수호자를 모두 물리치면 열립니다.')+'</div>';
 const won=S.rpg.seasonsWon||1,all=seasonAllCleared();
 const titles=['별빛의 대마법사','빛의 전설 수호자','영원의 마법왕','불멸의 대마법사'];
 const victories=ROOMS.reduce((sum,_,i)=>sum+lifetimeClear(i),0);
 return '<div class="content legend-page">'+pageTop('전설의 마법사 전당','마법학교의 숨겨진 명예의 공간')+
 '<div class="legend-scene"><img src="assets/legend-hall.webp" alt="황금 왕관과 별빛이 빛나는 웅장한 비밀 전당"><div class="legend-scene-caption"><span>✦ CONGRATULATIONS ✦</span><h2>'+esc(S.nick)+' 마법사님, 환영합니다!</h2><p>여섯 수호자를 넘어 마법학교의 전설이 되었습니다. 당신의 이야기를 역사에 새겨 보세요.</p></div></div>'+
 '<section class="panel legend-honors"><div class="legend-wizard">'+currentWizardArt('legend-wizard-art')+'<span class="legend-crown" aria-hidden="true">♛</span></div><div><span class="legend-kicker">나의 우승 칭호</span><h2>'+esc(titleName()||titles[0])+'</h2><p>'+house(S.house)+' · LV. '+level()+'</p><div class="legend-stats"><div><strong>'+won+'</strong><span>완성한 마법의 서</span></div><div><strong>'+victories+'</strong><span>수호자 승리</span></div><div><strong>'+S.correct+'</strong><span>성공한 영어 주문</span></div><div><strong>'+S.rpg.covered.length+'</strong><span>만난 영어 문제</span></div></div></div></section>'+
 '<section class="panel legend-titles"><h2>명예의 기록</h2><div class="legend-title-grid">'+titles.map((title,i)=>'<div class="legend-title '+(won>i?'earned':'unearned')+'"><span aria-hidden="true">'+['✦','♜','♛','✧'][i]+'</span><strong>'+title+'</strong><small>'+(won>i?'획득 완료':'제'+(i+1)+'서 완성 시 획득')+'</small></div>').join('')+'</div></section>'+
 '<section class="panel legend-next"><div><h2>'+(all?'다음 전설에 도전하세요!':bookLabel(S.rpg.season)+'의 여정은 계속됩니다.')+'</h2><p>'+(all?'더 강력해진 수호자들이 기다립니다. 레벨, 장비, 생물, 기숙사, 칭호와 학습 기록은 유지됩니다.':'현재 마법의 서의 실습실을 모두 완료하면 다음 서가 열립니다.')+'</p></div><div class="flex wrap">'+button('학교로 돌아가기','hall','secondary')+(all?button('제'+(S.rpg.season+1)+'서 펼치기','newSeason','primary',S.rpg.frog?'disabled':''):'')+'</div></section></div>'
}
expandedScreens.legendHall=legendHallPage;
go=function(s){if(s==='legendHall'&&!legendUnlocked())s=S?'hall':'home';return legendPreviousGo(s)};
action=function(a,i,el){if(a==='legendHall'){if(legendUnlocked())go('legendHall');return}return legendPreviousAction(a,i,el)};
render();
