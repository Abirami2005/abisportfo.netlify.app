const a=document.getElementById("a");
const m=document.getElementById("mu");
const s=document.getElementById("sk");
const c=document.getElementById("co");
const q=document.getElementById("div1");
const v=document.getElementById("div2");
const j=document.getElementById("div3");
const i=document.getElementById("div4");
const b=document.getElementById("git");
const d=document.getElementById("git2");
a.addEventListener("click",event=>{
    q.scrollIntoView();
});
a.addEventListener("mouseover",event=>{
    event.target.style.color="red";
});
a.addEventListener("mouseout",event=>{
    event.target.style.color="black";
});
m.addEventListener("click",event=>{
    v.scrollIntoView();
});
m.addEventListener("mouseover",event=>{
    event.target.style.color="red";
});
m.addEventListener("mouseout",event=>{
    event.target.style.color="black";
});
s.addEventListener("click",event=>{
    event.target.style.color="red";
    j.scrollIntoView();
});
s.addEventListener("mouseover",event=>{
    event.target.style.color="red";
});
s.addEventListener("mouseout",event=>{
    event.target.style.color="black";
});
c.addEventListener("click",event=>{
    event.target.style.color="red";
    i.scrollIntoView();
});
c.addEventListener("mouseover",event=>{
    event.target.style.color="red";
});
c.addEventListener("mouseout",event=>{
    event.target.style.color="black";
});
// b.addEventListener("click",event=>{
//     window.location="https://github.com/Abirami2005/stone-paper-scissors";
// });