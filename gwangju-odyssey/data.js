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
{id:"mountain",name:"무등산",eng:"Mudeungsan",title:"안개 속 돌기둥",theme:"자연",icon:"⛰",digit:"7",color:"#9fdbc6",art:"mountain.webp",story:"산길에 피어오른 안개가 길을 지워 버렸다. 돌기둥 사이에서 낡은 영어 탐험일지를 발견했다.",clue:"I went to Mudeungsan yesterday. It was cold and windy. I saw tall stone columns at Seoseokdae. I wanted to go back to school, but I lost my way. I found a map under a rock.",words:"stone column: 돌기둥 · lose one's way: 길을 잃다 · under: ~ 아래에",sources:[0,1],questions:[
{type:"choice",title:"탐험 일지의 단서",q:"Which sentence is TRUE about the explorer?",items:["The explorer went to Mudeungsan today and lost a map.","The explorer got lost yesterday and found a map under a rock.","The explorer went back to school before finding the map.","It was warm and sunny on the mountain."],answer:1,hint:"yesterday, cold and windy, lost my way, found a map을 모두 확인하자.",why:"어제 무등산에서 길을 잃었고 바위 아래에서 지도를 찾았다."},
{type:"order",title:"바람에 흩어진 문장",q:"'어제 나는 무등산에 갔어.'가 되도록 단어를 배열하라.",items:["yesterday.","went","Mudeungsan","I","to"],answer:[3,1,4,2,0],hint:"주어 I + 과거형 동사 went + 장소 + 시간 표현.",why:"I went to Mudeungsan yesterday."},
{type:"match",title:"과거의 발자국",q:"동사의 현재형과 과거형을 연결하라.",left:["see","go","find","lose"],right:["lost","found","saw","went"],answer:[2,3,1,0],hint:"모두 불규칙 과거형이다. 일지에서 찾을 수도 있다.",why:"see–saw, go–went, find–found, lose–lost"},
{type:"choice",title:"돌기둥 비교",q:"기록 카드: Rock A is 8 meters tall. Rock B is 5 meters tall. Rock C is 11 meters tall. Which sentence is correct?",items:["Rock B is taller than Rock A but shorter than Rock C.","Rock A is shorter than Rock B and taller than Rock C.","Rock A is taller than Rock B but shorter than Rock C.","Rock C is shorter than both Rock A and Rock B."],answer:2,hint:"세 바위의 높이를 비교하고 but (하지만), taller, shorter의 뜻을 확인하자.",why:"5 < 8 < 11이므로 A는 B보다 높지만 C보다 낮다. (높이는 게임 속 가상 자료이다.)"}
]},
{id:"temple",name:"증심사",eng:"Jeungsimsa",title:"사라진 유물 기록",theme:"역사",icon:"🏯",digit:"2",color:"#f4c874",art:"temple.webp",story:"숲속 산사의 문을 지키는 수수께끼. 유물에 관한 영어 설명을 올바르게 읽어야 다음 길이 나타난다.",clue:"Jina visited Jeungsimsa with her family. She saw an old statue made of iron. She took some pictures. Her brother liked the stone pagoda. They did not touch the old statue because they wanted to protect it.",words:"statue: 조각상 · iron: 철 · stone pagoda: 석탑 · protect: 보호하다",sources:[2,3],questions:[
{type:"choice",title:"누가 무엇을 보았을까?",q:"Why did Jina and her family NOT touch the old statue?",items:["Because they did not like it.","Because they wanted to take pictures of the pagoda.","Because they wanted to protect it.","Because it was made of paper."],answer:2,hint:"because 뒤에서 행동의 이유를 찾아보자.",why:"They wanted to protect it. 오래된 불상을 보호하고 싶었기 때문이다."},
{type:"order",title:"유물 조사원의 질문",q:"'지난 토요일에 누가 이 사진을 찍었니?'가 되도록 문장을 배열하라.",items:["this picture","Who","last Saturday?","took"],answer:[1,3,0,2],hint:"누가 ~했니? Who + 과거형 동사 + 목적어 + 시간?",why:"Who took this picture last Saturday?"},
{type:"choice",title:"시간의 문",q:"Choose the correct answer. — Who took some pictures? — ____",items:["Jina does.","Jina did.","Jina is.","Jina will."],answer:1,hint:"질문에 과거형 took가 있다. 과거형 대답에는 did를 쓴다.",why:"Jina did. 지나가 찍었다."},
{type:"multi",title:"옳은 과거형 기록",q:"문법적으로 바른 영어 문장을 2개 골라라.",items:["She visited Jeungsimsa yesterday.","He buyed a postcard.","They did not touched the statue.","She took some pictures."],answer:[0,3],hint:"visit은 규칙 과거형, take는 불규칙 과거형이다. did not 뒤에는 동사원형을 쓴다.",why:"visited, took가 바른 과거형이다. buy의 과거는 bought이고 did not touch가 맞다."}
]},
{id:"village",name:"양림동",eng:"Yangnim-dong",title:"과거와 현재의 골목",theme:"공존",icon:"🏘",digit:"9",color:"#efaa9a",art:"village.webp",story:"양림동 골목에서 두 집의 그림을 발견했다. 서로 다른 건물의 특징과 영어 단서를 비교하자.",clue:"There are different kinds of houses in Yangnim-dong. One house has red brick walls. Another house has a traditional Korean roof. Minho likes the brick house, but Sora likes the traditional house. She thinks its roof is beautiful.",words:"brick: 벽돌 · wall: 벽 · traditional: 전통적인 · roof: 지붕",sources:[4],questions:[
{type:"choice",title:"골목의 주소 없는 편지",q:"Which sentence is TRUE about Minho and Sora?",items:["They like different houses, and Sora thinks the traditional roof is beautiful.","They both like the brick house because it has a beautiful roof.","They like the same house, but Minho does not like the roof.","Sora likes the brick house, and Minho likes the traditional house."],answer:0,hint:"Minho와 Sora가 좋아하는 집이 같은지 다른지 확인하고 마지막 문장을 읽자.",why:"민호는 벽돌집, 소라는 전통 가옥을 좋아하며 소라는 그 지붕이 아름답다고 생각한다."},
{type:"choice",title:"두 건물의 비밀",q:"가상의 조사 카드: House A is 80 years old. House B is 100 years old. House C is 60 years old. Which sentence is NOT true?",items:["House A is younger than House B.","House C is younger than House A.","House B is younger than House C.","House B is older than House A."],answer:2,hint:"NOT true는 사실과 다른 문장이다. older와 younger의 뜻을 비교하자.",why:"B(100년)는 C(60년)보다 더 오래되었으므로 younger라는 설명이 틀리다. (나이는 가상 정보이다.)"},
{type:"order",title:"어떤 집이 더 클까?",q:"'이 집이 저 집보다 더 크니?'가 되도록 문장을 배열하라.",items:["bigger","Is","than","that house?","this house"],answer:[1,4,0,2,3],hint:"Is + 주어 + 비교급 + than + 비교 대상?",why:"Is this house bigger than that house?"},
{type:"match",title:"감탄과 의견",q:"영어 표현을 알맞은 뜻과 연결하라.",left:["What a beautiful house!","I think so, too.","I don't think so.","It's different from my house."],right:["나는 그렇게 생각하지 않아.","정말 아름다운 집이다!","우리 집과 달라.","나도 그렇게 생각해."],answer:[1,3,0,2],hint:"I think so, too는 상대 의견에 동의하는 표현이다.",why:"감탄, 동의, 반대 의견, 차이를 나타내는 네 가지 표현이다."}
]},
{id:"square",name:"5·18민주광장",eng:"May 18 Democracy Square",title:"기억과 연대의 광장",theme:"민주",icon:"🕯",digit:"4",color:"#e8cf9e",art:"square.webp",story:"고요한 광장에 도착했다. 민주주의와 인권을 기억하는 이곳에서 서로를 존중하는 영어 표현을 읽어 보자.",clue:"The May 18 Democratic Movement took place in 1980. People wanted democracy. They helped each other. Today, we can remember their courage by respecting other people's ideas and rights. We should listen to each other and work together.",words:"democracy: 민주주의 · courage: 용기 · respect: 존중하다 · right: 권리",sources:[5],questions:[
{type:"choice",title:"광장의 영어 기록",q:"Which is the BEST title for the English passage?",items:["A Trip to a Famous Mountain","Remembering Courage and Respect","How to Make a Traditional House","The History of Asian Art"],answer:1,hint:"지문의 중심 내용은 democracy, courage, respect, work together이다.",why:"Remembering Courage and Respect. 지문의 세부 내용이 아니라 중심 주제를 고른다."},
{type:"choice",title:"함께하는 교실",q:"A: I think we should listen to everyone. B: ____ (B가 A의 의견에 동의할 때)",items:["I don't think so.","You're welcome.","I think so, too.","I'm sorry to hear that."],answer:2,hint:"동의할 때 '나도 그렇게 생각해'라는 표현이 자연스럽다.",why:"I think so, too. 나도 그렇게 생각해."},
{type:"order",title:"평화의 문장",q:"'우리는 서로 도와야 해.'가 되도록 단어를 배열하라.",items:["each","should","other.","help","We"],answer:[4,1,3,0,2],hint:"We + should + 동사원형 + each other.",why:"We should help each other."},
{type:"multi",title:"존중의 메시지",q:"다음 중 서로를 존중하고 협력하는 의미의 영어 문장을 2개 골라라.",items:["We should listen to other people.","We should never respect others.","Let's work together.","Don't listen to your friends."],answer:[0,2],hint:"listen to, work together의 의미에 주목하자.",why:"We should listen to other people. / Let's work together. 모두 서로 존중하고 협력하는 표현이다."}
]},
{id:"acc",name:"국립아시아문화전당",eng:"Asia Culture Center",title:"아시아로 열린 창",theme:"문화",icon:"🎭",digit:"6",color:"#a9c3ff",art:"acc.webp",story:"빛으로 가득 찬 문화의 공간에서 마지막 기억 조각이 기다린다. 아시아의 문화에 관한 영어 메시지를 완성하자.",clue:"Do you know about the Asia Culture Center? It opened in 2015. People can enjoy art, music, and stories from many Asian countries there. Yuna went there last Saturday. She thinks learning about different cultures is fun. She wants to make art with friends from other countries.",words:"culture: 문화 · country: 나라 · different: 다른 · opened: 문을 열었다",sources:[6,7],questions:[
{type:"choice",title:"아시아 문화의 창",q:"Which sentence is NOT true about Yuna and the ACC?",items:["Yuna went to the ACC last Saturday.","People can enjoy stories from different Asian countries there.","Yuna thinks learning about different cultures is boring.","The ACC opened in 2015."],answer:2,hint:"NOT true는 내용과 일치하지 않는 문장이다. fun과 boring의 의미를 확인하자.",why:"Yuna thinks learning about different cultures is fun. 지문에서는 다른 문화에 대해 배우는 것이 재미있다고 했다."},
{type:"match",title:"문화 교류 메시지",q:"각 질문과 가장 자연스러운 대답을 연결하라.",left:["Do you know about the ACC?","When did you go there?","What did you see there?","What do you think of the art?"],
right:["I saw a beautiful painting.","I think it's wonderful.","Yes, I do.","Last Saturday."],answer:[2,3,0,1],hint:"When은 시간, What did you see는 본 것, What do you think는 의견을 묻는다.",why:"Yes, I do. / Last Saturday. / I saw a beautiful painting. / I think it's wonderful."},
{type:"order",title:"환경을 지키는 약속",q:"'우리는 종이를 재활용해야 해.'가 되도록 문장을 배열하라.",items:["recycle","paper.","We","should"],answer:[2,3,0,1],hint:"should 뒤에는 동사원형을 쓴다.",why:"We should recycle paper."},
{type:"multi",title:"지구를 위한 문화 축제",q:"문화 축제를 준비한다. 환경 보호에 도움이 되는 영어 문장을 3개 골라라.",items:["Let's use both sides of the paper.","We should waste water.","We should use reusable bottles.","Don't throw trash on the ground.","Let's leave the lights on all night."],answer:[0,2,3],hint:"both sides: 양면, reusable: 재사용할 수 있는, waste: 낭비하다.",why:"종이 양면 사용, 재사용 가능한 물병 사용, 쓰레기를 바닥에 버리지 않는 것이 환경 보호 행동이다."}
]}
];
const FINAL_ORDER=["mountain","square","temple","village","acc"];
const FINAL_HINTS=["The mountain with tall stone columns.","The place where we remember democracy and human rights.","The temple with old cultural treasures.","The village with different kinds of houses.","The center for Asian art and culture."];
const FINAL_TRANSLATIONS=["돌기둥이 있는 산","민주주의와 인권을 기억하는 곳","오래된 문화유산이 있는 절","여러 양식의 집이 있는 마을","아시아 문화예술 공간"];
const BONUS=[
["Which is the past tense of draw?",["drawed","drew","draws","drawing"],1],
["My bag is ____ than yours.",["heavy","heavier","heaviest","more heavy"],1],
["Who made this cake? — My sister ____.",["do","is","did","will"],2],
["Do you know about Gwangju? — Yes, ____.",["I am","I did","I can","I do"],3],
["Which season comes after fall?",["Spring","Summer","Winter","Fall"],2],
["What does 'We should save water.' mean?",["물을 아껴야 한다.","물을 버려야 한다.","물을 더 써야 한다.","물을 마시면 안 된다."],0],
["Which sentence shows agreement?",["I think so, too.","May I help you?","Nice to meet you.","How old are you?"],0],
["Which is correct?",["She go there yesterday.","She went there yesterday.","She goed there yesterday.","She going there yesterday."],1],
["What a ____ painting!",["beautiful","beautifully","beauty","beautify"],0],
["Which is the past tense of buy?",["buyed","bought","buys","buying"],1],
["Which means '쓰레기를 줍자'?",["Let's pick up trash.","Let's waste paper.","Let's throw trash on the ground.","Let's buy a new bag."],0],
["This building is ____ than that one.",["big","biggest","biger","bigger"],3]
];
const MEMORY=[
["go","went"],["see","saw"],["take","took"],["find","found"],["draw","drew"],["buy","bought"],["make","made"],["lose","lost"]
];
