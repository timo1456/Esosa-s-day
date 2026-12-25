(() => {
  const photos=window.BirthdayContent.photos,lightbox=document.getElementById("lightbox"),image=document.getElementById("lightbox-image"),caption=document.getElementById("lightbox-caption");
  let photoIndex=0,returnFocus=null;
  function showPhoto(index){photoIndex=(index+photos.length)%photos.length;const photo=photos[photoIndex];image.src=photo.src;image.alt=photo.alt;caption.textContent=photo.caption}
  function openPhoto(index){returnFocus=document.activeElement;showPhoto(index);lightbox.hidden=false;document.getElementById("lightbox-close").focus()}
  function closePhoto(){lightbox.hidden=true;image.src="";if(returnFocus)returnFocus.focus()}
  document.querySelectorAll(".photo-card").forEach(card=>card.addEventListener("click",()=>openPhoto(Number(card.dataset.photo))));
  document.getElementById("lightbox-close").addEventListener("click",closePhoto);
  document.getElementById("lightbox-prev").addEventListener("click",()=>showPhoto(photoIndex-1));
  document.getElementById("lightbox-next").addEventListener("click",()=>showPhoto(photoIndex+1));
  lightbox.addEventListener("click",e=>{if(e.target===lightbox)closePhoto()});
  document.addEventListener("keydown",e=>{if(lightbox.hidden)return;if(e.key==="Escape")closePhoto();if(e.key==="ArrowRight")showPhoto(photoIndex+1);if(e.key==="ArrowLeft")showPhoto(photoIndex-1)});
  document.querySelectorAll("img").forEach(img=>img.addEventListener("error",()=>{img.style.background="#ead9d0";img.alt=img.alt+" (image unavailable)"}));
  const intro=document.querySelector(".slide-intro");intro.addEventListener("pointerdown",()=>{if(window.BirthdayMusic&&!window.BirthdayMusic.playing){/* User can opt into sound using the control. */}},{once:true});
  if("serviceWorker" in navigator&&location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
})();
