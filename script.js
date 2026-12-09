const QUESTIONS=[
 {q:"What rank is Sung Jin-Woo when the story begins?",a:["E-Rank","C-Rank","A-Rank","S-Rank"],c:0,n:"The weakest hunter in the world."},
 {q:"In which dungeon does Jin-Woo nearly die and receive the System?",a:["Red Gate","Double Dungeon","Demon Castle","Jeju Island"],c:1,n:"The hidden stone-statue dungeon changed everything."},
 {q:"What is Jin-Woo's class after the Job Change quest?",a:["Assassin","Berserker","Necromancer","Mage"],c:2,n:"He gains the power to raise the dead."},
 {q:"Which shadow knight is Jin-Woo's first loyal commander?",a:["Tank","Igris","Iron","Tusk"],c:1,n:"Igris the Bloodred, from the Double Dungeon."},
 {q:"What is the name of Jin-Woo's younger sister?",a:["Sung Jin-Ah","Cha Hae-In","Yoo Soo-Hyun","Lee Joo-Hee"],c:0,n:"Jin-Ah is the reason he fights so hard."},
 {q:"Which creature becomes Jin-Woo's most powerful shadow after the Jeju Island raid?",a:["Ant King Beru","Igris","Baran","Kaisel"],c:0,n:"Beru begins as the terrifying Ant King."},
 {q:"What ability lets Jin-Woo turn defeated enemies into soldiers?",a:["Shadow Exchange","Shadow Extraction","Dagger Rush","Ruler's Authority"],c:1,n:"Arise!"},
 {q:"Which S-Rank hunter notices Jin-Woo has a strange, pleasant scent?",a:["Go Gun-Hee","Baek Yoon-Ho","Cha Hae-In","Choi Jong-In"],c:2,n:"Cha Hae-In of the Hunters Guild."},
 {q:"Who is the head of the Korean Hunters Association?",a:["Go Gun-Hee","Thomas Andre","Woo Jin-Cheol","Goto Ryuji"],c:0,n:"Chairman Go Gun-Hee."},
 {q:"What does the Player do each day to avoid the Penalty Quest?",a:["Complete the Daily Quest","Visit the Hunter Guild","Clear a Gate","Pay a fee"],c:0,n:"Push-ups, sit-ups and running turn him into a powerhouse."}
];
const XP_PER=100;
const RANKS=[
 {min:10,r:"N",t:"National-Level Hunter",m:"A perfect clear. The Shadow Monarch himself would nod."},
 {min:9,r:"S",t:"S-Rank Hunter",m:"Elite knowledge. You stand with the strongest."},
 {min:7,r:"A",t:"A-Rank Hunter",m:"Impressive. Guilds would fight to recruit you."},
 {min:5,r:"B",t:"B-Rank Hunter",m:"A solid raider. A few more dungeons and you will rise."},
 {min:3,r:"C",t:"C-Rank Hunter",m:"You survived, but the Gates are getting harder."},
 {min:0,r:"E",t:"E-Rank Hunter",m:"Everyone starts weak. Retake and level up."}
];
const $=id=>document.getElementById(id);
let name="",idx=0,score=0,right=0,order=[];

function show(id){["start","quiz","end"].forEach(s=>$(s).classList.toggle("hidden",s!==id))}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

function start(){
  const v=$("name").value.trim();
  if(v.length<2){$("err").textContent="Hunter name must be at least 2 characters.";return}
  name=v;idx=0;score=0;right=0;
  $("hn").textContent=name;$("xp").textContent=0;
  show("quiz");load();
}
function load(){
  const d=QUESTIONS[idx];
  $("qn").textContent="Question "+(idx+1)+" of "+QUESTIONS.length;
  $("pb").style.width=(idx/QUESTIONS.length*100)+"%";
  $("pb").parentNode.setAttribute("aria-valuenow",idx);
  $("q").textContent=d.q;
  $("fb").textContent="";$("fb").className="fb";
  $("next").classList.add("hidden");
  $("next").textContent=idx===QUESTIONS.length-1?"See My Rank":"Next Question";
  const box=$("opts");box.innerHTML="";
  order=shuffle(d.a.map((t,i)=>({t,ok:i===d.c})));
  order.forEach((o,i)=>{
    const b=document.createElement("button");
    b.className="opt";b.textContent=o.t;
    b.addEventListener("click",()=>pick(i));
    box.appendChild(b);
  });
}
function pick(i){
  const btns=[...document.querySelectorAll(".opt")];
  btns.forEach((b,k)=>{b.disabled=true;if(order[k].ok)b.classList.add("right")});
  const d=QUESTIONS[idx],fb=$("fb");
  if(order[i].ok){
    score+=XP_PER;right++;
    fb.className="fb good";fb.innerHTML="Correct! +"+XP_PER+" XP<small>"+d.n+"</small>";
  }else{
    btns[i].classList.add("wrong");
    fb.className="fb bad";fb.innerHTML="Incorrect. No XP gained.<small>"+d.n+"</small>";
  }
  $("xp").textContent=score;
  $("pb").style.width=((idx+1)/QUESTIONS.length*100)+"%";
  $("next").classList.remove("hidden");
  $("next").focus();
}
function next(){
  idx++;
  if(idx<QUESTIONS.length)load();else finish();
}
function finish(){
  const r=RANKS.find(x=>right>=x.min);
  $("who").textContent="Hunter "+name;
  $("rank").textContent=r.r;
  $("title").textContent=r.t;
  $("msg").textContent=r.m;
  $("fxp").textContent=score+" XP";
  $("fc").textContent=right+" / "+QUESTIONS.length;
  show("end");
}
function retake(){
  $("name").value=name;$("err").textContent="";
  show("start");
}
$("go").addEventListener("click",start);
$("name").addEventListener("keydown",e=>{if(e.key==="Enter")start()});
$("next").addEventListener("click",next);
$("retake").addEventListener("click",retake);

/* drifting shadow motes */
(function(){
  const c=$("fog"),x=c.getContext("2d");let w,h,p=[];
  function size(){w=c.width=innerWidth;h=c.height=innerHeight}
  size();addEventListener("resize",size);
  for(let i=0;i<40;i++)p.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*2+.5,s:Math.random()*.4+.1});
  if(matchMedia("(prefers-reduced-motion: reduce)").matches){return}
  (function tick(){
    x.clearRect(0,0,w,h);
    p.forEach(o=>{o.y-=o.s;if(o.y<-5){o.y=h+5;o.x=Math.random()*w}
      x.fillStyle="rgba(139,92,246,.55)";x.beginPath();x.arc(o.x,o.y,o.r,0,6.3);x.fill()});
    requestAnimationFrame(tick);
  })();
})();