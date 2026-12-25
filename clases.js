/* Contenido de cada nivel. Para abrir una clase nueva, completa su objeto (la 4 en adelante solo tiene título).
   quiz: [oración, opciones, posición de la correcta]. drama: [personaje, texto]; "" es narración. */
/* niveles por puntos: los usan la app y la página del profesor */
window.NIVELES=[[0,"Rookie"],[80,"Explorer"],[200,"Adventurer"],[380,"Hero"],[600,"Legend"],[900,"Master of English"]];
/* dirección que recibe el avance; vacía = la app no envía nada */
window.SYNC="https://mor-passport-sync.higgsfield.app/api/sync";
window.CLASES=[
{n:1,t:"Welcome aboard",
 words:[["friend","amigo, amiga"],["song","canción"],["sea","mar"],["shoulder","hombro"],["sleep","dormir"],["cry","llorar"],["sing","cantar"],["name","nombre"]],
 quiz:[["What's ____ name?",["you","your","he"],1],["How old ____ you?",["is","have","are"],2],["I ____ music.",["like","likes","am"],0],["____ is your favourite game?",["What","Are","Do"],0]],
 drama:{t:"The message",l:[["Mia","Leo, look at my phone."],["Leo","What is it?"],["Mia","A message: “I know your secret.”"],["Leo","Who is it from?"],["Mia","I don't know. There is no name."],["Leo","Wait… this is MY number!"]],
  q:"What does Mia say?",o:[["Leo, is this a joke?",[["Leo","No! My phone is here, in my hand."],["","So who has got Leo's number?"]]],["Leo, are you OK?",[["Leo","No. I have got a secret, Mia."],["","He looks at the door. He is scared."]]]]}},
{n:2,t:"All about me",
 words:[["parents","papás"],["grandparents","abuelos"],["uncle","tío"],["aunt","tía"],["cousin","primo, prima"],["son","hijo"],["daughter","hija"],["pet","mascota"]],
 look:[["I <b>am</b> 15.","She <b>is</b> 15."],["I <b>have got</b> a dog.","He <b>has got</b> a dog."],["a man: <b>his</b> name","a woman: <b>her</b> name"]],
 quiz:[["My aunt ____ 40 years old.",["has","is","are"],1],["He ____ got two cousins.",["has","have","is"],0],["This is my uncle. ____ name is Luis.",["Her","He","His"],2],["They ____ my grandparents.",["are","is","have"],0],["I ____ 15 years old.",["have","am","is"],1]],
 song:["We Are Family","Sister Sledge"],mission:"Present one person from your family. Real or invented!",
 frame:["This is my ______.","His / Her name is ______.","He / She is ______ years old.","He / She has got ______."],
 drama:{t:"The other brother",l:[["Leo","The message isn't from me. I have got a brother."],["Mia","A brother? You have got one sister!"],["Leo","He is my twin. His name is Max."],["Mia","Where is he?"],["Leo","I don't know. My parents are very strange about him."],["","Knock, knock."],["Mia","Leo… the boy at the door has got your face!"]],
  q:"What does Leo do?",o:[["Open the door",[["Max","Hello, brother. Is our father at home?"],["","Leo's father is behind them. He is white."]]],["Close the door",[["Max","I have got a photo, Leo. Look."],["","In the photo: Leo, Max and… Mia's mother?"]]]]}},
{n:3,t:"My daily routine",
 words:[["get up","levantarse"],["have breakfast","desayunar"],["have a shower","ducharse"],["go to bed","acostarse"],["always","siempre"],["usually","normalmente"],["sometimes","a veces"],["never","nunca"]],
 look:[["I <b>play</b>.","He <b>plays</b>."],["I <b>don't</b> play.","She <b>doesn't</b> play."],["<b>Do</b> you play?","<b>Does</b> he play?"]],
 quiz:[["She ____ up at seven.",["get","gets","getting"],1],["My cousin ____ like milk.",["doesn't","don't","isn't"],0],["____ you play Roblox?",["Does","Are","Do"],2],["He always ____ breakfast at home.",["have","has","is"],1],["We ____ go to bed early.",["don't","doesn't","aren't"],0]],
 song:["Friday I'm in Love","The Cure"],mission:"Say three things about your mornings.",
 frame:["I usually get up at ______.","I always ______.","I sometimes ______.","I never ______."],
 drama:{t:"Every night at nine",l:[["Mia","Max, why do you send messages?"],["Max","Because our father doesn't tell the truth."],["Leo","What do you mean?"],["Max","He goes out every night at nine. He never says where."],["Mia","Does he always go alone?"],["Max","He usually takes a black bag."],["","The clock says 8:59. The door opens."]],
  q:"What do they do?",o:[["Follow him",[["Leo","He stops at a house. He has got a key."],["Mia","Leo… that's MY house."]]],["Look for the bag",[["Max","It's under his bed. Open it!"],["","Inside there are three passports. All of them say “Leo”."]]]]}},
{n:4,t:"What did you do?"},{n:5,t:"My best weekend ever"},{n:6,t:"My plans"},{n:7,t:"Bigger, better, the best"},{n:8,t:"Final Challenge"}
];
