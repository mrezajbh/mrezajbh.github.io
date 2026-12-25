// The page of the technology book: a filter for the names, and a mark in the list for the entry that is being read.
const nav=document.querySelector(".bk-n"),q=nav.querySelector(".bk-q"),input=q.querySelector("input"),items=[...document.querySelectorAll(".bk")],links=new Map([...nav.querySelectorAll("ol ol a")].map(a=>[a.hash.slice(1),a]));
q.hidden=false;
input.addEventListener("input",()=>{
  const w=input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  for(const a of items){const t=a._t=a._t||a.textContent.toLowerCase(),on=w.every(x=>t.includes(x));a.hidden=!on;links.get(a.id).parentElement.hidden=!on}
  for(const c of document.querySelectorAll(".bk-c")){const on=!!c.querySelector(".bk:not([hidden])");c.hidden=!on;const l=nav.querySelector(`a[href="#${c.id}"]`);if(l)l.parentElement.hidden=!on}
});
if("IntersectionObserver"in window){
  let on=null;
  const io=new IntersectionObserver(E=>{for(const e of E)if(e.isIntersecting){
    on?.removeAttribute("aria-current");on=links.get(e.target.id);on?.setAttribute("aria-current","true");
    // the list of names scrolls along on wide screens
    if(on&&innerWidth>1080&&nav.scrollHeight>nav.clientHeight+4){const y=on.offsetTop;if(y<nav.scrollTop+40||y>nav.scrollTop+nav.clientHeight-60)nav.scrollTop=y-nav.clientHeight/2}
  }},{rootMargin:"-96px 0px -68% 0px"});
  items.forEach(a=>io.observe(a));
}
// an address with a name opens at that entry, also when the entries above it have not been drawn yet
if(location.hash)requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());
