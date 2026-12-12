document.querySelectorAll(".pal button").forEach(function(b){b.addEventListener("click",function(){var k=b.dataset.p;if(k==="teal")document.documentElement.removeAttribute("data-pal");else document.documentElement.setAttribute("data-pal",k);document.querySelectorAll(".pal button").forEach(function(x){x.classList.toggle("on",x===b)})})});
var bar=document.getElementById("bar");
addEventListener("scroll",function(){var h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+"%"},{passive:true});
var roles=["Python Developer","Software Engineer in the making","AI/ML Enthusiast","Data Science Learner"],ri=0,ci=0,del=false,el=document.getElementById("role");
function type(){var w=roles[ri];ci+=del?-1:1;el.textContent=w.slice(0,ci);var t=del?40:80;
if(!del&&ci===w.length){del=true;t=1400}else if(del&&ci===0){del=false;ri=(ri+1)%roles.length;t=300}setTimeout(type,t)}
type();
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);
var n=e.target.querySelector(".n");if(n)count(n)}})},{threshold:.15});
document.querySelectorAll("section:not(.hero) h2,section:not(.hero) .eyebrow,.card,.skill,.tag").forEach(function(x,i){x.classList.add("rv");x.style.setProperty("--d",(i%5)*0.08+"s");io.observe(x)});
function count(n){var raw=n.textContent,v=parseFloat(raw),suf=raw.replace(/[\d.]/g,""),dec=raw.indexOf(".")>-1?1:0,t0=null;
function f(t){if(!t0)t0=t;var p=Math.min((t-t0)/1200,1);n.textContent=(v*p).toFixed(dec)+suf;if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
var links=document.querySelectorAll("nav a"),secs=[].slice.call(document.querySelectorAll("main section[id]"));
addEventListener("scroll",function(){var y=scrollY+120,cur="";secs.forEach(function(s){if(s.offsetTop<=y)cur=s.id});
links.forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+cur)})},{passive:true});
document.querySelectorAll(".card:not(.stat)").forEach(function(c){c.addEventListener("mousemove",function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform="perspective(800px) rotateY("+x*5+"deg) rotateX("+-y*5+"deg)"});c.addEventListener("mouseleave",function(){c.style.transform=""})});
document.getElementById("theme").addEventListener("click",function(){
var r=document.documentElement,d=r.getAttribute("data-theme");
if(!d){d=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}
r.setAttribute("data-theme",d==="dark"?"light":"dark");
});
