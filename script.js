
/* =========================================
   RIFF ZONE – PEŁNY SILNIK STRONY
========================================= */

/* AKORDY */

const chords = [
  {n:"C",t:"dur",f:["x",3,2,0,1,0],d:"C-dur. Graj od piątej struny. Jest to popularny akord używany w wielu piosenkach."},
  {n:"D",t:"dur",f:["x","x",0,2,3,2],d:"D-dur. Graj od czwartej struny. Uważaj, aby nie uderzać dwóch najgrubszych strun."},
  {n:"E",t:"dur",f:[0,2,2,1,0,0],d:"E-dur. Możesz zagrać wszystkie sześć strun."},
  {n:"F",t:"dur",f:[1,3,3,2,1,1],d:"F-dur. Klasyczny chwyt barowy. Palec wskazujący dociska struny na pierwszym progu."},
  {n:"G",t:"dur",f:[3,2,0,0,0,3],d:"G-dur. Jeden z podstawowych akordów gitarowych."},
  {n:"A",t:"dur",f:["x",0,2,2,2,0],d:"A-dur. Graj od piątej struny."},
  {n:"H",t:"dur",f:["x",2,4,4,4,2],d:"H-dur. Akord barowy, który wymaga dociskania kilku strun."},

  {n:"Am",t:"moll",f:["x",0,2,2,1,0],d:"A-moll. Akord molowy o charakterystycznym brzmieniu."},
  {n:"Dm",t:"moll",f:["x","x",0,2,3,1],d:"D-moll. Graj od czwartej struny."},
  {n:"Em",t:"moll",f:[0,2,2,0,0,0],d:"E-moll. Bardzo prosty chwyt, przy którym możesz uderzać wszystkie struny."},
  {n:"Cm",t:"moll",f:["x",3,5,5,4,3],d:"C-moll. Chwyt barowy."},
  {n:"Fm",t:"moll",f:[1,3,3,1,1,1],d:"F-moll. Chwyt barowy na pierwszym progu."},
  {n:"Gm",t:"moll",f:[3,5,5,3,3,3],d:"G-moll. Chwyt barowy na trzecim progu."},
  {n:"Hm",t:"moll",f:["x",2,4,4,3,2],d:"H-moll. Chwyt barowy."},

  {n:"Cmaj7",t:"maj7",f:["x",3,2,0,0,0],d:"C-dur z dodaną wielką septymą."},
  {n:"Dmaj7",t:"maj7",f:["x","x",0,2,2,2],d:"D-dur z dodaną wielką septymą."},
  {n:"Emaj7",t:"maj7",f:[0,2,1,1,0,0],d:"E-dur z dodaną wielką septymą."},
  {n:"Gmaj7",t:"maj7",f:[3,2,0,0,0,2],d:"G-dur z dodaną wielką septymą."},
  {n:"Amaj7",t:"maj7",f:["x",0,2,1,2,0],d:"A-dur z dodaną wielką septymą."},

  {n:"C7",t:"7",f:["x",3,2,3,1,0],d:"C7 – akord dominantowy."},
  {n:"D7",t:"7",f:["x","x",0,2,1,2],d:"D7 – akord dominantowy."},
  {n:"E7",t:"7",f:[0,2,0,1,0,0],d:"E7 – akord dominantowy."},
  {n:"G7",t:"7",f:[3,2,0,0,0,1],d:"G7 – akord dominantowy."},
  {n:"A7",t:"7",f:["x",0,2,0,2,0],d:"A7 – akord dominantowy."},

  {n:"C6",t:"6",f:["x",3,2,2,1,0],d:"C6 – akord durowy z dodaną sekstą."},
  {n:"D6",t:"6",f:["x","x",0,2,0,2],d:"D6 – akord durowy z dodaną sekstą."},
  {n:"E6",t:"6",f:[0,2,2,1,2,0],d:"E6 – akord durowy z dodaną sekstą."},
  {n:"G6",t:"6",f:[3,2,0,0,0,0],d:"G6 – akord durowy z dodaną sekstą."},
  {n:"A6",t:"6",f:["x",0,2,2,2,2],d:"A6 – akord durowy z dodaną sekstą."},

  {n:"Am7",t:"m7",f:["x",0,2,0,1,0],d:"A-moll z małą septymą."},
  {n:"Dm7",t:"m7",f:["x","x",0,2,1,1],d:"D-moll z małą septymą."},
  {n:"Em7",t:"m7",f:[0,2,0,0,0,0],d:"E-moll z małą septymą."},
  {n:"Cm7",t:"m7",f:["x",3,5,3,4,3],d:"C-moll z małą septymą."},
  {n:"Gm7",t:"m7",f:[3,5,3,3,3,3],d:"G-moll z małą septymą."}
];

const typeNames={
  dur:"Durowy",
  moll:"Molowy",
  maj7:"Durowy septymowy",
  "7":"Dominantowy",
  "6":"Sekstowy",
  m7:"Molowy septymowy"
};

let selectedChord=chords[0];
let audioContext=null;
let oscillators=[];

function chordDiagram(frets,large=false){
  const w=large?190:125;
  const h=large?155:120;
  const left=large?30:20;
  const right=w-12;
  const top=25;
  const bottom=h-22;
  const spacing=(right-left)/5;
  const fretSpacing=(bottom-top)/5;
  const values=frets.filter(x=>typeof x==="number");
  const maxFret=Math.max(0,...values);
  const offset=maxFret>4?Math.max(1,maxFret-3):0;

  let svg=`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Diagram akordu">`;

  for(let i=0;i<6;i++){
    const x=left+i*spacing;
    svg+=`<line x1="${x}" y1="${top}" x2="${x}" y2="${bottom}" stroke="#777"/>`;
  }

  for(let i=0;i<=5;i++){
    const y=top+i*fretSpacing;
    svg+=`<line x1="${left}" y1="${y}" x2="${right}" y2="${y}" stroke="${i===0&&offset===0?"#eee":"#777"}" stroke-width="${i===0&&offset===0?3:1}"/>`;
  }

  frets.forEach((f,i)=>{
    const x=left+i*spacing;
    if(f==="x"){
      svg+=`<text x="${x}" y="14" fill="#e87838" font-size="12" text-anchor="middle">×</text>`;
    }else if(f===0){
      svg+=`<circle cx="${x}" cy="14" r="4" fill="none" stroke="#aaa" stroke-width="1.5"/>`;
    }else{
      const y=top+(f-offset-.5)*fretSpacing;
      if(y>=top-2&&y<=bottom+2){
        svg+=`<circle cx="${x}" cy="${y}" r="${large?7:5}" fill="#f07835"/>`;
      }
    }
  });

  if(offset>0){
    svg+=`<text x="${w-8}" y="${top+fretSpacing/2}" fill="#aaa" font-size="9">${offset+1}</text>`;
  }

  svg+="</svg>";
  return svg;
}

function renderChords(){
  const grid=document.getElementById("chordGrid");
  const search=document.getElementById("chordSearch").value.toLowerCase();
  const type=document.getElementById("chordType").value;

  const filtered=chords.filter(c=>
    c.n.toLowerCase().includes(search)&&(type==="all"||c.t===type)
  );

  grid.innerHTML=filtered.length?filtered.map(c=>`
    <button class="chord-card ${selectedChord.n===c.n?"selected":""}" onclick="selectChord('${c.n}')">
      <h3>${c.n}</h3>
      ${chordDiagram(c.f)}
      <div class="chord-type">${typeNames[c.t]}</div>
    </button>
  `).join(""):"<p>Nie znaleziono takiego akordu.</p>";
}

function selectChord(name){
  selectedChord=chords.find(c=>c.n===name)||chords[0];
  document.getElementById("detailName").textContent=selectedChord.n;
  document.getElementById("detailDiagram").innerHTML=chordDiagram(selectedChord.f,true);
  document.getElementById("detailDescription").textContent=selectedChord.d;
  renderChords();
}

function stopAudio(){
  oscillators.forEach(o=>{try{o.stop()}catch(e){}});
  oscillators=[];
}

function playSelectedChord(){
  stopAudio();
  const AudioContextClass=window.AudioContext||window.webkitAudioContext;
  if(!AudioContextClass)return;
  audioContext=audioContext||new AudioContextClass();
  if(audioContext.state==="suspended")audioContext.resume();

  const openNotes=[82.41,110,146.83,196,246.94,329.63];

  selectedChord.f.forEach((f,i)=>{
    if(f==="x")return;
    const osc=audioContext.createOscillator();
    const gain=audioContext.createGain();
    osc.type="triangle";
    osc.frequency.value=openNotes[i]*Math.pow(2,Number(f)/12);

    gain.gain.setValueAtTime(.0001,audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(.055,audioContext.currentTime+.02);
    gain.gain.exponentialRampToValueAtTime(.0001,audioContext.currentTime+2);

    osc.connect(gain);
    gain.connect(audioContext.destination);
    osc.start();
    osc.stop(audioContext.currentTime+2.1);
    oscillators.push(osc);
  });
}

/* NAWIGACJA */

function showPage(name){
  document.querySelectorAll(".view").forEach(v=>v.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach(v=>v.classList.remove("active"));

  document.getElementById("page-"+name).classList.add("active");
  document.querySelector(`[data-page="${name}"]`).classList.add("active");

  stopAudio();
  window.scrollTo({top:document.querySelector(".navigation").offsetTop,behavior:"smooth"});
}

/* LEKCJE */

const lessons={
  "początkujący":[
    ["01","Poznaj swoją gitarę","Poznaj sześć strun, progi, główkę, gryf i korpus. Dowiedz się, jak trzymać instrument."],
    ["02","Strojenie gitary","Poznaj nazwy pustych strun i naucz się sprawdzać, czy instrument jest nastrojony."],
    ["03","Pierwsze akordy","Poznaj C, G, D, Em i Am. Ćwicz spokojne zmiany chwytów."],
    ["04","Pierwsze bicie","Naucz się uderzeń kostką w dół i naprzemiennych ruchów góra–dół."],
    ["05","Zmiana akordów","Ćwicz przechodzenie między dwoma chwytami bez zatrzymywania rytmu."],
    ["06","Pierwszy riff","Poznaj prosty riff oparty na pojedynczych dźwiękach."]
  ],
  "średni":[
    ["07","Akordy barowe","Poznaj kształty akordów z poprzeczką i ćwicz ich czyste brzmienie."],
    ["08","Power chordy","Poznaj akordy kwintowe, często używane w rocku i punk rocku."],
    ["09","Rytm i dynamika","Ćwicz akcentowanie, pauzy i różne schematy rytmiczne."],
    ["10","Czytanie tabulatur","Odczytuj proste melodie i riffy z zapisu TAB."],
    ["11","Skala pentatoniczna","Poznaj podstawowy układ skali i ćwicz krótkie melodie."],
    ["12","Własne riffy","Łącz dźwięki i twórz krótkie gitarowe motywy."]
  ],
  "zaawansowany":[
    ["13","Legato","Ćwicz płynne łączenie dźwięków technikami hammer-on i pull-off."],
    ["14","Bending i vibrato","Poznaj kontrolowane podciąganie strun i vibrato."],
    ["15","Arpeggia","Rozkładaj akordy na pojedyncze dźwięki."],
    ["16","Rytm zaawansowany","Ćwicz synkopy, nieregularne akcenty i zmianę metrum."],
    ["17","Improwizacja","Buduj frazy i łącz je w dłuższe wypowiedzi muzyczne."],
    ["18","Komponowanie","Twórz własne progresje akordów, riffy i melodie."]
  ]
};

let currentLevel="początkujący";
let completedLessons=new Set();

function filterLessons(level,button){
  currentLevel=level;
  document.querySelectorAll(".level").forEach(b=>b.classList.remove("active"));
  button.classList.add("active");
  renderLessons();
}

function renderLessons(){
  document.getElementById("lessonGrid").innerHTML=lessons[currentLevel].map(item=>{
    const id=item[0];
    const done=completedLessons.has(id);
    return `<article class="lesson-card">
      <div class="lesson-number">${item[0]}</div>
      <h3>${item[1]}</h3>
      <p>${item[2]}</p>
      <button class="${done?"done":""}" onclick="toggleLesson('${id}')">
        ${done?"✓ Ukończono":"OZNACZ JAKO UKOŃCZONE"}
      </button>
    </article>`;
  }).join("");
}

function toggleLesson(id){
  if(completedLessons.has(id))completedLessons.delete(id);
  else completedLessons.add(id);

  markDailyActivity();
  saveProgress();
  renderLessons();
  updateProgress();
}

function updateProgress(){
  const count=completedLessons.size;
  document.getElementById("completedCount").textContent=count;
  document.getElementById("progressBar").style.width=(count/18*100)+"%";
}

function saveProgress(){
  localStorage.setItem("riffZoneLessons",JSON.stringify([...completedLessons]));
}

function loadProgress(){
  try{
    completedLessons=new Set(JSON.parse(localStorage.getItem("riffZoneLessons")||"[]"));
  }catch(e){
    completedLessons=new Set();
  }
}

/* DZIENNA PASSA */

function dateKey(date=new Date()){
  const y=date.getFullYear();
  const m=String(date.getMonth()+1).padStart(2,"0");
  const d=String(date.getDate()).padStart(2,"0");
  return `${y}-${m}-${d}`;
}

function yesterdayKey(){
  const d=new Date();
  d.setDate(d.getDate()-1);
  return dateKey(d);
}

function loadStreak(){
  const saved=JSON.parse(localStorage.getItem("riffZoneStreak")||"{}");
  let streak=saved.streak||0;

  if(saved.last!==dateKey()&&saved.last!==yesterdayKey())streak=0;

  document.getElementById("streakCount").textContent=streak;
  document.getElementById("streakRecord").textContent=(saved.record||0)+" dni";

  let message="Zrób dziś ćwiczenie, aby rozpocząć swoją passę.";
  if(saved.last===dateKey())message="Dzisiejsza nauka zaliczona. Świetna robota!";
  else if(streak>0)message="Twoja passa trwa. Zrób dziś ćwiczenie, aby ją utrzymać.";

  document.getElementById("streakMessage").textContent=message;
}

function markDailyActivity(){
  const today=dateKey();
  const saved=JSON.parse(localStorage.getItem("riffZoneStreak")||"{}");
  let streak=saved.streak||0;
  let record=saved.record||0;

  if(saved.last!==today){
    streak=saved.last===yesterdayKey()?streak+1:1;
  }

  record=Math.max(record,streak);

  localStorage.setItem("riffZoneStreak",JSON.stringify({
    last:today,
    streak,
    record
  }));
  loadStreak();
}

/* METRONOM */

let metroRunning=false;
let metroTimer=null;
let metroBeat=0;
let metroContext=null;

function getBpm(){
  return Number(document.getElementById("bpmSlider").value);
}

function changeBpm(change){
  const slider=document.getElementById("bpmSlider");
  slider.value=Math.max(40,Math.min(220,getBpm()+change));
  document.getElementById("bpmValue").textContent=slider.value;

  if(metroRunning){
    clearInterval(metroTimer);
    metroTimer=setInterval(metroTick,60000/getBpm());
  }
}

document.getElementById("bpmSlider").addEventListener("input",()=>{
  document.getElementById("bpmValue").textContent=getBpm();
  if(metroRunning){
    clearInterval(metroTimer);
    metroTimer=setInterval(metroTick,60000/getBpm());
  }
});

function getMeter(){
  return Number(document.getElementById("metroMeter").value);
}

function updateBeatLights(){
  const count=getMeter();
  document.getElementById("beatLights").innerHTML=
    Array.from({length:count},(_,i)=>
      `<span class="beat-light ${i===metroBeat?"active":""}"></span>`
    ).join("");
}

function metroClick(accent){
  const AudioContextClass=window.AudioContext||window.webkitAudioContext;
  if(!AudioContextClass)return;

  metroContext=metroContext||new AudioContextClass();
  if(metroContext.state==="suspended")metroContext.resume();

  const osc=metroContext.createOscillator();
  const gain=metroContext.createGain();
  osc.type="sine";
  osc.frequency.value=accent?1100:750;

  gain.gain.setValueAtTime(.0001,metroContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(accent?.23:.13,metroContext.currentTime+.005);
  gain.gain.exponentialRampToValueAtTime(.0001,metroContext.currentTime+.07);

  osc.connect(gain);
  gain.connect(metroContext.destination);
  osc.start();
  osc.stop(metroContext.currentTime+.08);
}

function metroTick(){
  const accent=document.getElementById("metroAccent").value==="first"&&metroBeat===0;
  metroClick(accent);
  updateBeatLights();
  metroBeat=(metroBeat+1)%getMeter();
}

function startMetronome(){
  metroRunning=true;
  metroBeat=0;

  document.getElementById("metroStatus").textContent="DZIAŁA";
  document.getElementById("metroStatus").classList.add("running");
  document.getElementById("metroButton").textContent="■ ZATRZYMAJ METRONOM";

  metroTick();
  metroTimer=setInterval(metroTick,60000/getBpm());
}

function stopMetronome(){
  metroRunning=false;
  clearInterval(metroTimer);
  metroTimer=null;
  metroBeat=0;

  document.getElementById("metroStatus").textContent="ZATRZYMANY";
  document.getElementById("metroStatus").classList.remove("running");
  document.getElementById("metroButton").textContent="▶ URUCHOM METRONOM";
  updateBeatLights();
}

function toggleMetronome(){
  if(metroRunning)stopMetronome();
  else startMetronome();
}

document.getElementById("metroMeter").addEventListener("change",()=>{
  metroBeat=0;
  updateBeatLights();
});

document.getElementById("metroAccent").addEventListener("change",()=>{
  updateBeatLights();
});

/* QUIZ */

const questions=[
  {q:"Ile strun ma standardowa gitara?",a:["4","5","6","7"],c:2,w:"Standardowa gitara ma sześć strun."},
  {q:"Co oznacza cyfra 0 w tabulaturze?",a:["Pustą strunę","Pierwszy próg","Drugi próg","Tłumienie"],c:0,w:"Zero oznacza zagranie struny bez dociskania jej na progu."},
  {q:"Jaka nuta występuje po A w polskim zapisie?",a:["G","H","C","D"],c:1,w:"Kolejność nazw to C, D, E, F, G, A, H."},
  {q:"Co oznacza znak x przy strunie w diagramie?",a:["Zagraj głośniej","Zagraj pustą strunę","Nie graj tej struny","Zagraj na dziesiątym progu"],c:2,w:"Krzyżyk oznacza, że danej struny nie uderzamy."},
  {q:"Ile ćwierćnut mieści się w takcie 4/4?",a:["Dwie","Trzy","Cztery","Osiem"],c:2,w:"Metrum 4/4 oznacza cztery ćwierćnuty w takcie."},
  {q:"Która struna jest najcieńsza?",a:["E basowa","A","D","e wiolinowa"],c:3,w:"Najcieńsza struna to wysokie e."},
  {q:"Co oznacza symbol h w tabulaturze?",a:["Hammer-on","Harmonia","Pusta struna","Pauza"],c:0,w:"Hammer-on to uderzenie palcem w wyższy próg bez ponownego kostkowania."},
  {q:"Co oznacza BPM?",a:["Rodzaj akordu","Uderzenia na minutę","Numer progu","Typ struny"],c:1,w:"BPM to liczba uderzeń na minutę."}
];

let quizIndex=0;
let quizScore=0;
let quizAnswered=false;

function renderQuiz(){
  const q=questions[quizIndex];
  quizAnswered=false;

  document.getElementById("quizProgress").textContent=`PYTANIE ${quizIndex+1}/${questions.length}`;
  document.getElementById("quizQuestion").textContent=q.q;
  document.getElementById("quizFeedback").textContent="";
  document.getElementById("nextQuestion").disabled=true;
  document.getElementById("nextQuestion").textContent="NASTĘPNE PYTANIE →";

  document.getElementById("quizOptions").innerHTML=q.a.map((a,i)=>
    `<button class="quiz-option" onclick="answerQuiz(${i})">${a}</button>`
  ).join("");
}

function answerQuiz(index){
  if(quizAnswered)return;
  quizAnswered=true;
  markDailyActivity();

  const q=questions[quizIndex];
  const buttons=document.querySelectorAll(".quiz-option");

  buttons.forEach((b,i)=>{
    b.disabled=true;
    if(i===q.c)b.classList.add("correct");
    else if(i===index)b.classList.add("wrong");
  });

  if(index===q.c){
    quizScore++;
    document.getElementById("quizFeedback").textContent="✓ Dobrze! "+q.w;
  }else{
    document.getElementById("quizFeedback").textContent="Spróbuj zapamiętać: "+q.w;
  }

  document.getElementById("nextQuestion").disabled=false;
}

function nextQuiz(){
  if(!quizAnswered)return;
  quizIndex++;

  if(quizIndex>=questions.length){
    document.getElementById("quizProgress").textContent="KONIEC QUIZU";
    document.getElementById("quizQuestion").textContent=`Twój wynik: ${quizScore}/${questions.length}`;
    document.getElementById("quizOptions").innerHTML="";
    document.getElementById("quizFeedback").textContent=
      quizScore===questions.length
      ?"Świetnie! Wszystkie odpowiedzi poprawne."
      :"Dobra robota! Przejrzyj lekcje i spróbuj ponownie.";
    document.getElementById("nextQuestion").textContent="SPRÓBUJ JESZCZE RAZ";
    document.getElementById("nextQuestion").disabled=false;
    document.getElementById("nextQuestion").onclick=restartQuiz;
    return;
  }
  renderQuiz();
}

function restartQuiz(){
  quizIndex=0;
  quizScore=0;
  document.getElementById("nextQuestion").onclick=nextQuiz;
  renderQuiz();
}

/* START */

loadProgress();
renderChords();
selectChord("C");
renderLessons();
renderQuiz();
updateProgress();
loadStreak();
updateBeatLights();

window.addEventListener("beforeunload",stopMetronome);
