"use strict";
// Original, classroom-silent basic music review. No composer/date or advanced theory.
// Each concept has a self-contained school lesson. All generated options are unique.
const LESSONS={
 notes:{title:"음표의 길이",icon:"♫",color:"#51b49a",intro:"음표는 소리를 내는 길이를 알려 주는 표시예요.",facts:["4분음표를 한 박으로 셀 때 온음표는 4박, 2분음표는 2박, 4분음표는 1박, 8분음표는 반 박이에요.","8분음표 두 개의 길이는 4분음표 한 개와 같아요."],visual:"notes",topic:0},
 rests:{title:"쉼표의 길이",icon:"𝄽",color:"#6b93e0",intro:"쉼표는 소리를 쉬는 길이를 알려 줘요.",facts:["4분음표가 한 박일 때 온쉼표는 4박, 2분쉼표는 2박, 4분쉼표는 1박, 8분쉼표는 반 박이에요.","온쉼표는 악보에서 한 마디 전체를 쉬는 표시로도 쓰여요."],visual:"rests",topic:0},
 meter:{title:"박자와 마디",icon:"▥",color:"#e2af49",intro:"박자는 일정한 박을 묶어 주는 약속이에요.",facts:["2/4박자는 한 마디에 2박, 3/4박자는 3박, 4/4박자는 4박이에요.","세 박자 모두 4분음표가 한 박의 기준이에요. 세로줄은 마디를 구분해요."],visual:"meter",topic:0},
 rhythm:{title:"리듬의 길이",icon:"♪",color:"#d485b1",intro:"긴 소리와 짧은 소리, 쉼이 어울려 리듬을 만들어요.",facts:["4분음표가 한 박이면 8분음표 두 개의 길이는 한 박이에요.","박의 흐름에 맞게 음표와 쉼표를 놓아 리듬을 만들어요."],visual:"notes",topic:0},
 staff:{title:"오선과 계이름",icon:"𝄞",color:"#9587df",intro:"다장조 높은음자리표 악보에서 줄과 칸을 읽어 봐요.",facts:["오선에는 줄 5개와 칸 4개가 있어요.","아래 덧줄의 도부터 올라가면 도, 레, 미, 파, 솔, 라, 시, 높은 도가 돼요. 첫째 줄은 미, 첫째 칸은 파예요."],visual:"staff",topic:3},
 recorder:{title:"리코더 운지와 연주",icon:"♬",color:"#8db45d",intro:"리코더는 구멍을 정확히 막고 부드럽게 불어요.",facts:["왼손은 위, 오른손은 아래를 맡아요. 뒷구멍은 왼손 엄지로 막아요.","혀로 '투' 또는 '두'처럼 음의 시작을 구분하는 방법은 텅잉이에요.","검은 구멍은 막고 흰 구멍은 열어요. 솔·라·시·높은 도·높은 레 각각의 기본 운지는 독일식과 바로크식에서 같아요."],visual:"recorder",topic:3},
 dynamics:{title:"셈여림과 음악 기호",icon:"ƒ",color:"#e3896b",intro:"셈여림은 소리를 세게 또는 여리게 표현하는 약속이에요.",facts:["p 여리게, mp 조금 여리게, mf 조금 세게, f 세게.","< 모양은 점점 세게, > 모양은 점점 여리게 연주하라는 셈여림 표시예요."],visual:"dynamics",topic:1},
 tempo:{title:"빠르기와 표현",icon:"◴",color:"#da9570",intro:"빠르기는 음악이 빠르게 또는 느리게 흐르는 정도예요.",facts:["안단테는 걸어가는 듯한 빠르기, 알레그로는 빠르게 연주하는 빠르기말이에요.","빠르기와 셈여림은 달라요. 빠르기는 속도, 셈여림은 소리의 세기예요."],visual:"tempo",topic:1},
 western:{title:"서양 악기",icon:"🎻",color:"#5daeba",intro:"악기의 모양과 소리 내는 방법을 알아봐요.",facts:["바이올린·첼로는 활로 줄을 켜요. 플루트·트럼펫·리코더는 입으로 불어요.","피아노는 건반을 누르고, 트라이앵글·실로폰·북은 채로 두드려요. 탬버린은 흔들거나 두드려요.","실로폰은 길이가 서로 다른 음판을 채로 두드려 연주해요. 전통적인 나무 음판뿐 아니라 합성 재료로 만든 음판도 있어요."],visual:"western",topic:2},
 korean:{title:"우리나라 악기",icon:"🥁",color:"#bda25a",intro:"우리나라 전통 악기의 이름과 연주 방법을 알아봐요.",facts:["가야금과 거문고는 줄을 뜯거나 튕겨요. 해금은 활로 줄을 켜요.","대금·소금·피리·태평소는 불어서 연주해요.","사물놀이는 꽹과리·징·장구·북 네 악기로 연주해요."],visual:"korean",topic:4},
 march:{title:"행진곡",icon:"🚩",color:"#57a6c2",intro:"행진곡은 걸음과 행진에 잘 어울리는 음악이에요.",facts:["일정한 박과 씩씩하고 활기찬 느낌을 살려요.","라데츠키 행진곡을 감상할 때 음악의 세기 변화에 맞추어 박수의 세기도 조절할 수 있어요."],visual:"march",topic:5},
 daechwita:{title:"대취타",icon:"🏯",color:"#bd9361",intro:"대취타는 우리나라의 전통 행진 음악이에요.",facts:["옛날 왕의 행차나 군대의 행진 등에 쓰였어요.","태평소·나발·나각은 불어서, 용고·징·자바라는 쳐서 연주하는 대표 악기예요.","라데츠키 행진곡과 대취타는 모두 행진과 관련된 음악이에요."],visual:"daechwita",topic:4}
};
const BANK=[];
function addQ(c,q,a,wrong,why,visual={}){
 const options=[String(a),...wrong.map(String)].filter((v,i,ar)=>ar.indexOf(v)===i);
 if(options.length<2)throw Error(q);
 const shift=(BANK.length*7+Math.floor(BANK.length/4))%options.length;
 const opts=options.slice(shift).concat(options.slice(0,shift));
 BANK.push({id:"M"+String(BANK.length+1).padStart(3,"0"),concept:c,category:LESSONS[c].title,topic:LESSONS[c].topic,l:"기초",t:"choice",q,opts,a:opts.indexOf(String(a)),h:LESSONS[c].facts[0],why,...visual});
}
const vals=[["온음표",8,"𝅝"],["2분음표",4,"𝅗𝅥"],["4분음표",2,"♩"],["8분음표",1,"♪"],["온쉼표",8,"𝄻"],["2분쉼표",4,"𝄼"],["4분쉼표",2,"𝄽"],["8분쉼표",1,"𝄾"]];
const beats=x=>x===1?"반 박":(x/2)+"박";
const lens=[1,2,3,4,5,6,7,8,9,10,12,16];
function wr(v){return lens.filter(n=>n!==v).sort((a,b)=>Math.abs(a-v)-Math.abs(b-v)).slice(0,3).map(beats)}
for(let j=0;j<vals.length;j++){
 let [name,v,g]=vals[j],c=j<4?"notes":"rests",same=vals.slice(j<4?0:4,j<4?4:8);
 addQ(c,"그림 속 음악 기호의 이름은 무엇인가요?",name,same.filter(x=>x[0]!==name).map(x=>x[0]),name+"예요.",{glyph:g});
 addQ(c,"4분음표가 1박일 때, "+name+" 한 개의 길이는?",beats(v),wr(v),name+"의 길이는 "+beats(v)+"이에요.");
 addQ(c,"4분음표가 1박일 때, "+beats(v)+" 길이를 나타내는 "+(j<4?"음표":"쉼표")+"는?",name,same.filter(x=>x[0]!==name).map(x=>x[0]),name+"는 "+beats(v)+" 길이예요.");
 for(let n=2;n<=4;n++){let sum=v*n;if(sum<=16)addQ(c,"4분음표를 한 박으로 셀 때, "+name+" "+n+"개의 길이는?",beats(sum),wr(sum),Array(n).fill(beats(v)).join(" + ")+" = "+beats(sum)+"이에요.");}
 addQ(c,"이 기호는 무엇을 나타내나요?",(j<4?"소리 내는 길이":"소리를 쉬는 길이"),[j<4?"소리를 쉬는 길이":"소리 내는 길이","음악의 빠르기","악기의 이름"],name+"는 "+(j<4?"음표":"쉼표")+"예요.",{glyph:g});
}
for(let a=0;a<8;a++)for(let b=a;b<8;b++){
 const [an,av,ag]=vals[a],[bn,bv,bg]=vals[b];if(av+bv>8)continue;
 addQ("rhythm","4분음표가 한 박일 때, "+an+"와 "+bn+"를 한 개씩 합친 길이는?",beats(av+bv),wr(av+bv),beats(av)+" + "+beats(bv)+" = "+beats(av+bv)+"이에요.");
 addQ("rhythm","그림의 두 기호 길이를 합하면? (4분음표 = 1박)",beats(av+bv),wr(av+bv),an+"와 "+bn+"의 길이를 합하면 "+beats(av+bv)+"이에요.",{glyph:ag+" "+bg});
}
for(let m=2;m<=4;m++){
 addQ("meter",m+"/4박자는 한 마디가 몇 박인가요?",m+"박",[1,2,3,4].filter(x=>x!==m).map(x=>x+"박"),"위 숫자 "+m+"는 한 마디에 "+m+"박이라는 뜻이에요.");
 addQ("meter",m+"박씩 묶고 4분음표를 한 박으로 세는 박자는?",m+"/4박자",[2,3,4].filter(x=>x!==m).map(x=>x+"/4박자"),m+"/4박자예요.");
 addQ("meter",m+"/4박자에서 한 박의 기준이 되는 음표는?","4분음표",["온음표","2분음표","8분음표"],"아래 숫자 4는 4분음표가 한 박의 기준이라는 뜻이에요.");
 for(let used=1;used<m*2;used++){
  let left=m*2-used;
  addQ("meter",m+"/4박자의 한 마디에서 "+beats(used)+"만큼 썼어요. 남은 길이는?",beats(left),wr(left),m+"박에서 "+beats(used)+"을 빼면 "+beats(left)+"이에요.");
  let available=vals.slice(0,4).filter(x=>x[1]<=left);
  if(available.some(x=>x[1]===left))addQ("meter",m+"/4박자에서 "+beats(used)+"을 썼어요. 음표 하나로 마디를 채우려면?",available.find(x=>x[1]===left)[0],vals.slice(0,4).filter(x=>x[1]!==left).map(x=>x[0]),"남은 길이는 "+beats(left)+"이에요.");
  if(vals.slice(4).some(x=>x[1]===left))addQ("meter",m+"/4박자에서 "+beats(used)+"을 썼어요. 쉼표 하나로 마디를 채우려면?",vals.slice(4).find(x=>x[1]===left)[0],vals.slice(4).filter(x=>x[1]!==left).map(x=>x[0]),"남은 길이는 "+beats(left)+"이에요.");
 }
}
const names=["도","레","미","파","솔","라","시","높은 도","높은 레","높은 미","높은 파"];
const positions=["아래 덧줄","오선 아래 칸","첫째 줄","첫째 칸","둘째 줄","둘째 칸","셋째 줄","셋째 칸","넷째 줄","넷째 칸","다섯째 줄"];
for(let i=0;i<names.length;i++){
 let n=names[i],others=names.filter(x=>x!==n).slice(Math.max(0,i-3),Math.max(0,i-3)+3);
 addQ("staff","다장조 높은음자리표에서 그림 속 음의 계이름은?",n,others,positions[i]+"의 음은 "+n+"예요.",{staff:i});
 addQ("staff","다장조 높은음자리표에서 "+positions[i]+"에 놓인 음의 계이름은?",n,others,positions[i]+"에는 "+n+"가 놓여요.");
 addQ("staff","다장조 높은음자리표에서 "+n+"는 어느 위치에 있나요?",positions[i],positions.filter(x=>x!==positions[i]).slice(Math.max(0,i-3),Math.max(0,i-3)+3),n+"는 "+positions[i]+"에 있어요.");
 if(i<names.length-1)addQ("staff","다장조 음계에서 "+n+"보다 한 계단 높은 음은?",names[i+1],names.filter(x=>x!==names[i+1]).slice(Math.max(0,i-2),Math.max(0,i-2)+3),"계이름 순서에서 "+n+" 다음은 "+names[i+1]+"예요.");
 if(i>0)addQ("staff","다장조 음계에서 "+n+"보다 한 계단 낮은 음은?",names[i-1],names.filter(x=>x!==names[i-1]).slice(Math.max(0,i-2),Math.max(0,i-2)+3),n+" 바로 아래는 "+names[i-1]+"예요.");
}
const fingers=[["솔",[0,1,2,3]],["라",[0,1,2]],["시",[0,1]],["높은 도",[0,2]],["높은 레",[2]],["미",[0,1,2,3,4,5]],["레",[0,1,2,3,4,5,6]],["낮은 도",[0,1,2,3,4,5,6,7]]];
for(const [n,holes] of fingers){
 const others=fingers.map(x=>x[0]).filter(x=>x!==n).slice(0,3);
 addQ("recorder","소프라노 리코더 운지 그림이 나타내는 음은? (검정=막음)",n,others,"이 운지로 "+n+"를 연주해요.",{holes});
 addQ("recorder",n+"를 연주할 때 막는 번호의 수는? (뒷구멍 0번 포함)",holes.length+"개",[1,2,3,4,5,6,7,8].filter(x=>x!==holes.length).sort((a,b)=>Math.abs(a-holes.length)-Math.abs(b-holes.length)).slice(0,3).map(x=>x+"개"),"막는 번호는 "+holes.length+"개예요.",{holes});
 addQ("recorder",n+"의 운지를 보세요. 뒷구멍은 어떻게 하나요?",holes.includes(0)?"막아요":"열어요",[holes.includes(0)?"열어요":"막아요"],"이 음의 뒷구멍은 "+(holes.includes(0)?"막아요.":"열어요."),{holes});
}
const basicFacts={
 staff:[["오선의 줄 수","5개",["3개","4개","6개"]],["오선의 칸 수","4개",["3개","5개","6개"]],["마디를 구분하는 선","세로줄",["오선","덧줄","붙임줄"]],["음의 높고 낮음","음높이",["셈여림","빠르기","음색"]]],
 recorder:[["윗부분 구멍을 막는 손","왼손",["오른손","두 손 모두","아무 손"]],["아랫부분 구멍을 막는 손","오른손",["왼손","아무 손","두 손 모두"]],["뒤쪽 구멍을 막는 손가락","왼손 엄지",["오른손 엄지","왼손 검지","왼손 새끼손가락"]],["리코더에 알맞은 자세","허리를 자연스럽게 세워요",["고개를 깊게 숙여요","어깨에 힘을 줘요","악기를 깨물어요"]],["혀로 소리 시작을 구분하는 방법","텅잉",["운지","박자","셈여림"]],["텅잉할 때 혀의 느낌","투 또는 두",["아아","후우","음음"]],["구멍을 막는 방법","손가락 지문 부분으로 빈틈없이 막기",["손톱으로 누르기","구멍을 일부 열기","힘껏 누르기"]],["좋은 호흡 방법","부드럽고 알맞게 불기",["무조건 세게 불기","악기를 깨물기","항상 숨 참기"]]],
 dynamics:[["p","여리게",["세게","조금 세게","빠르게"]],["mp","조금 여리게",["조금 세게","세게","느리게"]],["mf","조금 세게",["조금 여리게","여리게","느리게"]],["f","세게",["여리게","조금 여리게","빠르게"]],["크레셴도(<)","점점 세게",["점점 여리게","점점 빠르게","점점 느리게"]],["데크레셴도(>)","점점 여리게",["점점 세게","점점 빠르게","점점 느리게"]]],
 tempo:[["안단테(Andante)","걸어가는 듯한 빠르기로",["아주 빠르게","세게","점점 여리게"]],["알레그로(Allegro)","빠르게",["느리게","여리게","점점 세게"]],["빠르기","음악의 속도",["소리의 세기","음표의 색","악기 이름"]],["셈여림","소리의 세기",["음악의 속도","음표의 높이","악기 이름"]]],
 march:[["행진곡에 어울리는 활동","걸음에 맞춰 행진하기",["잠자기","멈춰 있기","느릿하게 기어가기"]],["행진곡의 흔한 분위기","씩씩하고 경쾌함",["고요한 자장가 느낌","무겁고 느린 느낌","한숨 쉬는 느낌"]],["행진에 맞추기 좋은 박","일정한 박",["매번 달라지는 박","박 없이 연주","전혀 맞지 않는 박"]],["라데츠키 행진곡의 종류","행진곡",["자장가","민요","동요"]],["음악이 세게 연주될 때 박수","셈여림에 맞추어 조금 더 세게",["항상 아주 여리게","빠르기만 바꾸기","무조건 멈추기"]],["음악이 여리게 연주될 때 박수","셈여림에 맞추어 여리게",["무조건 크게","더 빠르게","마음대로"]]],
 daechwita:[["대취타의 음악 문화","우리나라 전통 음악",["서양 오페라","서양 독주곡","자장가"]],["대취타가 쓰였던 때","왕의 행차나 군대의 행진",["잠자리","피아노 독주회","학교 종소리"]],["대취타의 연주 방법","불고 치는 악기 중심",["피아노만 연주","현악기만 연주","노래만 부르기"]],["대취타의 분위기","웅장하고 씩씩함",["잠이 오는 조용한 느낌","부드러운 자장가","늘 여리고 느림"]],["라데츠키 행진곡과 대취타의 공통점","행진과 관련된 음악",["두 곡 모두 국악","두 곡 모두 피아노 독주","두 곡 모두 자장가"]],["대취타를 연주하는 대표 취악기","태평소·나발·나각",["가야금·해금·거문고","피아노·바이올린·첼로","장구·북·징"]],["대취타를 연주하는 대표 타악기","용고·징·자바라",["가야금·거문고·해금","태평소·나발·나각","플루트·리코더·피리"]]]
};
for(const [c,rows] of Object.entries(basicFacts))for(const [key,a,w] of rows){
 addQ(c,key+"에 알맞은 설명이나 답은?",a,w,key+" — "+a+"예요.");
 // Meaning-to-term questions when the inverse is unambiguous.
 if(c==="dynamics"||c==="tempo"){const keys=rows.map(x=>x[0]).filter(x=>x!==key);addQ(c,"‘"+a+"’의 뜻을 나타내는 말이나 기호는?",key,keys.slice(0,3),key+"는 "+a+"예요.");}
}
const western=[
 ["바이올린","턱 아래에 대고 활로 줄을 켜는 악기","활로 줄을 켜요",0],["플루트","옆으로 들고 입으로 부는 금속 관악기","입으로 불어요",1],["트럼펫","나팔 모양의 금관악기","입으로 불어요",2],["피아노","검은 건반과 흰 건반이 있는 악기","건반을 눌러요",3],["리코더","앞뒤 구멍을 막으며 부는 악기","입으로 불어요"],["트라이앵글","삼각형 금속 악기","채로 두드려요",5],["실로폰","길이가 다른 음판이 나란한 악기","채로 두드려요",6],["큰북","커다란 둥근 북","채로 두드려요",7],["첼로","몸통이 크고 앉아서 활로 켜는 악기","활로 줄을 켜요"],["탬버린","둘레에 작은 금속판이 달린 악기","흔들거나 두드려요"],["기타","기다란 몸통에 줄이 있고 손가락으로 뜯는 악기","줄을 뜯어요"],["클라리넷","검은 관 몸체에 입으로 부는 악기","입으로 불어요"]
];
const korean=[
 ["장구","모래시계처럼 가운데가 잘록한 악기","채로 두드려요",8],["가야금","긴 몸통에 여러 줄이 놓인 악기","줄을 뜯어요",9],["징","큰 둥근 놋쇠판","채로 두드려요",10],["대금","큰 대나무 관을 옆으로 불어 연주하는 악기","입으로 불어요",11],["해금","두 줄과 활이 있는 전통 악기","활로 줄을 켜요"],["거문고","술대라는 막대로 줄을 튕기는 악기","술대로 줄을 튕겨요"],["소금","대금보다 작은 가로 부는 대나무 악기","입으로 불어요"],["피리","세로로 불어 연주하는 작은 전통 관악기","입으로 불어요"],["꽹과리","작고 둥근 놋쇠판","채로 두드려요"],["북","둥근 통과 가죽 면을 가진 전통 타악기","채로 두드려요"],["태평소","끝이 나팔처럼 벌어진 전통 관악기","입으로 불어요"],["나발","길게 뻗은 금속 나팔","입으로 불어요"],["나각","소라 껍데기로 만든 악기","입으로 불어요"],["용고","대취타에서 메고 치는 북","채로 두드려요"],["자바라","두 금속판을 서로 부딪치는 악기","서로 부딪쳐요"]
];
for(const [c,rows] of [["western",western],["korean",korean]]){
 for(const [n,desc,method,img] of rows){
  const wrong=rows.filter(x=>x[0]!==n).map(x=>x[0]);
  const alternatives=[...new Set(rows.map(x=>x[2]))].filter(x=>x!==method).slice(0,3);
  const otherDesc=rows.filter(x=>x[0]!==n).slice(0,3).map(x=>x[1]);
  addQ(c,desc+"의 이름은?",n,wrong.slice(0,3),desc+"는 "+n+"예요.");
  addQ(c,n+"의 대표적인 연주 방법은?",method,alternatives,n+"는 "+method+".");
  addQ(c,n+"의 생김새로 알맞은 것은?",desc,otherDesc,n+"는 "+desc+"예요.");
  if(Number.isInteger(img)&&img!==6){addQ(c,"이 악기의 이름을 고르세요.",n,wrong.slice(0,3),n+"는 "+desc+"예요.",{instrument:img});addQ(c,"그림의 악기를 대표적으로 어떻게 연주할까요?",method,alternatives,n+"는 "+method+".",{instrument:img});}
  // Compare a true description to unrelated instrument names.
  addQ(c,"‘"+n+"’와 연주법이 다른 악기를 고르세요.",rows.find(x=>x[2]!==method)[0],rows.filter(x=>x[0]!==n&&x[2]===method).map(x=>x[0]).slice(0,3).length?rows.filter(x=>x[0]!==n&&x[2]===method).map(x=>x[0]).slice(0,3):["모두 같은 연주법"],n+"는 "+method+".");
 }
}
// Directly taught music facts with variation in situation rather than advanced terminology.
const situ=[
 ["meter","마디의 경계를 나누는 것은?","세로줄",["덧줄","높은음자리표","쉼표"],"세로줄은 마디를 구분해요."],
 ["staff","높은음자리표는 오선의 어느 부분에 적나요?","오선의 시작 부분",["악보 종이 뒷면","리코더 구멍 위","악보의 가사 끝"],"악보의 첫 부분에 표시해요."],
 ["dynamics","여린 소리에서 세기 순서대로 배열한다면 가장 여린 것은?","p",["mp","mf","f"],"p는 여리게예요."],
 ["dynamics","p와 f 중 더 센 소리를 나타내는 기호는?","f",["p"],"f는 세게예요."],
 ["dynamics","mp와 mf 중 더 여린 소리를 나타내는 기호는?","mp",["mf"],"mp는 조금 여리게예요."],
 ["tempo","천천히 연주하던 음악을 빠르게 연주하면 무엇이 달라지나요?","빠르기",["악기 이름","음자리표","음표 모양"],"음악의 속도가 달라져요."],
 ["korean","사물놀이의 네 악기로 올바르게 묶인 것은?","꽹과리·징·장구·북",["태평소·가야금·대금·피리","바이올린·징·장구·피아노","해금·거문고·북·소금"],"꽹과리, 징, 장구, 북이에요."],
 ["daechwita","대취타에 쓰이는 소라 껍데기 악기는?","나각",["나발","태평소","용고"],"나각은 소라 껍데기로 만든 악기예요."],
 ["daechwita","대취타에서 북을 메고 치는 악기는?","용고",["나각","나발","태평소"],"용고는 대취타에 쓰이는 북이에요."],
 ["daechwita","대취타에서 두 금속판을 부딪치는 악기는?","자바라",["나발","대금","가야금"],"자바라는 서로 부딪쳐 연주해요."],
 ["march","친구들과 행진곡에 맞추어 걸을 때 무엇을 맞추면 좋을까요?","일정한 박",["악기 색깔","음악 제목의 글자 수","각자 다른 속도"],"걸음을 일정한 박에 맞춰요."]
];for(const [c,q,a,w,y] of situ)addQ(c,q,a,w,y);
// More distinct visual/basic scenarios. A 4-beat bar must never be exceeded in meter questions.
for(let m=2;m<=4;m++)for(let j=0;j<8;j++)for(let k=j;k<8;k++){
 const a=vals[j],b=vals[k],sum=a[1]+b[1],remaining=m*2-sum;
 if(remaining<0)continue;
 addQ("meter",m+"/4박자 한 마디에 "+a[0]+"와 "+b[0]+"를 한 개씩 넣었어요. "+(remaining===0?"마디가 가득 찼나요?":"남은 길이는?"),remaining===0?"네, 마디가 완성됐어요":beats(remaining),remaining===0?["아니요, 한 박이 부족해요","아니요, 한 박이 넘쳐요"]:wr(remaining),remaining===0?"두 길이의 합이 "+m+"박이에요.":"남은 길이는 "+beats(remaining)+"이에요.");
 if(remaining>0&&vals.slice(0,4).some(x=>x[1]===remaining)){
 const n=vals.slice(0,4).find(x=>x[1]===remaining);
 addQ("meter",m+"/4박자에서 "+a[0]+"와 "+b[0]+" 다음에 들어갈 음표 하나는?",n[0],vals.slice(0,4).filter(x=>x!==n).map(x=>x[0]),"마디를 채우려면 "+beats(remaining)+"이 필요해요.");
 }
}
// Basic application questions: compare two symbols, pick same length, and count repeated marks.
for(let i=0;i<8;i++)for(let j=0;j<8;j++){
 if(i===j)continue;const a=vals[i],b=vals[j];if(a[1]===b[1])continue;
 const choices=[a[0],b[0],"두 기호의 길이가 같아요"];
 addQ("rhythm",a[0]+"와 "+b[0]+" 중 길이가 더 긴 것은?",a[1]>b[1]?a[0]:b[0],choices.filter(x=>x!==(a[1]>b[1]?a[0]:b[0])),a[0]+"는 "+beats(a[1])+", "+b[0]+"는 "+beats(b[1])+"이에요. (4분음표=1박)");
}
for(const [n,h] of fingers)for(const [n2,h2] of fingers){
 if(n===n2)continue;const changed=[...h2.filter(x=>!h.includes(x)),...h.filter(x=>!h2.includes(x))];if(changed.length!==1)continue;
 const hole=changed[0];addQ("recorder",n+"에서 "+n2+"로 바꿀 때, "+(hole===0?"뒷구멍":"앞쪽 "+hole+"번 구멍")+"은?",h2.includes(hole)?"막아요":"열어요",[h2.includes(hole)?"열어요":"막아요"],n2+"를 불 때 해당 구멍을 "+(h2.includes(hole)?"막아요.":"열어요."),{holes:h2});
}

// Different practice formats: symbol recognition, simple comparisons and 1-step choices.
const signs=[["p","여리게"],["mp","조금 여리게"],["mf","조금 세게"],["f","세게"]];
for(let i=0;i<signs.length;i++)for(let j=i+1;j<signs.length;j++){
 const a=signs[i],b=signs[j];
 addQ("dynamics",a[0]+"와 "+b[0]+" 중 더 세게 연주하는 기호는?",b[0],[a[0]],a[0]+"는 "+a[1]+", "+b[0]+"는 "+b[1]+"예요.");
 addQ("dynamics",a[0]+"와 "+b[0]+" 중 더 여리게 연주하는 기호는?",a[0],[b[0]],a[0]+"는 "+a[1]+", "+b[0]+"는 "+b[1]+"예요.");
 addQ("dynamics",a[0]+"에서 "+b[0]+"로 바뀌면 소리의 세기는?","더 세게",["더 여리게","같은 세기"],b[0]+"가 "+a[0]+"보다 센 표시예요.");
 addQ("dynamics",b[0]+"에서 "+a[0]+"로 바뀌면 소리의 세기는?","더 여리게",["더 세게","같은 세기"],a[0]+"가 "+b[0]+"보다 여린 표시예요.");
}
for(const [g,meaning] of signs){
 addQ("dynamics","악보에 "+g+"가 보이면 어떻게 박수 치면 좋을까요?",meaning,signs.filter(x=>x[0]!==g).map(x=>x[1]),g+"는 "+meaning+" 표현하라는 뜻이에요.");
 addQ("dynamics","노래를 "+meaning+" 부르라는 표시를 고르세요.",g,signs.filter(x=>x[0]!==g).map(x=>x[0]),g+"는 "+meaning+"예요.");
}
for(const [s,a,w,y] of [
 ["박수를 조금씩 강하게 칠 때","점점 세게",["점점 여리게","빠르게","느리게"],"셈여림을 조금씩 세게 표현해요."],
 ["박수를 조금씩 약하게 칠 때","점점 여리게",["점점 세게","빠르게","느리게"],"셈여림을 조금씩 여리게 표현해요."],
 ["천천히 걷듯 연주하는 표시","안단테",["알레그로","포르테","피아노"],"안단테는 걸어가는 듯한 빠르기예요."],
 ["빠른 걸음처럼 연주하는 표시","알레그로",["안단테","포르테","피아노"],"알레그로는 빠르게예요."],
 ["소리의 크기는 그대로 두고 음악이 더 빠르게 바뀌었다면","빠르기 변화",["셈여림 변화","음높이 변화","악기 변화"],"빠르기만 달라졌어요."],
 ["속도는 그대로 두고 소리만 커졌다면","셈여림 변화",["빠르기 변화","음높이 변화","박자 변화"],"소리의 세기가 달라졌어요."]
])addQ(s.includes("빠르")||s.includes("걷")||s.includes("걸음")?"tempo":"dynamics",s+"에 알맞은 답은?",a,w,y);
const daech=["태평소","나발","나각","용고","징","자바라"];
for(let i=0;i<daech.length;i++){
 let n=daech[i],isWind=i<3;
 addQ("daechwita","대취타에서 "+n+"는 불어서 연주하나요, 쳐서 연주하나요?",isWind?"불어서 연주":"쳐서 연주",[isWind?"쳐서 연주":"불어서 연주"],n+"는 "+(isWind?"불어서":"쳐서")+" 연주해요.");
 addQ("daechwita","대취타 악기 중 "+n+"와 같은 방법으로 소리 내는 대표 악기는?",daech[(isWind?0:3)+((i%3+1)%3)],daech.filter((x,j)=>(j<3)!==isWind),n+"는 "+(isWind?"취악기":"타악기")+"예요.");
}
for(let i=0;i<3;i++)for(let j=3;j<6;j++){
 addQ("daechwita",daech[i]+"와 "+daech[j]+" 중 취악기는?",daech[i],[daech[j]],daech[i]+"는 불어서 연주해요.");
 addQ("daechwita",daech[i]+"와 "+daech[j]+" 중 타악기는?",daech[j],[daech[i]],daech[j]+"는 쳐서 연주해요.");
}
for(const [q,a,w,y] of [
 ["왕의 행렬을 표현하는 장면에 어울리는 우리나라 전통 음악은?","대취타",["자장가","라데츠키 행진곡","피아노 소나타"],"대취타는 왕의 행차 등에 연주했어요."],
 ["라데츠키 행진곡을 들으며 일정한 박을 느낄 수 있는 활동은?","박에 맞춰 박수 치기",["아무 때나 박수 치기","음악과 다른 속도로 걷기","박을 무시하기"],"일정한 박에 맞춰 박수를 쳐요."],
 ["라데츠키 행진곡과 대취타 중 우리나라 전통 음악은?","대취타",["라데츠키 행진곡"],"대취타는 우리나라 전통 음악이에요."],
 ["라데츠키 행진곡과 대취타 중 서양 관현악으로 감상한 곡은?","라데츠키 행진곡",["대취타"],"라데츠키 행진곡은 서양 관현악으로 연주하는 행진곡이에요."],
 ["운동장에서 일정한 걸음으로 행진할 때 어울리는 음악은?","행진곡",["자장가","박이 불규칙한 음악","아주 느린 명상 음악"],"행진곡은 걸음에 맞추기 좋아요."],
 ["행진곡에 맞추어 걷다가 음악이 여려졌어요. 걸음의 속도는 꼭 느려져야 할까요?","아니요, 셈여림과 빠르기는 달라요",["네, 항상 느려져요","네, 음악이 멈춰요"],"셈여림과 빠르기는 다른 요소예요."]
])addQ(q.includes("대취타")||q.includes("왕")?"daechwita":"march",q,a,w,y);
for(let n=0;n<vals.length;n++)for(let m=0;m<vals.length;m++){
 if(n===m||vals[n][1]!==vals[m][1]*2)continue;let a=vals[n],b=vals[m];
 addQ(n<4?"notes":"rests",a[0]+" 한 개와 길이가 같은 "+b[0]+"는 몇 개인가요?","2개",["1개","3개","4개"],a[0]+" 한 개의 길이는 "+b[0]+" 두 개와 같아요.");
}
for(let i=0;i<8;i++){
 let a=vals[i],same=vals.find((x,j)=>x[1]===a[1]&&i!==j);
 addQ(i<4?"notes":"rests",a[0]+"와 길이가 같은 "+(i<4?"쉼표":"음표")+"는?",same[0],vals.filter((x,j)=>(i<4?j>=4:j<4)&&x!==same).map(x=>x[0]),"두 기호의 길이는 같아요.");
}
// Instrument family matching, where each prompt has just one correct choice.
const famGroups=[["western",["바이올린","첼로","기타"],["플루트","트럼펫","리코더","클라리넷"],["트라이앵글","큰북","실로폰","탬버린"]],["korean",["가야금","거문고","해금"],["대금","소금","피리","태평소"],["장구","북","꽹과리","징"]]];
for(const [c,...groups] of famGroups)for(let i=0;i<groups.length;i++)for(const n of groups[i]){
 addQ(c,n+"는 어떤 종류의 악기인가요?",["현악기","관악기","타악기"][i],["현악기","관악기","타악기"].filter((x,j)=>j!==i),n+"는 "+["현악기","관악기","타악기"][i]+"예요.");
 for(let j=0;j<groups.length;j++)if(j!==i)addQ(c,n+"와 "+groups[j][0]+" 중 "+["현악기","관악기","타악기"][i]+"는?",n,[groups[j][0]],n+"는 "+["현악기","관악기","타악기"][i]+"예요.");
}

// Pick a diverse, deterministic 600-item bank using all concepts, avoiding duplicate prompt+visual.
const seen=new Set();const pools={};for(const q of BANK){
 const key=JSON.stringify([q.q,q.glyph,q.staff,q.holes,q.instrument]);if(seen.has(key))continue;seen.add(key);
 // Remove compare questions that rely on ambiguous similar names or playing techniques.
 if(q.q.includes("와 연주법이 다른 악기를"))continue;
 (pools[q.concept]??=[]).push(q);
}
const MUSIC_BANK=[];let remaining=Object.values(pools).reduce((n,p)=>n+p.length,0);
for(let i=0;MUSIC_BANK.length<600&&remaining>0;i++)for(const c of Object.keys(LESSONS)){if(pools[c]?.[i]&&MUSIC_BANK.length<600){MUSIC_BANK.push(pools[c][i]);remaining--}}
if(MUSIC_BANK.length!==600)throw Error("Bank must be 600: "+MUSIC_BANK.length);
MUSIC_BANK.forEach((q,i)=>q.id="M"+String(i+1).padStart(3,"0"));

// Visual rhythm edition. Keep saved question IDs and concept assignments intact.
const rhythmSymbols=vals.map(([name,units,glyph])=>({name,units,glyph}));
function setVisual(q,prompt,choices,answer,why,visual={}){
 const shift=Number(q.id.slice(1))%choices.length;
 const opts=choices.slice(shift).concat(choices.slice(0,shift));
 delete q.glyph;delete q.bar;delete q.piano;delete q.staff;
 Object.assign(q,{q:prompt,opts,a:opts.indexOf(answer),why,...visual});
}
const noteSet=rhythmSymbols.slice(0,4),restSet=rhythmSymbols.slice(4);
const barPatterns=[];
for(let meter=2;meter<=4;meter++)for(let a=0;a<8;a++)for(let b=0;b<8;b++){
 const parts=[rhythmSymbols[a],rhythmSymbols[b]],left=2*meter-parts.reduce((n,p)=>n+p.units,0);
 if(left<=0)continue;
 for(const group of [noteSet,restSet]){
  const needed=group.find(p=>p.units===left);
  if(needed)for(let slot=0;slot<3;slot++){
   const marks=parts.map(p=>p.glyph);marks.splice(slot,0,"?");
   barPatterns.push({meter,marks,needed,group});
  }
 }
}
let visualBarIndex=0,visualRhythmIndex=0,visualNoteIndex=0,visualRestIndex=0,staffPianoIndex=0;
function barQuestion(q,group){
 const candidates=group?barPatterns.filter(v=>v.group===group):barPatterns;
 const b=candidates[(visualBarIndex++*13)%candidates.length];
 setVisual(q,"빈자리에 알맞은 "+(b.group===noteSet?"음표":"쉼표")+"를 골라 마디를 완성해요.",b.group.map(v=>v.glyph),b.needed.glyph,
  b.needed.name+"를 넣으면 "+b.meter+"/4박자의 한 마디가 완성돼요.",{bar:{meter:b.meter,marks:b.marks}});
}
const rhythmGroups=[];
for(let i=0;i<8;i++)for(let j=0;j<8;j++){
 const a=rhythmSymbols[i],b=rhythmSymbols[j],len=a.units+b.units;
 if(len<=8)rhythmGroups.push({marks:[a.glyph,b.glyph],units:len});
}
for(const q of MUSIC_BANK){
 const c=q.concept;
 if(c==="notes"||c==="rests"){
  const group=c==="notes"?noteSet:restSet,ix=c==="notes"?visualNoteIndex++:visualRestIndex++;
  // Keep a small number of basic symbol and beat-recognition questions.
  if(q.glyph||ix<4)continue;
  if(ix%3===0){
   const source=(c==="notes"?restSet:noteSet)[ix%4],target=group.find(p=>p.units===source.units);
   setVisual(q,"그림의 기호와 길이가 같은 "+(c==="notes"?"음표":"쉼표")+"는?",group.map(v=>v.glyph),target.glyph,"두 기호의 길이는 같아요.",{glyph:source.glyph});
  }else barQuestion(q,group);
 }else if(c==="meter"){
  if(!/남은|채우|넣었|다음에 들어갈|가득/.test(q.q))continue;
  barQuestion(q);
 }else if(c==="rhythm"){
  if(visualRhythmIndex++%2===0){barQuestion(q);continue;}
  const r=rhythmGroups[(visualRhythmIndex*11)%rhythmGroups.length];
  const equals=rhythmGroups.filter(v=>v.units===r.units&&v.marks.join("")!==r.marks.join(""));
  if(!equals.length){barQuestion(q);continue}
  const target=equals[visualRhythmIndex%equals.length],wrong=[];
  for(const g of rhythmGroups){if(g.units!==r.units&&!wrong.some(x=>x.units===g.units)&&wrong.length<3)wrong.push(g)}
  setVisual(q,"그림과 같은 길이의 리듬을 골라요.",[target,...wrong].map(v=>v.marks.join("  ")),target.marks.join("  "),"두 리듬은 같은 길이 동안 연주해요.",{glyph:r.marks.join("  ")});
 }else if(c==="staff"&&staffPianoIndex++%4===0){
  const n=Math.floor((staffPianoIndex-1)/4)%8,notes=["도","레","미","파","솔","라","시","높은 도"];
  const wrong=notes.filter(x=>x!==notes[n]).slice(Math.max(0,n-2),Math.max(0,n-2)+3);
  setVisual(q,"빛나는 피아노 건반의 계이름은 무엇인가요?",[notes[n],...wrong],notes[n],"빛나는 흰 건반은 "+notes[n]+"예요.",{piano:n});
 }
 // Fix awkward generated wording without changing meaning.
 for(const k of ["q","why","h"]){q[k]=q[k].replaceAll("돋보리","돋보기").replace(/예요\.(?:\.)+/g,"예요.").replace(/요\.\./g,"요.").replace(/([가-힣])예요\./g,(m,ch)=>{const t=(ch.charCodeAt(0)-44032)%28;return t===0?ch+"예요.":ch+"이에요."})}
}
// Repair Korean case-particle endings in generated prompts and explanations.
const musicNouns=["바이올린","플루트","트럼펫","피아노","리코더","트라이앵글","실로폰","큰북","첼로","탬버린","기타","클라리넷","장구","가야금","징","대금","해금","거문고","소금","피리","꽹과리","북","태평소","나발","나각","용고","자바라","텅잉","셈여림","빠르기","안단테","알레그로","온음표","2분음표","4분음표","8분음표","온쉼표","2분쉼표","4분쉼표","8분쉼표","높은 도","높은 레","높은 미","높은 파","낮은 도","도","레","미","파","솔","라","시"];
const particleRe=new RegExp("("+musicNouns.join("|")+")(는|은|를|을|와|과|가|이)(?=\\s|[,.?!’”]|$)","g");
function polishMusicKorean(value){return value.replace(particleRe,(m,n,p)=>{
 const ch=n.at(-1),c=ch.charCodeAt(0),final=c>=44032&&c<=55203&&(c-44032)%28!==0;
 return n+((p==="는"||p==="은")?(final?"은":"는"):(p==="를"||p==="을")?(final?"을":"를"):(p==="와"||p==="과")?(final?"과":"와"):(final?"이":"가"));
}).replace(/(해요|켜요|불어요|눌러요|두드려요|뜯어요|맞춰요)\.에요\./g,"$1.").replace(/요\.\./g,"요.")}
for(const q of MUSIC_BANK){
 for(const k of ["q","why","h"])q[k]=polishMusicKorean(q[k]);
 q.opts=q.opts.map(polishMusicKorean);
 if(q.why.includes(" — "))q.why=q.why.split(" — ")[0]+" — "+q.opts[q.a]+(q.opts[q.a].endsWith(".")?"":".");
}
const bankFor=c=>MUSIC_BANK.filter(q=>q.concept===c);
const basicUnused=MUSIC_BANK.slice();
function takeMixed(n,offset=0){
 const keys=["staff","recorder","dynamics","tempo","western","korean","march","daechwita","notes","staff","recorder","western","rests","dynamics","korean","meter","tempo","rhythm","daechwita","march"],out=[];
 while(out.length<n){let found=false;for(let k=0;k<keys.length&&out.length<n;k++){const c=keys[(k+offset)%keys.length],i=basicUnused.findIndex(q=>q.concept===c);if(i>=0){out.push(basicUnused.splice(i,1)[0]);found=true}}if(!found)break}
 return out;
}
// A full expedition is 120 island missions + 12 sanctuary missions.
const islandBasics=["staff","recorder","dynamics","tempo","western","korean","march","daechwita"];
const rhythmBasics=["notes","rests","meter","rhythm"];
function islandMissions(r){
 const concepts=[...islandBasics,...rhythmBasics.filter((_,j)=>j!==r%4),...Array.from({length:3},(_,j)=>islandBasics[(r*2+j)%islandBasics.length])];
 // Distribute the visual rhythm exercises through the adventure, not in a block.
 const order=[0,1,8,2,3,9,4,5,10,6,7,11,12,13];
 const topics=order.map(j=>concepts[(j+r*3)%concepts.length]);
 topics.push(rhythmBasics[r%4],...Array.from({length:5},(_,j)=>islandBasics[(r*3+j)%islandBasics.length]));
 return topics.map(c=>{const i=basicUnused.findIndex(q=>q.concept===c);return basicUnused.splice(i<0?0:i,1)[0]});
}
for(let r=0;r<6;r++){REGIONS[r].qs=islandMissions(r);REGIONS[r].theme="몬스터 탐험 · 음악 종합 미션";}
for(let r=0;r<6;r++){REGIONS[r].evo=takeMixed(1,r)[0];EVOLUTION_EXTRA[r]=takeMixed(21,r);}
FINAL.splice(0,FINAL.length,...takeMixed(12));RARE.splice(0,RARE.length,...takeMixed(12,3));
