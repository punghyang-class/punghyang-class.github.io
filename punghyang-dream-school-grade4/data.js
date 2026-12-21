const FACILITIES=[
{id:"library",name:"만화·보드게임 카페",en:"Comics & Board Games",icon:"🎲",desc:"친구와 보드게임을 하고 좋아하는 만화책을 읽는 곳",cost:260,upgrade:210,advanced:"만화게임 타워",art:1,high:2,kind:"시설"},
{id:"aquarium",name:"아케이드 오락실",en:"Arcade Center",icon:"🕹️",desc:"리듬 게임, 레이싱 게임에 도전하는 아케이드",cost:320,upgrade:250,advanced:"VR 어드벤처 센터",art:3,high:4,kind:"시설"},
{id:"park",name:"풋살·농구 코트",en:"Sports Court",icon:"⚽",desc:"친구들과 축구와 농구를 즐기는 멀티 코트",cost:330,upgrade:260,advanced:"스포츠 챔피언 아레나",art:5,high:6,kind:"시설"},
{id:"music",name:"K-POP 댄스룸",en:"Dance Studio",icon:"🎤",desc:"좋아하는 춤을 연습하고 팀 공연을 준비하는 공간",cost:280,upgrade:220,advanced:"댄스 콘서트 스테이지",art:7,high:8,kind:"시설"},
{id:"garden",name:"스플래시 워터파크",en:"Splash Water Park",icon:"💦",desc:"시원한 물놀이와 신나는 미끄럼틀을 즐기는 곳",cost:210,upgrade:180,advanced:"메가 슬라이드 워터파크",art:9,high:10,kind:"시설"},
{id:"stars",name:"팝콘 미니 영화관",en:"Mini Cinema",icon:"🍿",desc:"친구들과 팝콘을 먹으며 영화를 보는 공간",cost:290,upgrade:230,advanced:"멀티플렉스 시네마",art:11,high:12,kind:"시설"},
{id:"cafe",name:"아이스크림 디저트 카페",en:"Dessert Café",icon:"🍦",desc:"아이스크림, 빙수, 초콜릿을 즐기는 디저트 공간",cost:230,upgrade:190,advanced:"스위트 디저트월드",art:13,high:14,kind:"시설"},
{id:"dining",name:"분식·피자 푸드홀",en:"Snack & Pizza Hall",icon:"🍕",desc:"떡볶이, 피자, 라면 등 인기 메뉴가 있는 식당",cost:270,upgrade:220,advanced:"월드 푸드파크",art:15,high:16,kind:"시설"},
{id:"fountain",name:"트램펄린·클라이밍 파크",en:"Trampoline Park",icon:"🤸",desc:"방방 뛰고 오르는 신나는 실내외 놀이터",cost:90,art:17,kind:"꾸미기"},
{id:"treehouse",name:"굿즈 팝업숍",en:"Goods Pop-up Shop",icon:"🧸",desc:"키링, 스티커, 캐릭터 굿즈를 구경하는 곳",cost:110,art:18,kind:"꾸미기"},
{id:"playground",name:"친구 사진 포토부스",en:"Photo Booth",icon:"📸",desc:"친구들과 네 컷 사진을 남기는 포토존",cost:120,art:19,kind:"꾸미기"}
];
const W=(q,opts,a,h,why,l="중간")=>({k:"word",t:"choice",q,opts,a,h,why,l});
const T=(q,a,h,why,l="중간")=>({k:"word",t:"type",q,a:[a],h,why,l,placeholder:"영어 단어 입력"});
const O=(q,opts,a,h,why,l="중간")=>({k:"sentence",t:"order",q,opts,a,h,why,l});
const SENT=(q,a,h,why,l="도전")=>({k:"sentence",t:"type",q,a:Array.isArray(a)?a:[a],h,why,l,placeholder:"영어 문장 입력"});
const AVATARS=[
{name:"깔끔한 가르마",art:0},{name:"긴 생머리",art:1},{name:"곱슬머리",art:2},{name:"단발머리",art:3},
{name:"스윕 헤어",art:4},{name:"긴 웨이브",art:5},{name:"짧은 안경 스타일",art:6},{name:"높은 포니테일",art:7}
];
const OUTFITS=[
{name:"네이비 바시티",cost:0},{name:"민트 스트리트",cost:2},{name:"오렌지 후디",cost:3},{name:"핑크 봄버",cost:3},
{name:"스포츠 트랙수트",cost:4},{name:"퍼플 스테이지",cost:5},{name:"스페이스 점프수트",cost:6},{name:"아트 클럽",cost:6},
{name:"e스포츠 팀웨어",cost:5},{name:"오션 스트리트",cost:4},{name:"옐로 레인코트",cost:3},{name:"실버 테크웨어",cost:6},
{name:"농구 유니폼",cost:4},{name:"파스텔 니트",cost:3},{name:"탐험가 룩",cost:5},{name:"블랙 콘서트",cost:6}
];
const GEAR=[
{name:"블루 캡",cost:2,slot:"head"},{name:"라벤더 헤드폰",cost:3,slot:"head"},{name:"골드 선글라스",cost:3,slot:"face"},{name:"민트 백팩",cost:3,slot:"bag"},
{name:"골드 스타 배지",cost:2,slot:"badge"},{name:"스타 크로스백",cost:3,slot:"bag"},{name:"핑크 리본 핀",cost:2,slot:"head"},{name:"실버 스타 크라운",cost:4,slot:"head"},
{name:"게이밍 헤드셋",cost:4,slot:"head"},{name:"선샤인 버킷햇",cost:3,slot:"head"},{name:"하트 선글라스",cost:3,slot:"face"},{name:"메탈릭 미니백",cost:4,slot:"bag"},
{name:"번개 배지",cost:2,slot:"badge"},{name:"개구리 헤어핀",cost:2,slot:"head"},{name:"여우 백팩",cost:4,slot:"bag"},{name:"레인보우 캡",cost:3,slot:"head"}
];
const ITEMS=[
{id:"teacher",name:"우리 반 선생님",en:"Teacher",icon:"👩‍🏫",desc:"꿈의 학교 담임 선생님",art:8,sheet:"people",staff:true},
{id:"musicteacher",name:"댄스·음악 선생님",en:"Dance & Music Teacher",icon:"🎧",desc:"댄스와 음악을 함께 즐겨요",art:9,sheet:"people",staff:true},
{id:"gardener",name:"스포츠 코치 선생님",en:"Sports Coach",icon:"🏀",desc:"우리 학교 스포츠 팀 코치",art:10,sheet:"people",staff:true},
{id:"artteacher",name:"미술 선생님",en:"Art Teacher",icon:"🎨",desc:"상상력을 키우는 아트 클래스",art:11,sheet:"people",staff:true},
{id:"bus",name:"컬러 스쿨버스",en:"School Bus",icon:"🚌",desc:"캠퍼스를 누비는 스쿨버스",art:0},
{id:"cat",name:"코기 학교 마스코트",en:"Corgi Mascot",icon:"🐶",desc:"친구들을 반겨 주는 강아지",art:1},
{id:"cart",name:"간식 푸드트럭",en:"Snack Truck",icon:"🚚",desc:"쉬는 시간에 맛있는 간식",art:2},
{id:"robot",name:"로봇 안내 친구",en:"Guide Robot",icon:"🤖",desc:"캠퍼스를 안내하는 로봇",art:3},
{id:"vending",name:"간식 자판기",en:"Snack Vending Machine",icon:"🥤",desc:"음료와 간식을 고르는 자판기",art:4},
{id:"skate",name:"컬러 스케이트보드",en:"Skateboard",icon:"🛹",desc:"헬멧과 보호대가 있는 보드",art:5},
{id:"kitty",name:"캠퍼스 고양이",en:"Campus Cat",icon:"🐱",desc:"학교의 사랑스러운 고양이 친구",art:6},
{id:"hamster",name:"햄스터 놀이터",en:"Hamster Habitat",icon:"🐹",desc:"햄스터의 아늑한 집",art:7},
{id:"icecream",name:"아이스크림 카트",en:"Ice Cream Cart",icon:"🍦",desc:"알록달록 달콤한 디저트 카트",art:8},
{id:"basket",name:"농구 챌린지",en:"Basketball Hoop",icon:"🏀",desc:"친구와 자유투 연습",art:9},
{id:"soccer",name:"미니 축구 골대",en:"Soccer Goal",icon:"⚽",desc:"쉬는 시간 슛 챌린지",art:10},
{id:"dj",name:"DJ 뮤직 부스",en:"DJ Booth",icon:"🎵",desc:"신나는 학교 페스티벌",art:11},
{id:"photo",name:"인생네컷 포토부스",en:"Photo Booth",icon:"📸",desc:"친구와 추억을 남겨요",art:12},
{id:"hammock",name:"해먹 라운지",en:"Hammock Lounge",icon:"🌴",desc:"그늘에서 쉬는 힐링 공간",art:13},
{id:"bike",name:"캠퍼스 자전거",en:"Campus Bicycle",icon:"🚲",desc:"안전 헬멧과 함께 섬을 산책",art:14},
{id:"bubbletea",name:"버블티 카트",en:"Bubble Tea Cart",icon:"🧋",desc:"상큼하고 달콤한 버블티",art:15}
];
const SEED=120,LAND_COST=180,LAND_SIZE=4,WORD_REWARD=50,SENT_REWARD=90;

// 초등학교 4학년 공통 생활영어 표현: 학습 주제 19개, 각 어휘 8개와 문장 4개.
const GRADE4_TOPICS=[
["인사와 소개","hello=안녕하세요|goodbye=안녕히 가세요|name=이름|friend=친구|morning=아침|afternoon=오후|night=밤|meet=만나다",[
["안녕! 내 이름은 민수야.","Hi!|I'm|Minsu."],
["만나서 반가워.","Nice|to meet|you."],
["좋은 아침이야.","Good|morning."],
["나중에 보자.","See|you|later."]]],
["기분과 상태","happy=행복한|sad=슬픈|angry=화난|tired=피곤한|fine=잘 지내는|hungry=배고픈|thirsty=목마른|sick=아픈",[
["기분이 어때?","How|are|you?"],
["난 기뻐.","I'm|happy."],
["나는 배가 고파.","I'm|hungry."],
["나는 괜찮아, 고마워.","I'm|fine,|thank you."]]],
["교실 물건","pencil=연필|pen=펜|eraser=지우개|ruler=자|book=책|bag=가방|desk=책상|chair=의자",[
["이것은 무엇이니?","What|is|this?"],
["그것은 연필이야.","It's|a pencil."],
["저것은 책이야.","That's|a book."],
["이건 내 가방이야.","This|is|my bag."]]],
["교실에서 하는 말","open=열다|close=닫다|listen=듣다|look=보다|read=읽다|write=쓰다|stand=서다|sit=앉다",[
["책을 펴세요.","Open|your|book."],
["앉으세요.","Sit|down,|please."],
["일어서세요.","Stand|up,|please."],
["이것을 보세요.","Look|at|this."]]],
["색깔","red=빨간색|blue=파란색|green=초록색|yellow=노란색|black=검은색|white=흰색|pink=분홍색|purple=보라색",[
["무슨 색이니?","What|color|is it?"],
["그건 파란색이야.","It's|blue."],
["나는 빨간색을 좋아해.","I|like|red."],
["이건 초록색 연필이야.","It's|a green|pencil."]]],
["숫자","one=1|two=2|three=3|four=4|five=5|six=6|seven=7|eight=8",[
["연필이 몇 자루니?","How many|pencils?"],
["나는 책 세 권이 있어.","I have|three|books."],
["사과 두 개, 주세요.","Two|apples,|please."],
["난 열 살이야.","I'm|ten|years old."]]],
["시간","clock=시계|time=시간|nine=9|ten=10|eleven=11|twelve=12|o'clock=정각|late=늦은",[
["몇 시니?","What|time|is it?"],
["일곱 시야.","It's|seven|o'clock."],
["열두 시야.","It's|twelve|o'clock."],
["학교 갈 시간이야.","It's time|for|school."]]],
["요일","Monday=월요일|Tuesday=화요일|Wednesday=수요일|Thursday=목요일|Friday=금요일|Saturday=토요일|Sunday=일요일|today=오늘",[
["오늘은 무슨 요일이니?","What day|is it|today?"],
["월요일이야.","It's|Monday."],
["오늘은 금요일이야.","Today|is|Friday."],
["나는 토요일을 좋아해.","I|like|Saturday."]]],
["날씨","sunny=맑은|rainy=비가 오는|cloudy=흐린|windy=바람이 부는|snowy=눈이 오는|hot=더운|cold=추운|warm=따뜻한",[
["날씨가 어때?","How's|the|weather?"],
["맑아.","It's|sunny."],
["오늘은 비가 와.","It's|rainy|today."],
["밖은 추워.","It's|cold|outside."]]],
["가족","mom=엄마|dad=아빠|sister=여자 형제|brother=남자 형제|grandma=할머니|grandpa=할아버지|family=가족|baby=아기",[
["그는 누구니?","Who|is|he?"],
["그녀는 내 엄마야.","She's|my|mom."],
["그는 내 남동생이야.","He's|my|brother."],
["나는 내 가족을 사랑해.","I|love|my family."]]],
["음식과 음료","rice=밥|bread=빵|milk=우유|water=물|juice=주스|pizza=피자|egg=달걀|cake=케이크",[
["너는 피자를 좋아하니?","Do you|like|pizza?"],
["응, 좋아해.","Yes,|I do."],
["난 우유를 좋아해.","I|like|milk."],
["물 좀 주세요.","Water,|please."]]],
["과일과 채소","apple=사과|banana=바나나|orange=오렌지|grape=포도|peach=복숭아|carrot=당근|tomato=토마토|potato=감자",[
["너는 사과를 좋아하니?","Do you|like|apples?"],
["아니, 좋아하지 않아.","No,|I don't."],
["나는 바나나를 좋아해.","I|like|bananas."],
["이것은 사과야.","This|is|an apple."]]],
["동물","dog=개|cat=고양이|rabbit=토끼|bird=새|fish=물고기|bear=곰|lion=사자|tiger=호랑이",[
["저것은 무엇이니?","What|is|that?"],
["그것은 호랑이야.","It's|a tiger."],
["나는 고양이를 좋아해.","I|like|cats."],
["새가 날 수 있어.","A bird|can|fly."]]],
["몸","head=머리|eye=눈|ear=귀|nose=코|mouth=입|hand=손|arm=팔|leg=다리",[
["네 코를 만져 봐.","Touch|your|nose."],
["손을 들어 봐.","Raise|your|hand."],
["입을 벌려.","Open|your|mouth."],
["네 눈을 감아.","Close|your|eyes."]]],
["옷과 신발","hat=모자|shirt=셔츠|pants=바지|dress=원피스|skirt=치마|shoes=신발|socks=양말|coat=코트",[
["이것은 내 모자야.","This|is|my hat."],
["빨간 셔츠를 입어 봐.","Put on|the red|shirt."],
["나는 파란색 신발이 있어.","I have|blue|shoes."],
["그 모자는 어디에 있니?","Where|is|the hat?"]]],
["할 수 있는 것","swim=수영하다|run=달리다|jump=뛰다|dance=춤추다|sing=노래하다|draw=그리다|fly=날다|ride=타다",[
["너는 수영할 수 있니?","Can|you|swim?"],
["응, 할 수 있어.","Yes,|I can."],
["아니, 할 수 없어.","No,|I can't."],
["나는 춤출 수 있어.","I|can|dance."]]],
["장소와 위치","in=~안에|on=~위에|under=~아래에|next to=~옆에|box=상자|table=탁자|room=방|school=학교",[
["내 책은 어디에 있니?","Where|is|my book?"],
["그것은 책상 위에 있어.","It's|on|the desk."],
["그것은 상자 안에 있어.","It's|in|the box."],
["그것은 의자 아래에 있어.","It's|under|the chair."]]],
["지금 하는 일","eating=먹고 있는|reading=읽고 있는|sleeping=자고 있는|playing=놀고 있는|running=달리고 있는|singing=노래하고 있는|dancing=춤추고 있는|drawing=그리고 있는",[
["너는 무엇을 하고 있니?","What|are you|doing?"],
["나는 책을 읽고 있어.","I'm|reading|a book."],
["그는 자고 있어.","He's|sleeping."],
["그녀는 노래하고 있어.","She's|singing."]]],
["쇼핑과 부탁","money=돈|dollar=달러|buy=사다|want=원하다|please=부탁해요|help=돕다|shop=가게|umbrella=우산",[
["얼마예요?","How much|is it?"],
["오 달러예요.","It's|five|dollars."],
["이것을 주세요.","This one,|please."],
["여기 있습니다.","Here|you|are."]]]
];
function grade4Vocab(encoded,seed=0){
 const rows=encoded.split("|").map(x=>x.split("="));
 return rows.map(([en,ko],i)=>{
  const distractors=[1,3,5].map(k=>rows[(i+k)%rows.length][0]);
  if(i%4===2&&/^[a-z]{3,6}$/.test(en)){
   const chars=[...en];let v=(seed+1)*151+i*997;
   for(let j=chars.length-1;j>0;j--){v=(Math.imul(v,1664525)+1013904223)>>>0;const k=v%(j+1);[chars[j],chars[k]]=[chars[k],chars[j]]}
   if(chars.join("")===en)chars.reverse();
   if(chars.join("")!==en)return T("글자를 바르게 배열해 보세요.\n"+chars.join(" · ").toUpperCase()+" → "+ko,en,en[0].toUpperCase()+"로 시작해요.",en+" = "+ko,"쉬움");
  }
  const answer=(i+seed)%4,opts=distractors.slice();opts.splice(answer,0,en);
  return W("‘"+ko+"’에 맞는 영어는?",opts,answer,en[0].toUpperCase()+"로 시작해요.",en+" = "+ko,"쉬움");
 });
}
function grade4Sentences(rows){
 return rows.map(([ko,chunks],i)=>{
  const parts=chunks.split("|"),answer=parts.join(" ");
  if(i===0){
   const opts=rows.map(r=>r[1].split("|").join(" "));
   return {...W("‘"+ko+"’에 맞는 영어 문장은?",opts,i,parts[0]+"(으)로 시작해요.",answer,"쉬움"),k:"sentence"};
  }
  const indexes=parts.map((_,j)=>j).reverse();
  if(i===2&&indexes.length>2)indexes.push(indexes.shift());
  return O("‘"+ko+"’",indexes.map(j=>parts[j]),parts.map((_,j)=>indexes.indexOf(j)),parts[0]+"(으)로 시작해요.",answer,"쉬움");
 });
}
const MAIN=GRADE4_TOPICS.flatMap(([topic,words,phrases],i)=>{
 const v=grade4Vocab(words,i),s=grade4Sentences(phrases),all=[];
 for(let n=0;n<4;n++)all.push({...v[2*n],topic},{...v[2*n+1],topic},{...s[n],topic});
 return all;
});
// 별도 보너스 문제: 친숙한 생활 어휘 12개 주제, 각 6개.
const GRADE4_BONUS_TOPICS=[
["숫자 더 배우기","thirteen=13|fourteen=14|fifteen=15|sixteen=16|seventeen=17|eighteen=18"],
["모양","circle=원|square=정사각형|triangle=삼각형|star=별|heart=하트|rectangle=직사각형"],
["교통","bus=버스|car=자동차|bike=자전거|train=기차|boat=보트|plane=비행기"],
["우리 동네","park=공원|zoo=동물원|library=도서관|hospital=병원|store=상점|bank=은행"],
["운동","soccer=축구|baseball=야구|basketball=농구|tennis=테니스|golf=골프|taekwondo=태권도"],
["자연","tree=나무|flower=꽃|sea=바다|river=강|mountain=산|cloud=구름"],
["집","door=문|window=창문|bed=침대|sofa=소파|kitchen=부엌|bathroom=화장실"],
["동물 친구","duck=오리|cow=소|pig=돼지|horse=말|monkey=원숭이|elephant=코끼리"],
["계절과 하늘","spring=봄|summer=여름|fall=가을|winter=겨울|sun=태양|moon=달"],
["간식","cookie=쿠키|ice cream=아이스크림|sandwich=샌드위치|chocolate=초콜릿|candy=사탕|cheese=치즈"],
["색깔 더 배우기","brown=갈색|gray=회색|gold=금색|silver=은색|sky blue=하늘색|dark blue=짙은 파란색"],
["놀이와 미술","ball=공|kite=연|doll=인형|toy=장난감|paint=물감|crayon=크레용"]
];
const BONUS=GRADE4_BONUS_TOPICS.flatMap(([topic,words],i)=>grade4Vocab(words,i+30).map(q=>({...q,topic})));
const MAIN_TOTAL=MAIN.length,BONUS_TOTAL=BONUS.length,ALL_TOTAL=MAIN_TOTAL+BONUS_TOTAL;
