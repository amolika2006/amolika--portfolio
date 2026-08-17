const body=document.body, theme=document.getElementById("theme"), menu=document.getElementById("menu"), nav=document.getElementById("nav");
const progress=document.querySelector(".progress");

theme.addEventListener("click",()=>{body.classList.toggle("dark-mode");theme.textContent=body.classList.contains("dark-mode")?"☀":"☾";});
menu.addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));

const words=["Software Engineer","Web Developer","Problem Solver","CSE Student"];
let wi=0,ci=0,deleting=false;
function type(){
  const el=document.getElementById("typing"), word=words[wi];
  el.textContent=word.slice(0,ci);
  if(!deleting && ci<word.length){ci++;setTimeout(type,85)}
  else if(!deleting){deleting=true;setTimeout(type,1200)}
  else if(ci>0){ci--;setTimeout(type,45)}
  else{deleting=false;wi=(wi+1)%words.length;setTimeout(type,250)}
}
type();

const observer=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")});
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

window.addEventListener("scroll",()=>{
  const h=document.documentElement.scrollHeight-window.innerHeight;
  progress.style.width=(window.scrollY/h*100)+"%";
});

const cursor=document.querySelector(".cursor"),dot=document.querySelector(".cursor-dot");
window.addEventListener("mousemove",e=>{
  cursor.style.left=e.clientX+"px";cursor.style.top=e.clientY+"px";
  dot.style.left=e.clientX+"px";dot.style.top=e.clientY+"px";
});
document.querySelectorAll("a,button").forEach(el=>{
  el.addEventListener("mouseenter",()=>cursor.style.transform="translate(-50%,-50%) scale(1.5)");
  el.addEventListener("mouseleave",()=>cursor.style.transform="translate(-50%,-50%) scale(1)");
});
document.getElementById("year").textContent=new Date().getFullYear();
