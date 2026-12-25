(() => {
  const toast=document.getElementById("toast");let toastTimer;
  function showToast(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),3400)}
  const copy=window.BirthdayContent.surprises;
  document.getElementById("age-secret").addEventListener("click",()=>showToast(copy.age));
  document.getElementById("heart-secret").addEventListener("click",()=>showToast(copy.heart));
  document.getElementById("letter-secret").addEventListener("click",()=>showToast(copy.letter));
  const candles=[...document.querySelectorAll(".candle")],message=document.getElementById("wish-message"),wish=document.getElementById("hidden-wish");
  candles.forEach((candle,index)=>candle.addEventListener("click",()=>{
    if(candle.classList.contains("is-out"))return;
    candle.classList.add("is-out");
    const remaining=candles.filter(c=>!c.classList.contains("is-out")).length;
    message.textContent=remaining?remaining+" little candle"+(remaining===1?"":"s")+" left. Keep going!":"All out! Your wish is on its way. ✨";
    if(!remaining){wish.classList.add("show");showToast("Make sure you wished for something good. ♡");setTimeout(()=>window.BirthdayNavigation?.next(),2000);}
  }));
  window.BirthdaySurprises={showToast};
})();
