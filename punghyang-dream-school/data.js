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
const GROUPS=[
[W("‘일주일에 두 번’에 해당하는 표현은?",["once a day","twice a week","three times a week","every morning"],1,"twice는 두 번이라는 뜻이에요.","twice a week = 일주일에 두 번","쉬움"),T("뒤섞인 글자를 바르게 배열해 ‘연습하다’라는 단어를 만드세요.\nC · P · T · A · I · R · C · E","practice","p로 시작하고 -tice로 끝나요.","practice: 연습하다"),O("‘너는 얼마나 자주 운동하니?’",["exercise?","often","How","do you"],[2,1,3,0],"How often으로 시작해요.","How often do you exercise?")],
[W("‘학교 맞은편에’의 뜻에 맞는 영어 표현을 고르세요.",["next to the school","in front of the school","across from the school","behind the school"],2,"across from은 ~의 맞은편에.","across from the school = 학교 맞은편에"),T("L · I · R · B · A · R · Y → 도서관","library","lib로 시작해요.","library: 도서관","쉬움"),O("‘서점은 은행 옆에 있어요.’",["next to","the bank.","is","The bookstore"],[3,2,0,1],"The bookstore + is + 위치 표현.","The bookstore is next to the bank.")],
[W("‘가볍다’와 반대되는 단어는?",["tall","heavy","fast","short"],1,"무게의 반대말이에요.","light ↔ heavy (가벼운 ↔ 무거운)","쉬움"),W("Which word means ‘더 큰’?",["big","biger","biggest","bigger"],3,"big의 비교급은 g를 한 번 더 써요.","big → bigger"),O("‘이 책은 저 책보다 두껍다.’",["that book.","thicker","This book","than","is"],[2,4,1,3,0],"비교급 뒤에 than을 써요.","This book is thicker than that book.")],
[W("Which word means ‘전통적인’?",["different","traditional","wonderful","important"],1,"tradition은 전통이에요.","traditional = 전통적인"),T("P · A · N · T · I · I · N · G → 그림, 회화","painting","paint는 그림을 그리다.","painting: 그림"),O("‘정말 아름다운 그림이구나!’",["beautiful","What","painting!","a"],[1,3,0,2],"What a + 형용사 + 명사!","What a beautiful painting!")],
[W("‘그리다’의 과거형은?",["drawed","draws","drew","draw"],2,"불규칙 과거형이에요.","draw → drew"),T("G · T · B · O · H · U → buy의 과거형","bought","b로 시작하고 -ght로 끝나요.","buy → bought"),O("‘누가 이 그림을 그렸니?’",["this","Who","painting?","drew"],[1,3,0,2],"Who + 과거형 동사 + 목적어?","Who drew this painting?")],
[W("‘재활용하다’라는 뜻은?",["recycle","reuse","reduce","remove"],0,"물건을 다시 원료로 활용하는 것을 말해요.","recycle = 재활용하다","쉬움"),W("We use less water because we want to ____ water. 알맞은 단어는?",["waste","save","throw","break"],1,"물을 덜 사용하는 것은 물을 아끼는 행동이에요.","save water = 물을 절약하다"),SENT("주어진 단어를 사용해 ‘우리는 물을 절약해야 해.’를 영어로 쓰세요.\n(We / should / save / water)","We should save water.","should 다음에 동사원형을 써요.","We should save water.")],
[W("‘가을’에 해당하는 영어 단어는?",["spring","summer","fall","winter"],2,"나뭇잎이 떨어지는 계절이에요.","fall = 가을 (autumn과 같은 뜻)","쉬움"),T("S · O · N · W · F · L · A · K · E → 눈송이","snowflake","snow + flake로 이루어진 낱말이에요.","snowflake: 눈송이"),O("‘나는 눈사람을 만들고 싶어.’",["a snowman.","I","to","want","make"],[1,3,2,4,0],"I want to + 동사원형.","I want to make a snowman.")],
[W("어떤 것이 다른 나라의 ‘문화’를 뜻할까요?",["country","culture","climate","customize"],1,"culture는 생활 방식과 예술 등을 포함해요.","culture = 문화"),W("A place where people look at paintings and old things. 어떤 장소일까요?",["a restaurant","a stadium","a museum","a bakery"],2,"그림과 오래된 물건을 볼 수 있는 곳이에요.","museum = 박물관"),O("‘나는 어제 박물관에 갔어.’",["to","yesterday.","I","the museum","went"],[2,4,0,3,1],"went는 go의 과거형이에요.","I went to the museum yesterday.")],
[W("‘생각, 의견’이라는 뜻의 단어는?",["opinion","operation","option","opposite"],0,"I think...는 의견을 말할 때 쓰는 표현이에요.","opinion = 의견"),T("G · E · A · R · E → 동의하다","agree","I agree. 나도 동의해.","agree: 동의하다"),SENT("‘나도 그렇게 생각해.’를 주어진 단어로 쓰세요.\n(I / think / so / too)","I think so, too.","동의할 때 I think so, too.라고 말해요.","I think so, too.")],
[W("‘환경’이라는 의미의 영어 단어는?",["energy","environment","engine","entrance"],1,"자연과 우리를 둘러싼 생활 공간을 말해요.","environment = 환경"),W("Which word means ‘쓰레기’?",["treasure","trash","travel","trade"],1,"쓰레기를 줍는 표현은 pick up trash예요.","trash = 쓰레기","쉬움"),SENT("‘쓰레기를 줍자.’를 주어진 단어로 쓰세요.\n(Let's / pick / up / trash)","Let's pick up trash.","'Let's' 다음에 동사원형을 써요.","Let's pick up trash.")],
[W("카페테리아에서 ‘얼마인가요?’라고 묻는 표현은?",["How long?","How often?","How many?","How much?"],3,"가격을 물을 땐 How much ...?","How much? = 얼마인가요?"),T("D · E · S · S · E · R · T → 식사 후의 디저트","dessert","사막 desert와 달리 s가 두 개예요.","dessert: 디저트"),O("‘이 샌드위치는 얼마인가요?’",["is","this sandwich?","much","How"],[3,2,0,1],"How much is + 물건?","How much is this sandwich?")],
[W("‘재사용할 수 있는’의 의미를 가진 단어는?",["reusable","unable","unusual","useful"],0,"re-는 다시라는 뜻이에요.","reusable = 재사용할 수 있는","도전"),W("Which word means ‘보호하다’?",["produce","protect","practice","prepare"],1,"환경을 보호하다 = protect the environment.","protect = 보호하다","도전"),SENT("‘우리는 나무를 더 많이 심어야 해.’를 주어진 단어를 빠짐없이 사용해 쓰세요.\n(We / should / plant / more / trees)","We should plant more trees.","should 다음에 plant를 쓰세요.","We should plant more trees.")]
];
const MAIN=GROUPS.flat();
const BONUS=[
W("‘다리’라는 영어 단어는?",["bridge","building","brick","bright"],0,"길과 강을 이어 주는 구조물이에요.","bridge = 다리","쉬움"),
W("Which word means ‘일주일에 한 번’?",["twice a day","once a week","every week","once a month"],1,"once는 한 번.","once a week = 일주일에 한 번"),
W("‘햇빛이 나는’은?",["windy","cloudy","sunny","rainy"],2,"sun에서 온 단어예요.","sunny = 맑은"),
T("D · R · I · F · N · E → 친구","friend","i가 e 앞에 와요.","friend: 친구","쉬움"),
W("‘배고픈’의 뜻은?",["hungry","thirsty","tired","angry"],0,"음식을 먹고 싶을 때.","hungry = 배고픈"),
W("‘보다 오래된’은?",["older than","old than","oldest than","more old"],0,"old의 비교급은 older.","older than = ~보다 오래된"),
T("T · I · V · E · I · D · S → visit의 과거형","visited","규칙 과거형 -ed.","visit → visited"),
W("‘가장 좋아하는’이라는 뜻은?",["famous","favorite","friendly","funny"],1,"What is your favorite ...?","favorite = 가장 좋아하는"),
W("‘멋진’이라는 의미에 가까운 단어는?",["wonderful","dangerous","terrible","different"],0,"wonderful은 감탄할 때 쓸 수 있어요.","wonderful = 멋진"),
W("‘먹다’의 과거형은?",["eated","eats","eating","ate"],3,"불규칙 과거형.","eat → ate"),
T("H · I · T · L · G → 빛","light","l로 시작해요.","light = 빛"),
W("‘모으다’는?",["collect","correct","connect","continue"],0,"물건이나 정보를 모으는 행동이에요.","collect = 모으다"),
O("‘나는 여름을 좋아해.’",["summer.","I","like"],[1,2,0],"I like + 계절.","I like summer.","쉬움"),
O("‘그는 피아노를 칠 수 있어.’",["play","He","the piano.","can"],[1,3,0,2],"can 다음에 동사원형.","He can play the piano."),
O("‘너는 주말에 무엇을 하니?’",["do you","What","do","on weekends?"],[1,0,2,3],"What do you do?","What do you do on weekends?"),
O("‘나는 작년에 제주도를 방문했어.’",["Jeju Island","visited","last year.","I"],[3,1,0,2],"visit의 과거형 visited.","I visited Jeju Island last year."),
SENT("‘우리는 종이를 재활용해야 해.’ (We / should / recycle / paper)","We should recycle paper.","should + 동사원형.","We should recycle paper."),
SENT("‘그녀는 어제 사진을 찍었어.’ (She / took / a / picture / yesterday)","She took a picture yesterday.","take의 과거형은 took.","She took a picture yesterday.")
];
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

// 6학년 복습 확장: 16개 생활영어 주제, 어휘 128문항 + 문장 64문항.
// 각 배열에는 학습자가 구별할 수 있는 뜻과 정답 문장을 명시한다.
const EXPANSION_TOPICS=[
["일상과 빈도","usually=보통|always=항상|sometimes=가끔|never=결코 ~않다|every day=매일|brush my teeth=이를 닦다|get up=일어나다|go to bed=잠자리에 들다",[
["나는 보통 일곱 시에 일어나.","I|usually|get up|at seven."],
["너는 얼마나 자주 책을 읽니?","How often|do you|read|books?"],
["나는 매일 이를 닦아.","I|brush my teeth|every day."],
["나는 일주일에 한 번 수영해.","I|swim|once a week."]]],
["길 안내","turn left=왼쪽으로 돌다|turn right=오른쪽으로 돌다|go straight=직진하다|between=~사이에|corner=모퉁이|crosswalk=횡단보도|station=역|hospital=병원",[
["곧장 두 블록 가세요.","Go straight|for|two blocks."],
["모퉁이에서 오른쪽으로 도세요.","Turn right|at|the corner."],
["도서관은 학교와 공원 사이에 있어요.","The library|is|between|the school and the park."],
["실례합니다, 병원이 어디에 있나요?","Excuse me,|where|is|the hospital?"]]],
["비교와 특징","taller=더 키가 큰|shorter=더 키가 작은|lighter=더 가벼운|faster=더 빠른|slower=더 느린|stronger=더 힘이 센|longer=더 긴|smaller=더 작은",[
["이 가방은 저 가방보다 가벼워요.","This bag|is|lighter|than that bag."],
["토끼는 거북이보다 빨라요.","A rabbit|is|faster|than a turtle."],
["내 연필은 네 연필보다 길어.","My pencil|is|longer|than yours."],
["이 상자는 저 상자보다 작아요.","This box|is|smaller|than that one."]]],
["건강과 몸","headache=두통|stomachache=복통|fever=열|cough=기침|medicine=약|rest=휴식|healthy=건강한|hurt=아프다",[
["너는 어디가 아프니?","What's|the matter|with you?"],
["나는 두통이 있어.","I|have|a headache."],
["너는 휴식을 취해야 해.","You|should|take|a rest."],
["물을 많이 마셔.","Drink|a lot of|water."]]],
["주말과 과거","visited=방문했다|played=놀았다|watched=시청했다|cleaned=청소했다|studied=공부했다|ate=먹었다|went=갔다|saw=보았다",[
["지난 주말에 무엇을 했니?","What|did you|do|last weekend?"],
["나는 어제 축구를 했어.","I|played|soccer|yesterday."],
["우리는 동물원에 갔어요.","We|went|to|the zoo."],
["나는 어제 영화를 봤어.","I|watched|a movie|yesterday."]]],
["의견과 제안","think=생각하다|disagree=동의하지 않다|idea=생각이나 아이디어|sure=확신하는|interesting=흥미로운|boring=지루한|easy=쉬운|difficult=어려운",[
["나는 그것이 좋은 생각이라고 생각해.","I think|it's|a good idea."],
["너는 어떻게 생각하니?","What|do you|think?"],
["나는 네 말에 동의해.","I|agree|with you."],
["함께 게임을 하자.","Let's|play|a game|together."]]],
["날씨와 계절","spring=봄|summer=여름|winter=겨울|cloudy=흐린|windy=바람이 부는|rainy=비가 오는|snowy=눈이 오는|warm=따뜻한",[
["너는 어느 계절을 좋아하니?","Which season|do you|like?"],
["나는 봄을 좋아해.","I|like|spring."],
["오늘은 바람이 불어요.","It|is|windy|today."],
["겨울에는 추워요.","It's|cold|in winter."]]],
["세계 문화","festival=축제|language=언어|clothes=옷|music=음악|custom=관습|country=나라|national flag=국기|traditional food=전통 음식",[
["너는 한복에 대해 알고 있니?","Do you|know|about|hanbok?"],
["그것은 한국의 전통 옷이야.","It's|traditional|Korean|clothing."],
["이 축제는 아주 유명해요.","This festival|is|very|famous."],
["나는 다른 문화를 배우고 싶어요.","I want|to learn|about|different cultures."]]],
["환경과 지구","reduce=줄이다|reuse=다시 사용하다|pollution=오염|plastic=플라스틱|paper=종이|bottle=병|electricity=전기|earth=지구",[
["우리는 전기를 아껴야 해요.","We|should|save|electricity."],
["수도꼭지를 잠그세요.","Turn off|the tap."],
["플라스틱 봉지를 사용하지 말자.","Let's not|use|plastic bags."],
["우리는 지구를 보호해야 해.","We|should|protect|the Earth."]]],
["쇼핑과 음식","menu=메뉴|sandwich=샌드위치|salad=샐러드|juice=주스|cookie=쿠키|price=가격|cheap=값이 싼|expensive=값이 비싼",[
["무엇을 드시겠어요?","What|would you|like?"],
["샐러드를 주세요.","I'd like|a salad,|please."],
["이 쿠키는 얼마인가요?","How much|is|this cookie?"],
["여기 있습니다.","Here|you|are."]]],
["미래의 꿈","doctor=의사|teacher=교사|artist=예술가|scientist=과학자|pilot=조종사|engineer=기술자|writer=작가|musician=음악가",[
["너는 무엇이 되고 싶니?","What|do you|want to be?"],
["나는 음악가가 되고 싶어.","I|want to be|a musician."],
["나는 사람들을 돕고 싶어.","I|want to|help|people."],
["너는 훌륭한 선생님이 될 거야.","You|will be|a great|teacher."]]],
["학교 생활","classroom=교실|playground=운동장 또는 놀이터|gym=체육관|cafeteria=급식실|science=과학|math=수학|subject=과목|homework=숙제",[
["네가 좋아하는 과목은 무엇이니?","What's|your favorite|subject?"],
["내가 좋아하는 과목은 과학이야.","My favorite subject|is|science."],
["우리는 체육관에서 농구를 해.","We|play basketball|in|the gym."],
["숙제를 끝냈니?","Did you|finish|your homework?"]]],
["우리 동네","bakery=빵집|bank=은행|post office=우체국|bus stop=버스 정류장|restaurant=식당|market=시장|bookstore=서점|museum=박물관",[
["은행은 어디에 있나요?","Where|is|the bank?"],
["빵집은 우체국 앞에 있어요.","The bakery|is|in front of|the post office."],
["나는 시장에 갈 거야.","I'm going|to|the market."],
["버스 정류장은 학교 근처에 있어요.","The bus stop|is|near|the school."]]],
["사람과 설명","kind=친절한|friendly=다정한|brave=용감한|quiet=조용한|curly=곱슬곱슬한|handsome=잘생긴|careful=조심하는|happy=행복한",[
["그는 아주 친절해.","He|is|very|kind."],
["그녀는 곱슬머리야.","She|has|curly hair."],
["정말 아름다운 꽃이구나!","What|a beautiful|flower!"],
["내 친구는 정말 용감해.","My friend|is|really|brave."]]],
["여행과 교통","airport=공항|train=기차|airplane=비행기|subway=지하철|ticket=표|map=지도|suitcase=여행 가방|travel=여행하다",[
["너는 학교에 어떻게 가니?","How|do you|get to|school?"],
["나는 버스로 학교에 가.","I|go to school|by bus."],
["우리는 기차로 서울에 갈 거야.","We will|go to Seoul|by train."],
["이 표를 사고 싶어요.","I'd like|to buy|this ticket."]]],
["학교 축제와 취미","dance=춤추다|sing=노래하다|paint=물감으로 칠하다|photograph=사진|piano=피아노|concert=공연|stage=무대|audience=관객",[
["나는 춤추는 것을 좋아해.","I|like|dancing."],
["너는 피아노를 칠 수 있니?","Can|you|play|the piano?"],
["우리는 학교 축제에서 노래할 거야.","We will|sing|at|the school festival."],
["정말 멋진 공연이구나!","What|a wonderful|concert!"]]]
];
function vocabExpansion(encoded,seed=0){
 const rows=encoded.split("|").map(x=>x.split("="));
 return rows.map(([en,ko],i)=>{
  const others=[1,3,5].map(k=>rows[(i+k)%rows.length][0]);
  if(i%4===2&&/^[a-z]{4,11}$/.test(en)){
   let chars=[...en],v=(seed+1)*151+i*997;
   for(let j=chars.length-1;j>0;j--){v=(Math.imul(v,1664525)+1013904223)>>>0;const k=v%(j+1);[chars[j],chars[k]]=[chars[k],chars[j]]}
   if(chars.join("")===en)chars.reverse();
   if(chars.join("")!==en)return T("글자를 바르게 배열하세요.\n"+chars.join(" · ").toUpperCase()+" → "+ko,en,en[0].toUpperCase()+"로 시작해요.",en+" = "+ko,"중간");
  }
  const answer=(i+seed)%4,opts=others.slice();opts.splice(answer,0,en);
  return W("‘"+ko+"’에 해당하는 영어 표현은?",opts,answer,en[0].toUpperCase()+"로 시작해요.",en+" = "+ko,i%3===0?"쉬움":"중간");
 });
}
function sentenceExpansion([ko,chunks],i){
 const parts=chunks.split("|"),answer=parts.join(" ");
 if(i===3)return SENT("주어진 표현을 사용하여 영어 문장을 완성하세요.\n‘"+ko+"’\n("+parts.slice().reverse().join(" / ")+")",answer,parts[0]+"(으)로 시작해 보세요.",answer,"도전");
 const order=parts.map((_,j)=>j).reverse();if(i===1)order.push(order.shift());
 return O("‘"+ko+"’",order.map(j=>parts[j]),parts.map((_,j)=>order.indexOf(j)),parts[0]+"(으)로 시작해 보세요.",answer,"중간");
}
EXPANSION_TOPICS.forEach(([topic,words,sentences],i)=>{
 const v=vocabExpansion(words,i),s=sentences.map(sentenceExpansion);
 for(let n=0;n<4;n++)MAIN.push({...v[2*n],topic},{...v[2*n+1],topic},{...s[n],topic});
});
// 보너스 전용 어휘 54개: 기본 미션과 다른 단어를 사용해 72문항 구성.
const BONUS_TOPICS=[
["동물","elephant=코끼리|giraffe=기린|penguin=펭귄|dolphin=돌고래|butterfly=나비|kangaroo=캥거루"],
["자연","mountain=산|river=강|forest=숲|lake=호수|island=섬|ocean=대양"],
["스포츠","baseball=야구|volleyball=배구|tennis=테니스|badminton=배드민턴|soccer=축구|basketball=농구"],
["음식","peach=복숭아|grape=포도|carrot=당근|potato=감자|tomato=토마토|strawberry=딸기"],
["옷","jacket=재킷|skirt=치마|socks=양말|gloves=장갑|scarf=목도리|shoes=신발"],
["시간","Monday=월요일|Tuesday=화요일|Wednesday=수요일|Thursday=목요일|Friday=금요일|Saturday=토요일"],
["물건","eraser=지우개|ruler=자|notebook=공책|umbrella=우산|wallet=지갑|mirror=거울"],
["감정","excited=신이 난|nervous=긴장한|surprised=놀란|sad=슬픈|worried=걱정하는|proud=자랑스러운"],
["동작","climb=오르다|jump=뛰어오르다|collect=모으다|carry=나르다|open=열다|close=닫다"]
];
BONUS_TOPICS.forEach(([topic,words],i)=>BONUS.push(...vocabExpansion(words,i+20).map(q=>({...q,topic}))));
const MAIN_TOTAL=MAIN.length,BONUS_TOTAL=BONUS.length,ALL_TOTAL=MAIN_TOTAL+BONUS_TOTAL;
