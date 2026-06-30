const progress=document.getElementById("progress");
function updateProgress(){const s=window.scrollY,d=document.body.scrollHeight-window.innerHeight;progress.style.width=(d>0?s/d*100:0)+"%"}
window.addEventListener("scroll",updateProgress);updateProgress();
const scenes=document.querySelectorAll(".scene,.day-intro,.coming-soon,footer");
const observer=new IntersectionObserver(e=>{e.forEach(x=>{if(x.isIntersecting)x.target.classList.add("visible")})},{threshold:.18});
scenes.forEach(s=>{s.classList.add("fade-section");observer.observe(s)});
const menuLinks=document.querySelectorAll(".menu a"),daySections=document.querySelectorAll("#tag1,#tag2,#tag3");
const dayObserver=new IntersectionObserver(e=>{e.forEach(x=>{if(x.isIntersecting){menuLinks.forEach(l=>l.classList.remove("active"));const a=document.querySelector(`.menu a[href="#${x.target.id}"]`);if(a)a.classList.add("active")}})},{threshold:.4});
daySections.forEach(s=>dayObserver.observe(s));
const navbar=document.querySelector(".navbar");
window.addEventListener("scroll",()=>{navbar.classList.toggle("scrolled",window.scrollY>80)});