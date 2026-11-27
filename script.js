const $ = (id) => document.getElementById(id);

// Ek page se dusre page par jaane ka function
function go(id) {
  document.querySelectorAll('video').forEach(v => v.pause());
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  $(id).classList.add('active');
  window.scrollTo(0, 0);
}

// 1. Envelope khulta hai -> letter upar aata hai -> phir Next dikhta hai
$('openBtn').onclick = () => {
  $('stage').classList.add('open');
  $('openBtn').classList.add('hidden');
  // flap .7s + delay .7s + letter 1.4s = ~2.2s baad Next dikhega
  setTimeout(() => $('letterNext').classList.remove('hidden'), 2300);
};
$('letterNext').onclick = () => go('photo1');

// 2. Videos: Play / Pause button
document.querySelectorAll('[data-play]').forEach(btn => {
  const v = $(btn.dataset.play);
  btn.onclick = () => (v.paused ? v.play() : v.pause());
  v.addEventListener('play',  () => btn.textContent = 'Pause');
  v.addEventListener('pause', () => btn.textContent = 'Play');
  v.addEventListener('ended', () => btn.textContent = 'Play');
});

// 3. Jin buttons par data-next likha hai, wo us page par le jaate hain
//    (photo1 -> photo2 -> photo3 -> photo4 -> video1 -> video2 -> question)
document.querySelectorAll('[data-next]').forEach(btn => {
  btn.onclick = () => go(btn.dataset.next);
});

// 4. "Abhi bhi nahi kiya" dabate hi "Ha kar diya" bada hota jaata hai
let size = 18, pad = 12;
$('noBtn').onclick = () => {
  size += 8; pad += 6;
  $('yesBtn').style.fontSize = size + 'px';
  $('yesBtn').style.padding = pad + 'px ' + (pad * 2.4) + 'px';
};

// 5. "Ha kar diya" -> last photo
$('yesBtn').onclick = () => go('final');