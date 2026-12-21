"use strict";
const ROOMS=[
{id:"class",name:"6학년 교실",en:"Classroom",icon:"📚",color:"#91d8cb",key:"4",scene:"class.webp",clueName:"분실물 편지",clueIcon:"✉️",cluePos:[30,32],clueTitle:"교실의 시간표",clueText:"A note says: Look at our timetable. The key box code starts with the teacher's desk number, then the blackboard number.",clueKo:"시간표를 참고해 문제를 풀자. 교탁에서 얻은 숫자, 칠판에서 얻은 숫자 순서로 열쇠 상자를 열어야 한다.",noteTable:[["Monday","Music"],["Tuesday","English"],["Wednesday","Science"],["Thursday","P.E."],["Friday","Art"]],lockPos:[91,66],order:[0,1],puzzles:[
 {name:"교탁",icon:"🗓️",pos:[72,52],title:"Missing Timetable",sub:"시간표를 읽고 세 질문에 모두 답하세요.",type:"quiz",fragment:"6",questions:[
 {q:"What subject do we have on Wednesday?",opts:["Art","Science","Music","English"],a:1},
 {q:"When do we have P.E.?",opts:["Monday","Tuesday","Thursday","Friday"],a:2},
 {q:"We have _____ on Friday.",opts:["Art","Music","P.E.","Science"],a:0}],hint:"탐험 노트에 저장된 교실 시간표를 확인하세요."},
 {name:"칠판",icon:"🧩",pos:[55,29],title:"Sentence Repair",sub:"섞여 버린 영어 문장을 올바른 순서로 두 개 완성하세요.",type:"order",fragment:"2",rounds:[
 {prompt:"어제 무엇을 했니?",items:["you","yesterday?","What","did","do"],answer:[2,3,0,4,1]},
 {prompt:"나는 어제 도서관에 갔어요.",items:["the library","I","yesterday.","visited"],answer:[1,3,0,2]}],hint:"의문문은 What did you ...?, 과거를 말할 때는 visited를 사용해요."}
]},
{id:"library",name:"도서관",en:"Library",icon:"📖",color:"#e7c287",key:"7",scene:"library.webp",clueName:"사서 선생님의 메모",clueIcon:"📜",cluePos:[15,46],clueTitle:"책의 비밀 분류표",clueText:"The books need to go back to the right shelves. The key box code is the tall book cabinet number first, then the reading table number.",clueKo:"책은 올바른 서가로 돌려놓아야 한다. 책장 숫자 → 독서 탁자 숫자 순으로 입력하자.",noteTable:[["A","Animals"],["B","Countries and cultures"],["C","Seasons and weather"],["D","Sports and games"]],lockPos:[82,70],order:[1,0],puzzles:[
 {name:"독서 탁자",icon:"📏",pos:[49,67],title:"The Book Tower",sub:"책 높이를 비교하며 작은 책부터 큰 책 순서로 정리하세요.",type:"order",fragment:"8",rounds:[
 {prompt:"From the shortest to the tallest.",items:["World Book · 24 cm","Animal Book · 18 cm","Weather Book · 30 cm","Sports Book · 21 cm"],answer:[1,3,0,2]},
 {prompt:"From the tallest to the shortest.",items:["Red · 28 cm","Blue · 35 cm","Green · 22 cm","Yellow · 19 cm"],answer:[1,0,2,3]}],hint:"shortest = 가장 낮은 / tallest = 가장 높은. cm 숫자를 비교하세요."},
 {name:"책장",icon:"📚",pos:[55,32],title:"Find the Right Shelf",sub:"영어 책 소개를 읽고 알맞은 서가에 연결하세요.",type:"match",fragment:"3",pairs:[
 ["It is about tigers and pandas.","A · Animals"],["It is about Japan and France.","B · Countries and cultures"],["It is about snow and rain.","C · Seasons and weather"],["It is about soccer and baseball.","D · Sports and games"]],hint:"노트의 분류표를 보세요. about은 '∼에 관한'이에요."}
]},
{id:"music",name:"음악실",en:"Music Room",icon:"🎵",color:"#e8abdc",key:"2",scene:"music.webp",clueName:"공연 프로그램",clueIcon:"📋",cluePos:[15,30],clueTitle:"풍향 작은 음악회",clueText:"Four friends gave a concert. To open the key box, enter the piano number first and the music stand number next.",clueKo:"네 친구가 음악회를 열었다. 피아노 숫자 → 악보대 숫자 순으로 열쇠 상자를 열자.",noteTable:[["Mina","sang a song"],["Joon","played the piano"],["Yuna","played the recorder"],["Minho","played the guitar"]],lockPos:[83,73],order:[0,1],puzzles:[
 {name:"피아노",icon:"🎹",pos:[18,53],title:"Who Made Music?",sub:"공연 프로그램을 읽고 연주한 사람을 찾으세요.",type:"quiz",fragment:"5",questions:[
 {q:"Who played the recorder?",opts:["Mina did.","Yuna did.","Minho did.","Joon did."],a:1},
 {q:"What did Joon play?",opts:["The guitar.","The drum.","The piano.","The recorder."],a:2},
 {q:"Did Mina sing a song?",opts:["Yes, she did.","No, she didn't.","Yes, he can.","No, he isn't."],a:0}],hint:"탐험 노트의 음악회 프로그램을 확인하세요. did는 과거 질문에 사용해요."},
 {name:"악보대",icon:"🎼",pos:[50,44],title:"Musical Word Lock",sub:"섞인 알파벳을 바르게 배열하여 음악 단어를 완성하세요.",type:"spell",fragment:"1",words:[
 {mix:"A N O P I",meaning:"피아노",answer:"piano"},
 {mix:"T A G I U R",meaning:"기타",answer:"guitar"},
 {mix:"G N I S",meaning:"노래하다",answer:"sing"},
 {mix:"C I S U M",meaning:"음악",answer:"music"}],hint:"영어 단어를 소리 내어 읽어 보세요. 대소문자는 관계없어요."}
]},
{id:"science",name:"과학실",en:"Science Room",icon:"🔬",color:"#9de5ae",key:"9",scene:"science.webp",clueName:"환경 실천 포스터",clueIcon:"📋",cluePos:[13,27],clueTitle:"Our Green School",clueText:"Bring your own bottle. Use both sides of paper. Turn off the lights. Separate waste. Enter the recycling bin number first, then the plant number.",clueKo:"학교 환경 포스터를 읽어 보자. 분리수거함 숫자 → 화분 숫자 순서가 자물쇠 암호다.",noteTable:[["bottle","물병"],["both sides","양쪽 면"],["turn off","끄다"],["waste","쓰레기"]],lockPos:[68,75],order:[1,0],puzzles:[
 {name:"화분",icon:"🌱",pos:[48,57],title:"Save Our Earth",sub:"지구에 좋은 행동인지 아닌지 분류하세요.",type:"classify",fragment:"7",groups:["Good for Earth","Bad for Earth"],cards:[
 {text:"Plant more trees.",group:0},{text:"Waste water.",group:1},{text:"Use both sides of paper.",group:0},{text:"Leave the lights on.",group:1},{text:"Bring your own bottle.",group:0},{text:"Throw trash on the ground.",group:1}],hint:"plant = 심다, waste = 낭비하다, leave ... on = 계속 켜 두다."},
 {name:"분리수거함",icon:"♻️",pos:[88,58],title:"Match the Green Signs",sub:"환경 보호 영어 문장을 그 뜻과 연결하세요.",type:"match",fragment:"4",pairs:[["Turn off the lights.","전등을 끄세요."],["Save water.","물을 아껴요."],["Recycle paper.","종이를 재활용해요."],["Don't waste food.","음식을 낭비하지 마세요."]],hint:"Don't는 '~하지 마세요'예요. 비슷한 단어에 주목하세요."}
]},
{id:"gym",name:"체육관",en:"Gym",icon:"🏀",color:"#f9b88a",key:"5",scene:"gym.webp",clueName:"경기 기록지",clueIcon:"🧾",cluePos:[84,26],clueTitle:"The School Sports Day",clueText:"Read the scoreboard and the race clues. The basketball number is first, and the locker number is second.",clueKo:"점수판과 달리기 단서를 이용하자. 농구공 숫자 → 보관함 숫자 순서로 열쇠 상자를 열어야 한다.",noteTable:[["Wind","28"],["Star","35"],["Moon","24"],["Sun","31"]],lockPos:[30,68],order:[0,1],puzzles:[
 {name:"농구공",icon:"🏀",pos:[74,70],title:"Scoreboard Detective",sub:"경기 기록을 비교하여 질문에 답하세요.",type:"quiz",fragment:"8",questions:[
 {q:"Which team has the highest score?",opts:["Wind","Moon","Star","Sun"],a:2},
 {q:"Which team has a lower score than Wind?",opts:["Star","Moon","Sun","Wind"],a:1},
 {q:"Which team is second?",opts:["Sun","Star","Wind","Moon"],a:0}],hint:"highest = 가장 높은, lower = 더 낮은, second = 두 번째."},
 {name:"운동기구 보관함",icon:"👟",pos:[89,54],title:"Race Finish Mystery",sub:"영어 단서 세 줄을 읽고 결승선에 도착한 순서대로 배열하세요.",type:"order",fragment:"6",rounds:[
 {prompt:"Mina finished before Joon.\nJoon finished before Yuna.\nMinho finished after Yuna.",items:["Minho","Yuna","Mina","Joon"],answer:[2,3,1,0]},
 {prompt:"The blue team finished first.\nThe red team finished after the green team.\nThe green team finished after the blue team.",items:["Red","Green","Blue"],answer:[2,1,0]}],hint:"before = ~보다 먼저, after = ~보다 나중에. first부터 배열하세요."}
]},
{id:"garden",name:"풍향 쉼터",en:"School Garden",icon:"🌼",color:"#ffe29b",key:"3",scene:"garden.webp",clueName:"친구의 겨울 편지",clueIcon:"💌",cluePos:[33,39],clueTitle:"A Winter Message",clueText:"My favorite season is winter. I like snow, cold days, and winter flowers. Enter the flower bed number first, then the wooden bench number.",clueKo:"친구는 겨울을 가장 좋아한다. 화단 숫자 → 나무 벤치 숫자 순서로 암호를 입력하자.",noteTable:[["winter","겨울"],["snow","눈"],["flower","꽃"],["cloud","구름"]],lockPos:[87,42],order:[0,1],puzzles:[
 {name:"화단",icon:"🌼",pos:[84,79],title:"Winter Word Search",sub:"격자에서 영어 단어 네 개를 찾아보세요. 처음 글자와 마지막 글자를 눌러 연결합니다.",type:"wordsearch",fragment:"9",words:["WINTER","SNOW","FLOWER","CLOUD"],hint:"단어는 가로, 세로, 대각선 방향으로 숨겨져 있어요."},
 {name:"나무 벤치",icon:"🪑",pos:[13,72],title:"The Missing Conversation",sub:"친구와 나눈 대화의 빈칸을 채우세요.",type:"quiz",fragment:"2",questions:[
 {q:"A: What season do you like?\nB: _____",opts:["I like winter.","It's Monday.","I'm thirteen.","I played soccer."],a:0},
 {q:"A: Why do you like winter?\nB: Because _____",opts:["it's a pencil.","I like snow.","I'm from Korea.","I have two books."],a:1},
 {q:"A: Look at the snow!\nB: _____ beautiful!",opts:["What","Where","How","Who"],a:2}],hint:"Why는 이유를 묻는 말이에요. Because는 '~이기 때문에'라는 뜻이에요."}
]}
];
const FINAL_ORDER=["library","science","music","class","garden","gym"];
const FINAL_CLUES=["Read books","Think green","Make music","Study English","Look at flowers","Play sports"];
const BONUS_WORDS=["winter","snow","school","library","music","science","garden","soccer","beautiful","recycle","protect","traditional","I like winter.","Let's save the Earth.","Turn off the lights.","What did you do yesterday?","We should plant trees.","How beautiful!","I played soccer yesterday.","Which is bigger?","Let's work together!"];
const MEMORY=[["winter","겨울"],["beautiful","아름다운"],["library","도서관"],["recycle","재활용하다"],["protect","보호하다"],["yesterday","어제"],["taller","더 키가 큰"],["traditional","전통적인"]];
