// SELLER DETAILS: fill these in
const PHONE="", MESSENGER="";
const $=i=>document.getElementById(i);
const total=()=>$("t").textContent=100*Math.max(1,Math.min(100,+$("q").value|0));
$("q").oninput=total;
document.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{$("q").value=Math.max(1,Math.min(100,+$("q").value+ +b.dataset.s));total()});
$("f").onsubmit=e=>{e.preventDefault();total();
const s=`Order: Rainjie’s Special Buko Pandan\nCups: ${$("q").value}\nTotal: ₱${$("t").textContent}\nName: ${$("n").value}\nContact: ${$("p").value}\n${$("m").value}: ${$("a").value}\nNotes: ${$("x").value||"none"}`;
$("msg").textContent=s;$("done").style.display="grid";$("copy").textContent="Copy order";
if(PHONE){$("sms").hidden=false;$("sms").href=`sms:${PHONE}?body=${encodeURIComponent(s)}`}
if(MESSENGER){$("fb").hidden=false;$("fb").href="https://m.me/"+MESSENGER}
burst(innerWidth/2,innerHeight/2,60)};
$("copy").onclick=async()=>{try{await navigator.clipboard.writeText($("msg").textContent);$("copy").textContent="Copied"}catch{getSelection().selectAllChildren($("msg"));$("copy").textContent="Selected: now press copy"}};
const c=$("c"),g=c.getContext("2d");let D=[],run=0;
const size=()=>{c.width=innerWidth;c.height=innerHeight};size();onresize=size;
function burst(x,y,n){if(innerWidth<701)n=Math.ceil(n/3);for(let i=0;i<n;i++)D.push({x,y,vx:(Math.random()-.5)*14,vy:-Math.random()*12-2,r:Math.random()*7+2,l:70});if(!run){run=1;draw()}}
function draw(){g.clearRect(0,0,c.width,c.height);D=D.filter(d=>d.l-->0);for(const d of D){d.x+=d.vx;d.y+=d.vy;d.vy+=.5;g.globalAlpha=Math.min(1,d.l/20);g.fillStyle="#fff";g.strokeStyle="#cfd3dc";g.beginPath();g.ellipse(d.x,d.y,d.r,d.r*(1+Math.min(1,Math.abs(d.vy)/14)),Math.atan2(-d.vx,d.vy),0,7);g.fill();g.stroke()}
if(D.length)requestAnimationFrame(draw);else run=0}
addEventListener("click",e=>{if(!e.target.closest("form,a"))burst(e.clientX,e.clientY,22)});
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const r=e.target.getBoundingClientRect();burst(r.x+r.width/2,r.y+r.height/2,45)}}),{threshold:.6}).observe(document.querySelector(".jar"));

// milk splash while scrolling
let last=0;
addEventListener("scroll",()=>{const now=Date.now();if(now-last<350)return;last=now;
burst(Math.random()*innerWidth,innerHeight*.8,30)},{passive:true});
// replay the big splash when a section comes into view
const seen=new IntersectionObserver(es=>es.forEach(e=>{const m=e.target.querySelector(".splash");
if(e.isIntersecting&&m.getAnimations)m.getAnimations().forEach(a=>{a.cancel();a.play()})}),{threshold:.5});
document.querySelectorAll(".stage").forEach(s=>seen.observe(s));
