(() => {
  const slides=[...document.querySelectorAll(".slide")],back=document.getElementById("back"),next=document.getElementById("next"),fill=document.getElementById("progress-fill"),label=document.getElementById("progress-label");
  let current=0,busy=false,touchX=0,touchY=0;
  function render(index,direction=1){
    if(index<0||index>=slides.length||index===current||busy)return;
    busy=true;const previous=slides[current];previous.classList.remove("is-active");previous.classList.toggle("is-leaving-left",direction>0);
    current=index;const active=slides[current];active.classList.remove("is-leaving-left");active.classList.add("is-active");
    label.textContent=String(current+1).padStart(2,"0")+" / "+String(slides.length).padStart(2,"0");
    fill.style.width=((current+1)/slides.length*100)+"%";
    back.disabled=current===0;next.disabled=current===slides.length-1;
    next.innerHTML=current===slides.length-1?'Finish <span>✦</span>':'Next <span>→</span>';
    if(current===1&&window.BirthdayMusic&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){/* Music remains opt-in. */}
    setTimeout(()=>{previous.classList.remove("is-leaving-left");busy=false},650);
  }
  function goNext(){if(current<slides.length-1)render(current+1,1)}
  function goBack(){if(current>0)render(current-1,-1)}
  next.addEventListener("click",goNext);back.addEventListener("click",goBack);
  document.querySelectorAll("[data-next]").forEach(button=>button.addEventListener("click",goNext));
  document.getElementById("replay").addEventListener("click",()=>{if(window.BirthdayMusic&&window.BirthdayMusic.playing)window.BirthdayMusic.stop();current=0;slides.forEach((s,i)=>s.classList.toggle("is-active",i===0));fill.style.width=(1/slides.length*100)+"%";label.textContent="01 / "+String(slides.length).padStart(2,"0");back.disabled=true;next.disabled=false;next.innerHTML='Next <span>→</span>';document.querySelectorAll(".candle").forEach(c=>c.classList.remove("is-out"));document.getElementById("hidden-wish").classList.remove("show");document.getElementById("wish-message").textContent="Three little candles. One very big wish."});
  document.addEventListener("keydown",e=>{if(document.getElementById("lightbox").hidden===false)return;if(["ArrowRight","PageDown"," "].includes(e.key)){e.preventDefault();goNext()}if(["ArrowLeft","PageUp"].includes(e.key)){e.preventDefault();goBack()}});
  const stage=document.getElementById("experience");
  stage.addEventListener("touchstart",e=>{touchX=e.changedTouches[0].screenX;touchY=e.changedTouches[0].screenY},{passive:true});
  stage.addEventListener("touchend",e=>{const dx=e.changedTouches[0].screenX-touchX,dy=e.changedTouches[0].screenY-touchY;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.25){dx<0?goNext():goBack()}},{passive:true});
  window.BirthdayNavigation={next:goNext,back:goBack,get current(){return current}};
})();
