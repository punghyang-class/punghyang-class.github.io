const SOURCES=[
["국립공원공단 · 무등산국립공원","https://www.knps.or.kr/front/portal/visit/visitCourseMain.do?menuNo=7020090&parkId=122000"],
["국가유산청 · 무등산 주상절리대","https://digital.khs.go.kr/heri/heriDetail.do?ctptNo=1362404650000&ctptUid=13928226026418038080"],
["광주관광 · 증심사","https://tour.gwangju.go.kr/home/tour/info/history.cs?act=view&infoId=86"],
["국가유산청 · 광주 증심사 철조비로자나불좌상","https://digital.khs.go.kr/heri/heriDetail.do?ctptNo=1122401310000&ctptUid=13898859700524502966"],
["광주관광 · 양림동 역사문화마을","https://tour.gwangju.go.kr/home/tour/course/recommend/3.cs?act=view&courseId=202&m=246&pageIndex=1"],
["5·18민주화운동기록관 · 5·18민주화운동이란?","https://www.518archives.go.kr/dcma/DcmaPageLink.do?baseMenuNo=1000000&link=1010000"],
["국립아시아문화전당 · 전당 소개","https://www.acc.go.kr/main/contents.do?PID=0801"],
["국립아시아문화전당 · 주요 사업","https://www.acc.go.kr/main/contents.do?PID=0501"]
];
const STAGES=[
{id:"mountain",name:"무등산",eng:"Mudeungsan",title:"안개 속 돌기둥",theme:"자연",icon:"⛰",digit:"7",color:"#9fdbc6",art:"mountain.webp",story:"산길에 피어오른 안개가 길을 지워 버렸다. 돌기둥 사이에서 낡은 영어 탐험일지를 발견했다.",clue:"It is cold and windy today. I am at Mudeungsan. I have a blue bag. My map is under a rock. I see tall stone columns.",words:"windy: 바람이 부는 · under: ~ 아래에 · rock: 바위 · stone columns: 돌기둥",sources:[0,1],questions:[
{type:"choice",level:"쉬움",title:"산의 날씨",q:"How's the weather today?",items:["It's hot and sunny.","It's cold and windy.","It's warm and rainy.","It's snowy and warm."],answer:1,hint:"일지의 첫 문장에서 날씨를 찾아보자.",why:"It's cold and windy. 춥고 바람이 분다."},
{type:"match",level:"쉬움",title:"탐험가의 가방",q:"영어 단어를 알맞은 뜻과 연결하라.",left:["map","cold","bag","rock"],right:["가방","바위","지도","추운"],answer:[2,3,0,1],hint:"일지의 단어와 그림 속 산을 떠올리자.",why:"map–지도, cold–추운, bag–가방, rock–바위."},
{type:"order",level:"중간",title:"나침반의 질문",q:"'내 지도는 어디에 있니?'가 되도록 배열하라.",items:["my","Where","map?","is"],answer:[1,3,0,2],hint:"장소를 묻는 Where로 시작하자.",why:"Where is my map?"},
{type:"choice",level:"중간",title:"숲속의 갈림길",q:"Go straight and turn left at the tree. Which way should you turn at the tree?",items:["Turn right.","Go back.","Turn left.","Stop at the tree."],answer:2,hint:"left는 왼쪽, right는 오른쪽이다.",why:"나무에서 왼쪽으로 돌아야 한다. Turn left."}
]},
{id:"temple",name:"증심사",eng:"Jeungsimsa",title:"사라진 유물 기록",theme:"역사",icon:"🏯",digit:"2",color:"#f4c874",art:"temple.webp",story:"숲속 산사의 문을 지키는 수수께끼. 탐험일지를 읽고 사라진 기록을 찾아보자.",clue:"Today is Saturday. Mina is at Jeungsimsa with her dad. She sees an old statue. She also sees a stone pagoda. She takes pictures outside. She does not touch the statue.",words:"statue: 조각상 · stone pagoda: 석탑 · outside: 밖에서 · touch: 만지다",sources:[2,3],questions:[
{type:"choice",level:"쉬움",title:"여행의 날짜",q:"What day is it today?",items:["Monday.","Friday.","Saturday.","Sunday."],answer:2,hint:"일지의 첫 문장에서 요일을 찾아보자.",why:"It is Saturday. 토요일이다."},
{type:"choice",level:"쉬움",title:"예의 바른 탐험가",q:"A: May I take a picture? B: ____ (B가 사진 촬영을 허락할 때)",items:["Yes, you may.","No, you may not.","It's a picture.","I am ten."],answer:0,hint:"허락할 때 Yes로 대답할 수 있다.",why:"Yes, you may. 그래, 사진을 찍어도 돼."},
{type:"match",level:"중간",title:"산사의 대화",q:"질문과 알맞은 대답을 연결하라.",left:["What day is it?","Where are you?","What are you doing?"],right:["I'm taking a picture.","It's Saturday.","I'm at Jeungsimsa."],answer:[1,2,0],hint:"day는 요일, where는 장소, doing은 하고 있는 행동을 묻는다.",why:"요일, 장소, 현재 하고 있는 행동에 알맞은 대답이다."},
{type:"multi",level:"도전",title:"유물 기록의 진실",q:"일지의 내용과 일치하는 영어 문장을 2개 골라라.",items:["Mina is there with her mom.","Mina sees a stone pagoda.","Mina touches the old statue.","Mina takes pictures outside."],answer:[1,3],hint:"누구와 갔는지, 무엇을 보고 어디서 사진을 찍는지 확인하자.",why:"미나는 석탑을 보고 밖에서 사진을 찍는다. 아빠와 함께 왔고 불상은 만지지 않는다."}
]},
{id:"village",name:"양림동",eng:"Yangnim-dong",title:"과거와 현재의 골목",theme:"공존",icon:"🏘",digit:"9",color:"#efaa9a",art:"village.webp",story:"양림동 골목에서 오래된 지도 가게를 발견했다. 영어로 물건을 고르고 가격을 알아보자.",clue:"There are many old houses in Yangnim-dong. One house is red. Minsu likes the red house. He is at a small shop. A postcard is 1,000 won. A map is 1,500 won.",words:"old: 오래된 · shop: 가게 · postcard: 엽서 · won: 원 (가격은 게임 속 가상 자료)",sources:[4],questions:[
{type:"choice",level:"쉬움",title:"마음에 드는 집",q:"Which house does Minsu like?",items:["The blue house.","The white house.","The green house.","The red house."],answer:3,hint:"Minsu likes 뒤를 읽어 보자.",why:"Minsu likes the red house. 민수는 빨간 집을 좋아한다."},
{type:"match",level:"쉬움",title:"골목의 상점",q:"영어 단어를 뜻과 연결하라.",left:["house","small","shop","postcard"],right:["작은","엽서","집","가게"],answer:[2,0,3,1],hint:"일지의 단어 도움말을 이용하자.",why:"house–집, small–작은, shop–가게, postcard–엽서."},
{type:"order",level:"중간",title:"엽서의 가격",q:"'이 엽서는 얼마인가요?'가 되도록 배열하라.",items:["postcard?","How","this","much","is"],answer:[1,3,4,2,0],hint:"가격을 묻는 표현은 How much is ...?이다.",why:"How much is this postcard?"},
{type:"choice",level:"도전",title:"여행 물품 계산",q:"Minsu wants two postcards and one map. How much are they in all?",items:["2,500 won.","3,000 won.","3,500 won.","4,000 won."],answer:2,hint:"two는 두 개, one은 한 개, in all은 모두 합해서라는 뜻이다.",why:"엽서 2장 2,000원과 지도 1장 1,500원을 합해 3,500원이다."}
]},
{id:"square",name:"5·18민주광장",eng:"May 18 Democracy Square",title:"기억과 연대의 광장",theme:"민주",icon:"🕯",digit:"4",color:"#e8cf9e",art:"square.webp",story:"고요한 광장에 도착했다. 민주주의와 인권을 기억하는 이곳에서 서로를 존중하는 영어 표현을 읽어 보자.",clue:"May 18 is an important day in Gwangju. In 1980, people wanted democracy. They helped each other. Today, we remember them. Let's listen to our friends and help them.",words:"important: 중요한 · democracy: 민주주의 · each other: 서로 · remember: 기억하다",sources:[5],questions:[
{type:"choice",level:"쉬움",title:"기억하는 날",q:"Which date is important in the passage?",items:["May 5.","April 18.","June 18.","May 18."],answer:3,hint:"글의 첫 문장에서 날짜를 찾아보자.",why:"May 18은 5월 18일이다."},
{type:"choice",level:"쉬움",title:"함께하는 마음",q:"What does 'Let's help our friends.' mean?",items:["친구들을 돕자.","친구들을 기다리자.","친구들을 무시하자.","친구들과 달리자."],answer:0,hint:"help는 돕다, Let's는 ~하자.",why:"Let's help our friends. 친구들을 돕자."},
{type:"order",level:"중간",title:"광장의 독서 시간",q:"'우리는 책을 읽고 있어.'가 되도록 배열하라.",items:["a book.","reading","We","are"],answer:[2,3,1,0],hint:"We are + 동사-ing 순서로 배열하자.",why:"We are reading a book."},
{type:"multi",level:"중간",title:"존중의 약속",q:"친구를 존중하고 돕는 영어 표현을 2개 골라라.",items:["Don't listen to your friends.","Let's help our friends.","Let's listen to others.","Don't help your friends."],answer:[1,2],hint:"help는 돕다, listen to는 ~의 말을 듣다. Don't는 ~하지 말라는 뜻이다.",why:"친구를 돕고 다른 사람의 말을 듣는 행동은 존중과 협력의 표현이다."}
]},
{id:"acc",name:"국립아시아문화전당",eng:"Asia Culture Center",title:"아시아로 열린 창",theme:"문화",icon:"🎭",digit:"6",color:"#a9c3ff",art:"acc.webp",story:"빛으로 가득 찬 문화의 공간에서 마지막 기억 조각이 기다린다. 공연과 미술 체험의 영어 안내를 읽자.",clue:"Yuna is at the Asia Culture Center. She likes art and music. She wants to draw a picture. The music show starts at 2:00 and ends at 2:30. The art class starts at 3:30. Yuna comes at 2:45.",words:"draw: 그리다 · show: 공연 · starts: 시작한다 · ends: 끝난다 (시간표는 게임 속 가상 자료)",sources:[6,7],questions:[
{type:"choice",level:"쉬움",title:"유나의 소망",q:"What does Yuna want to do?",items:["Play soccer.","Draw a picture.","Go to the zoo.","Read a comic book."],answer:1,hint:"She wants to 뒤에 나오는 행동을 찾아보자.",why:"She wants to draw a picture. 그림을 그리고 싶어 한다."},
{type:"match",level:"쉬움",title:"문화 예술 활동",q:"영어 표현을 뜻과 연결하라.",left:["draw a picture","sing a song","play the piano","dance"],right:["춤추다","노래하다","그림 그리다","피아노 치다"],answer:[2,1,3,0],hint:"draw, sing, play, dance의 뜻을 생각해 보자.",why:"그림 그리기, 노래하기, 피아노 연주, 춤추기이다."},
{type:"order",level:"중간",title:"나의 문화 체험",q:"'나는 그림을 그리고 싶어.'가 되도록 배열하라.",items:["to","a picture.","I","draw","want"],answer:[2,4,0,3,1],hint:"I want to + 동사원형으로 원하는 일을 표현하자.",why:"I want to draw a picture."},
{type:"choice",level:"도전",title:"마지막 시간표 암호",q:"Yuna comes at 2:45. Which activity can she join from the start?",items:["The music show at 2:00.","The music show at 2:30.","The art class at 2:45.","The art class at 3:30."],answer:3,hint:"from the start는 처음부터라는 뜻이다. 도착 시간과 두 활동의 시작·종료 시간을 비교하자.",why:"음악 공연은 2:30에 끝나고 미술 수업은 3:30에 시작한다. 2:45에 도착한 유나는 미술 수업을 처음부터 참여할 수 있다."}
]}
];
const FINAL_ORDER=["mountain","square","temple","village","acc"];
const FINAL_HINTS=["A mountain with tall rocks.","A square. We remember May 18 here.","A temple in the forest.","A village with old houses.","A place for Asian art and music."];
const FINAL_TRANSLATIONS=["높은 바위가 있는 산","5월 18일을 기억하는 광장","숲속의 절","오래된 집들이 있는 마을","아시아 문화 예술과 음악을 만나는 곳"];
const BONUS=[
["How's the weather?",["It's windy.","It's Monday.","It's a map.","I'm fine."],0],
["What time is it? (7:30)",["Seven o'clock.","Seven thirty.","Six thirty.","Eight thirty."],1],
["May I use your pen? — Yes, ____.",["I do.","you are.","you may.","I am."],2],
["Where is the ball? (공은 의자 아래에 있다.)",["On the chair.","Next to the chair.","Above the chair.","Under the chair."],3],
["What day comes after Friday?",["Monday.","Thursday.","Saturday.","Sunday."],2],
["What are you doing?",["I'm reading a book.","I like books.","It's a book.","It's three o'clock."],0],
["How much is this bag?",["It's 5,000 won.","It's blue.","It's mine.","It's on the desk."],0],
["I want ____ a picture.",["draw","to draw","drawing","draws"],1],
["Which means '똑바로 가세요'?",["Turn right.","Turn left.","Go straight.","Go back."],2],
["I ____ soccer yesterday.",["plays","playing","play","played"],3],
["Which sentence means '친구들을 돕자'?",["Let's help our friends.","Let's run fast.","Let's read a book.","Let's eat lunch."],0],
["A: Did you go to the park? B: Yes, ____.",["I am.","I can.","I did.","I do."],2]
];
const MEMORY=[
["go","went"],["see","saw"],["eat","ate"],["buy","bought"],["make","made"],["play","played"],["visit","visited"],["take","took"]
];
