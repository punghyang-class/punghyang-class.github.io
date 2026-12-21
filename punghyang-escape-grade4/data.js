"use strict";
const ROOMS=[
{id:"class",name:"4학년 교실",en:"Classroom",icon:"📚",color:"#91d8cb",key:"8",scene:"class.webp",clueName:"분실물 편지",clueIcon:"✉️",cluePos:[30,32],clueTitle:"우리 반 시간표",clueText:"Look at the timetable. The desk number comes first. The blackboard number comes next.",clueKo:"시간표를 살펴보자. 교탁 숫자 → 칠판 숫자 순으로 열쇠 상자를 열어야 해.",noteTable:[["Monday","Music"],["Tuesday","English"],["Wednesday","Science"],["Thursday","P.E."],["Friday","Art"]],lockPos:[91,66],order:[0,1],puzzles:[
 {name:"교탁",icon:"🗓️",pos:[72,52],title:"Our Timetable",sub:"시간표를 보고 알맞은 답을 고르세요.",type:"quiz",fragment:"3",questions:[
 {q:"On Monday, we have _____.",opts:["Art","Music","English","Science"],a:1},
 {q:"On Tuesday, we have _____.",opts:["Music","Art","English","P.E."],a:2},
 {q:"We have art on _____.",opts:["Friday","Monday","Tuesday","Wednesday"],a:0}],hint:"Monday는 월요일, Tuesday는 화요일, Friday는 금요일이에요."},
 {name:"칠판",icon:"🧩",pos:[55,29],title:"Make a Sentence",sub:"단어를 바른 순서로 눌러 두 문장을 완성하세요.",type:"order",fragment:"7",rounds:[
 {prompt:"나는 영어가 좋아요.",items:["English.","I","like"],answer:[1,2,0]},
 {prompt:"오늘 무슨 요일이야?",items:["is","day","What","it?"],answer:[2,1,0,3]}],hint:"I like ...는 '~을 좋아해요', What day is it?은 요일을 묻는 표현이에요."}
]},
{id:"library",name:"도서관",en:"Library",icon:"📖",color:"#e7c287",key:"1",scene:"library.webp",clueName:"사서 선생님의 메모",clueIcon:"📜",cluePos:[15,46],clueTitle:"책을 제자리로!",clueText:"Find the right books. Enter the bookcase number first. Then enter the table number.",clueKo:"책을 알맞은 곳으로 돌려놓자. 책장 숫자 → 독서 탁자 숫자 순으로 입력해.",noteTable:[["Red","빨간색 책"],["Blue","파란색 책"],["Green","초록색 책"],["Yellow","노란색 책"]],lockPos:[82,70],order:[1,0],puzzles:[
 {name:"독서 탁자",icon:"🔢",pos:[49,67],title:"Book Number Puzzle",sub:"영어 숫자를 읽고 작은 수부터 큰 수 순으로 책을 정리하세요.",type:"order",fragment:"2",rounds:[
 {prompt:"One to four. (1부터 4까지)",items:["three","one","four","two"],answer:[1,3,0,2]},
 {prompt:"Five to eight. (5부터 8까지)",items:["eight","six","five","seven"],answer:[2,1,3,0]}],hint:"one, two, three, four / five, six, seven, eight 순서예요."},
 {name:"책장",icon:"📚",pos:[55,32],title:"Color Book Match",sub:"영어 색깔 표현과 뜻이 맞는 책을 연결하세요.",type:"match",fragment:"6",pairs:[
 ["A red book.","빨간 책"],["A blue book.","파란 책"],["A green book.","초록 책"],["A yellow book.","노란 책"]],hint:"red, blue, green, yellow는 색깔을 나타내요."}
]},
{id:"music",name:"음악실",en:"Music Room",icon:"🎵",color:"#e8abdc",key:"6",scene:"music.webp",clueName:"공연 프로그램",clueIcon:"📋",cluePos:[15,30],clueTitle:"풍향 작은 음악회",clueText:"Look! Four friends can play music. Enter the piano number first. Then enter the music stand number.",clueKo:"친구들이 어떤 악기를 연주할 수 있는지 살펴보자. 피아노 숫자 → 악보대 숫자 순으로 입력해.",noteTable:[["Mina","piano"],["Joon","guitar"],["Yuna","recorder"],["Minho","drum"]],lockPos:[83,73],order:[0,1],puzzles:[
 {name:"피아노",icon:"🎹",pos:[18,53],title:"Can You Play Music?",sub:"공연 프로그램을 보고 알맞은 대답을 고르세요.",type:"quiz",fragment:"4",questions:[
 {q:"Can Mina play the piano?",opts:["No, she can't.","Yes, she can.","No, I don't.","Yes, I am."],a:1},
 {q:"What can Joon play?",opts:["The piano.","The drum.","The guitar.","The recorder."],a:2},
 {q:"What can Minho play?",opts:["The drum.","The piano.","The guitar.","The recorder."],a:0}],hint:"Can은 '~할 수 있니?'라고 물을 때 쓰는 표현이에요. 음악회 프로그램을 보세요."},
 {name:"악보대",icon:"🎼",pos:[50,44],title:"Music Word Puzzle",sub:"섞인 알파벳을 보고 알맞은 영어 단어를 입력하세요.",type:"spell",fragment:"9",words:[
 {mix:"A N O P I",meaning:"피아노",answer:"piano"},
 {mix:"U D M R",meaning:"북",answer:"drum"},
 {mix:"G N I S",meaning:"노래하다",answer:"sing"},
 {mix:"O G S N",meaning:"노래",answer:"song"}],hint:"뜻을 참고해 알파벳을 순서대로 입력하세요. 대소문자는 구분하지 않아요."}
]},
{id:"science",name:"과학실",en:"Science Room",icon:"🔬",color:"#9de5ae",key:"3",scene:"science.webp",clueName:"환경 실천 포스터",clueIcon:"📋",cluePos:[13,27],clueTitle:"Save Our Earth!",clueText:"Save water. Plant trees. Keep our school clean. Enter the recycling bin number first, then the plant number.",clueKo:"물을 아끼고 나무를 심고 학교를 깨끗하게 하자. 분리수거함 숫자 → 화분 숫자가 암호야.",noteTable:[["save","아끼다"],["waste","낭비하다"],["plant","심다"],["trash","쓰레기"],["pick up","줍다"],["throw","던지다"]],lockPos:[68,75],order:[1,0],puzzles:[
 {name:"화분",icon:"🌱",pos:[48,57],title:"Good or Bad for Earth?",sub:"지구를 지키는 좋은 행동인지 나쁜 행동인지 분류하세요.",type:"classify",fragment:"8",groups:["Good 👍","Bad 👎"],cards:[
 {text:"Plant a tree.",group:0},{text:"Waste water.",group:1},{text:"Pick up trash.",group:0},{text:"Waste food.",group:1},{text:"Save water.",group:0},{text:"Throw trash on the ground.",group:1}],hint:"노트의 영어 단어 뜻을 확인하세요. waste는 낭비하다, save는 아끼다예요."},
 {name:"분리수거함",icon:"♻️",pos:[88,58],title:"Match the Green Signs",sub:"학교를 깨끗하게 만드는 영어 표현과 우리말을 연결하세요.",type:"match",fragment:"1",pairs:[["Save water.","물을 아껴요."],["Plant a tree.","나무를 심어요."],["Pick up trash.","쓰레기를 주워요."],["Recycle paper.","종이를 재활용해요."]],hint:"영어 단어의 뜻을 노트에서 찾아보세요. recycle은 '재활용하다'예요."}
]},
{id:"gym",name:"체육관",en:"Gym",icon:"🏀",color:"#f9b88a",key:"9",scene:"gym.webp",clueName:"경기 기록지",clueIcon:"🧾",cluePos:[84,26],clueTitle:"The School Sports Day",clueText:"Look at the scores. Enter the basketball number first. Then enter the locker number.",clueKo:"경기 점수를 읽어 보자. 농구공 숫자 → 보관함 숫자 순으로 입력해야 해.",noteTable:[["Wind","ten (10)"],["Star","fourteen (14)"],["Moon","twelve (12)"],["Sun","sixteen (16)"]],lockPos:[30,68],order:[0,1],puzzles:[
 {name:"농구공",icon:"🏀",pos:[74,70],title:"Scoreboard Numbers",sub:"점수 기록을 보고 영어 숫자를 읽어 보세요.",type:"quiz",fragment:"5",questions:[
 {q:"Star: How many points?",opts:["Ten","Twelve","Fourteen","Sixteen"],a:2},
 {q:"Which team has twelve points?",opts:["Star","Moon","Sun","Wind"],a:1},
 {q:"Sun: How many points?",opts:["Sixteen","Fourteen","Ten","Twelve"],a:0}],hint:"ten=10, twelve=12, fourteen=14, sixteen=16입니다."},
 {name:"운동기구 보관함",icon:"👟",pos:[89,54],title:"Race Finish Order",sub:"친구와 색깔 팀의 도착 순서를 읽고 올바른 순서로 배열하세요.",type:"order",fragment:"2",rounds:[
 {prompt:"Mina: first.\nJoon: second.\nYuna: third.\nMinho: fourth.",items:["Minho","Yuna","Mina","Joon"],answer:[2,3,1,0]},
 {prompt:"Blue: first.\nGreen: second.\nRed: third.",items:["Red","Green","Blue"],answer:[2,1,0]}],hint:"first=첫째, second=둘째, third=셋째, fourth=넷째예요."}
]},
{id:"garden",name:"풍향 쉼터",en:"School Garden",icon:"🌼",color:"#ffe29b",key:"5",scene:"garden.webp",clueName:"친구의 겨울 편지",clueIcon:"💌",cluePos:[33,39],clueTitle:"A Winter Message",clueText:"It's winter. I like snow and yellow flowers. Enter the flower bed number first, then the wooden bench number.",clueKo:"겨울이야. 나는 눈과 노란 꽃을 좋아해. 화단 숫자 → 나무 벤치 숫자 순서로 입력해.",noteTable:[["winter","겨울"],["snow","눈"],["flower","꽃"],["cloud","구름"],["snowy","눈이 오는"],["yellow","노란색"]],lockPos:[87,42],order:[0,1],puzzles:[
 {name:"화단",icon:"🌼",pos:[84,79],title:"Winter Word Search",sub:"영어 단어 네 개를 찾아 처음 글자와 마지막 글자를 눌러 연결하세요.",type:"wordsearch",fragment:"7",words:["WINTER","SNOW","FLOWER","CLOUD"],hint:"winter=겨울, snow=눈, flower=꽃, cloud=구름. 가로·세로·대각선에서 찾아보세요."},
 {name:"나무 벤치",icon:"🪑",pos:[13,72],title:"Winter Talk",sub:"친구들과 나눈 짧은 대화에서 알맞은 표현을 고르세요.",type:"quiz",fragment:"4",questions:[
 {q:"A: How's the weather?\nB: _____",opts:["It's snowy.","It's a book.","I'm nine.","I can swim."],a:0},
 {q:"A: Do you like winter?\nB: _____",opts:["It's Monday.","Yes, I do.","I'm happy.","I can run."],a:1},
 {q:"A: What color is the flower?\nB: It's _____.",opts:["a dog","cold","yellow","small"],a:2}],hint:"weather=날씨, like=좋아하다, color=색깔이에요."}
]}
];
const FINAL_ORDER=["library","science","music","class","garden","gym"];
const FINAL_CLUES=["Read a book","Save water","Play the piano","Study English","Look at flowers","Play soccer"];
const BONUS_WORDS=["apple","book","pencil","school","music","piano","drum","snow","winter","flower","yellow","green","red","blue","I like English.","It's sunny.","Can you swim?","Yes, I can.","It's Monday.","Let's play soccer.","What color is it?"];
const MEMORY=[["apple","사과"],["pencil","연필"],["school","학교"],["piano","피아노"],["winter","겨울"],["flower","꽃"],["yellow","노란색"],["cloud","구름"]];
