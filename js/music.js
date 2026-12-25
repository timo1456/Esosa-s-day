(() => {
  let context = null, master = null, playing = false, oscillators = [], gainNodes = [];
  const toggle = document.getElementById("sound-toggle");
  const label = toggle.querySelector(".sound-label");
  const icon = toggle.querySelector(".sound-icon");
  const chords = [
    [261.63,329.63,392,493.88],
    [220,261.63,329.63,392],
    [174.61,220,261.63,329.63],
    [196,246.94,293.66,392]
  ];
  let chordIndex = 0, chordTimer = null;
  function setLabel(on){playing=on;label.textContent=on?"Sound on":"Sound off";icon.textContent=on?"♫":"♪";toggle.setAttribute("aria-label",on?"Turn music off":"Turn music on");toggle.classList.toggle("is-playing",on)}
  function playChord(){
    if(!context || !master) return;
    const now=context.currentTime;
    gainNodes.forEach(g=>{try{g.gain.cancelScheduledValues(now);g.gain.setTargetAtTime(0,now,.3)}catch(e){}});
    oscillators.forEach(o=>{try{o.stop(now+1.4)}catch(e){}});
    oscillators=[];gainNodes=[];
    chords[chordIndex%chords.length].forEach((freq,i)=>{
      const osc=context.createOscillator(),gain=context.createGain();
      osc.type=i===0?"sine":"triangle";osc.frequency.value=freq;
      gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(i===0?.045:.018,now+1.2);
      osc.connect(gain);gain.connect(master);osc.start(now);osc.stop(now+7.7);
      oscillators.push(osc);gainNodes.push(gain);
    });
    chordIndex++;
  }
  async function start(){
    try{
      const AudioCtx=window.AudioContext||window.webkitAudioContext;
      if(!AudioCtx)return;
      context=context||new AudioCtx();await context.resume();
      if(!master){master=context.createGain();master.gain.value=.55;master.connect(context.destination)}
      playChord();chordTimer=setInterval(playChord,6500);setLabel(true);
    }catch(e){setLabel(false)}
  }
  function stop(){if(chordTimer)clearInterval(chordTimer);chordTimer=null;if(master&&context){master.gain.setTargetAtTime(0,context.currentTime,.08)}setLabel(false)}
  toggle.addEventListener("click",()=>playing?stop():start());
  window.addEventListener("pagehide",()=>{if(chordTimer)clearInterval(chordTimer)});
  window.BirthdayMusic={start,stop,get playing(){return playing}};
})();
