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
