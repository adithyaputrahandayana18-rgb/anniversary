const screens=[...document.querySelectorAll('.screen')];
function show(id){screens.forEach(s=>s.classList.toggle('active',s.id===id));window.scrollTo({top:0,behavior:'smooth'});}
const openEnvelope=document.getElementById('openEnvelope');
const letterTransition=document.getElementById('letterTransition');
openEnvelope.addEventListener('click',()=>{
  openEnvelope.disabled=true;
  openEnvelope.classList.add('opening');
  letterTransition.classList.add('active');
  setTimeout(()=>{
    letterTransition.classList.add('photo-up');
  },1350);
  setTimeout(()=>{
    show('welcome');
    letterTransition.classList.add('photo-leave');
  },3300);
  setTimeout(()=>{
    letterTransition.classList.remove('active');
    letterTransition.classList.remove('photo-up','photo-leave');
    openEnvelope.classList.remove('opening');
  },3950);
});
document.querySelectorAll('[data-go]').forEach(btn=>btn.addEventListener('click',()=>show(btn.dataset.go)));

function launchLoveFireworks(frame){
  frame.classList.remove('photo-shaking');
  void frame.offsetWidth;
  frame.classList.add('photo-shaking');

  const previousBurst=frame.querySelector('.love-fireworks');
  if(previousBurst) previousBurst.remove();

  const burst=document.createElement('span');
  burst.className='love-fireworks';
  burst.setAttribute('aria-hidden','true');

  const hearts=['❤','💕','💗','💖','❤','💕','💘'];
  const heartCount=18;
  for(let i=0;i<heartCount;i++){
    const angle=(Math.PI*2*i)/heartCount + (Math.random()*0.35 - 0.175);
    const distance=28 + Math.random()*42;
    const heart=document.createElement('span');
    heart.className='love-spark';
    heart.textContent=hearts[i % hearts.length];
    heart.style.setProperty('--x',`${Math.cos(angle)*distance}px`);
    heart.style.setProperty('--y',`${Math.sin(angle)*distance - (8 + Math.random()*18)}px`);
    heart.style.fontSize=`${14 + Math.random()*14}px`;
    heart.style.animationDelay=`${Math.random()*0.12}s`;
    burst.appendChild(heart);
  }

  // extra pop near the center for a fuller feel
  for(let i=0;i<7;i++){
    const angle=Math.random()*Math.PI*2;
    const distance=8 + Math.random()*24;
    const heart=document.createElement('span');
    heart.className='love-spark love-spark--mini';
    heart.textContent=hearts[Math.floor(Math.random()*hearts.length)];
    heart.style.setProperty('--x',`${Math.cos(angle)*distance}px`);
    heart.style.setProperty('--y',`${Math.sin(angle)*distance - (4 + Math.random()*10)}px`);
    heart.style.fontSize=`${10 + Math.random()*8}px`;
    heart.style.animationDelay=`${0.04 + Math.random()*0.1}s`;
    burst.appendChild(heart);
  }

  frame.appendChild(burst);
  window.setTimeout(()=>burst.remove(),1250);
}

document.querySelectorAll('.welcome-frame,.memory-frame').forEach(frame=>{
  const image=frame.querySelector('img');
  frame.setAttribute('role','button');
  frame.setAttribute('tabindex','0');
  frame.setAttribute('aria-label',`${image.alt}, tekan untuk kejutan hati`);
  frame.addEventListener('click',()=>launchLoveFireworks(frame));
  frame.addEventListener('keydown',event=>{
    if(event.key==='Enter'||event.key===' '){
      event.preventDefault();
      launchLoveFireworks(frame);
    }
  });
  frame.addEventListener('animationend',event=>{
    if(event.target===frame&&event.animationName==='photo-shake'){
      frame.classList.remove('photo-shaking');
    }
  });
});

const song=document.getElementById('songAudio');
const record=document.getElementById('recordPlay');
const playToggle=document.getElementById('playToggle');
const progress=document.getElementById('songProgress');
const songTime=document.getElementById('songTime');

function formatTime(seconds){
  if(!Number.isFinite(seconds)) return '0:00';
  const minutes=Math.floor(seconds/60);
  const remainder=Math.floor(seconds%60).toString().padStart(2,'0');
  return `${minutes}:${remainder}`;
}

function setPlaying(playing){
  record.classList.toggle('is-playing',playing);
  playToggle.querySelector('span').textContent=playing?'❚❚':'▶';
  playToggle.setAttribute('aria-label',playing?'Jeda lagu':'Putar lagu');
  record.setAttribute('aria-label',playing?'Jeda lagu Kita Lewati Berdua':'Putar lagu Kita Lewati Berdua');
}

function toggleSong(){
  if(song.paused) song.play().catch(()=>setPlaying(false));
  else song.pause();
}

record.addEventListener('click',toggleSong);
playToggle.addEventListener('click',toggleSong);
song.addEventListener('play',()=>setPlaying(true));
song.addEventListener('pause',()=>setPlaying(false));
song.addEventListener('ended',()=>setPlaying(false));
song.addEventListener('loadedmetadata',()=>{
  songTime.textContent=`0:00 / ${formatTime(song.duration)}`;
});
song.addEventListener('timeupdate',()=>{
  progress.value=song.duration ? (song.currentTime/song.duration)*100 : 0;
  songTime.textContent=`${formatTime(song.currentTime)} / ${formatTime(song.duration)}`;
});
progress.addEventListener('input',()=>{
  if(song.duration) song.currentTime=(progress.value/100)*song.duration;
});
