(() => {
  const slides=[...document.querySelectorAll(".slide")];
  const back=document.getElementById("back");
  const next=document.getElementById("next");
  const fill=document.getElementById("progress-fill");
  const label=document.getElementById("progress-label");
  let current=0,busy=false,touchX=0,touchY=0;

  function render(index,direction=1){
    if(index<0||index>=slides.length||index===current||busy)return;
    busy=true;
    const previous=slides[current];
    previous.classList.remove("is-active");
    previous.classList.toggle("is-leaving-left",direction>0);
    current=index;
    const active=slides[current];
    active.classList.remove("is-leaving-left");
    active.classList.add("is-active");
    label.textContent=String(current+1).padStart(2,"0")+" / "+String(slides.length).padStart(2,"0");
    fill.style.width=((current+1)/slides.length*100)+"%";
    back.disabled=current===0;
    next.disabled=current===slides.length-1;
    next.innerHTML=current===slides.length-1?'Finish <span>✦</span>':'Next <span>→</span>';
    setTimeout(()=>{previous.classList.remove("is-leaving-left");busy=false},650);
  }
  function goNext(){if(current<slides.length-1)render(current+1,1)}
  function goBack(){if(current>0)render(current-1,-1)}

  next.addEventListener("click",goNext);
  back.addEventListener("click",goBack);
  document.querySelectorAll("[data-next]").forEach(button=>button.addEventListener("click",goNext));
  document.getElementById("replay").addEventListener("click",()=>{
    current=0;
    slides.forEach((slide,index)=>slide.classList.toggle("is-active",index===0));
    fill.style.width=(1/slides.length*100)+"%";
    label.textContent="01 / "+String(slides.length).padStart(2,"0");
    back.disabled=true;
    next.disabled=false;
    next.innerHTML='Next <span>→</span>';
    document.querySelectorAll(".candle").forEach(candle=>candle.classList.remove("is-out"));
    document.getElementById("hidden-wish").classList.remove("show");
    document.getElementById("wish-message").textContent="Three little candles. One very big wish.";
  });

  document.addEventListener("keydown",event=>{
    if(!document.getElementById("lightbox").hidden)return;
    if(["ArrowRight","PageDown"," "].includes(event.key)){event.preventDefault();goNext()}
    if(["ArrowLeft","PageUp"].includes(event.key)){event.preventDefault();goBack()}
  });

  const stage=document.getElementById("experience");
  stage.addEventListener("touchstart",event=>{
    touchX=event.changedTouches[0].screenX;
    touchY=event.changedTouches[0].screenY;
  },{passive:true});
  stage.addEventListener("touchend",event=>{
    const dx=event.changedTouches[0].screenX-touchX;
    const dy=event.changedTouches[0].screenY-touchY;
    if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.2){dx<0?goNext():goBack()}
  },{passive:true});

  window.BirthdayNavigation={next:goNext,back:goBack,get current(){return current}};
  fill.style.width=(1/slides.length*100)+"%";
})();
