// ========== STARS (Page 1) ==========
(function () {
  const c = document.getElementById('stars');
  for (let i = 0; i < 120; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    const size = Math.random() * 3 + 1;
    s.style.cssText =
      `width:${size}px;height:${size}px;` +
      `left:${Math.random() * 100}%;top:${Math.random() * 100}%;` +
      `--dur:${1 + Math.random() * 3}s;animation-delay:${Math.random() * 3}s`;
    c.appendChild(s);
  }
})();

// ========== WEB AUDIO HELPERS ==========
function getAudioCtx() {
  return new (window.AudioContext || window.webkitAudioContext)();
}

// Click / button-press sound
function playClickSound() {
  const ctx = getAudioCtx();

  function beep(freq, start, dur, vol) {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g);
    g.connect(ctx.destination);
    o.type = 'sine';
    o.frequency.setValueAtTime(freq, start);
    o.frequency.exponentialRampToValueAtTime(freq * 0.25, start + dur);
    g.gain.setValueAtTime(vol, start);
    g.gain.exponentialRampToValueAtTime(0.001, start + dur);
    o.start(start);
    o.stop(start + dur + 0.02);
  }

  const t = ctx.currentTime;
  beep(880, t,        0.15, 0.4);
  beep(1100, t + 0.13, 0.12, 0.3);
}

// Birthday music — loops forever
function playBirthdayMusic() {
  const ctx = getAudioCtx();
  // Happy Birthday melody: [frequency Hz, duration beats]
  const notes = [
    [392,0.25],[392,0.25],[440,0.5],[392,0.5],[523,0.5],[494,1],
    [392,0.25],[392,0.25],[440,0.5],[392,0.5],[587,0.5],[523,1],
    [392,0.25],[392,0.25],[784,0.5],[659,0.5],[523,0.5],[494,0.5],[440,1],
    [698,0.25],[698,0.25],[659,0.5],[523,0.5],[587,0.5],[523,1.5]
  ];
  const BEAT = 0.44;
  let t = ctx.currentTime + 0.3;
  let totalDur = 0;

  notes.forEach(([freq, dur]) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g);
    g.connect(ctx.destination);
    o.type = 'triangle';
    o.frequency.value = freq;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.25, t + 0.04);
    g.gain.setValueAtTime(0.25, t + dur * BEAT * 0.7);
    g.gain.linearRampToValueAtTime(0, t + dur * BEAT);
    o.start(t);
    o.stop(t + dur * BEAT + 0.05);
    t += dur * BEAT;
    totalDur += dur * BEAT;
  });

  // Loop
  setTimeout(playBirthdayMusic, (totalDur + 0.6) * 1000);
}

// ========== PAGE 2 BUILDERS ==========
function spawnConfetti() {
  const colors = ['#ff69b4','#ff1493','#ffeb3b','#4fc3f7','#81c784','#ff8a65','#ce93d8','#fff'];
  const container = document.getElementById('confetti');
  for (let i = 0; i < 60; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    p.style.left              = Math.random() * 100 + 'vw';
    p.style.background        = colors[Math.floor(Math.random() * colors.length)];
    p.style.width             = (6  + Math.random() * 8)  + 'px';
    p.style.height            = (8  + Math.random() * 10) + 'px';
    p.style.animationDuration = (3  + Math.random() * 5)  + 's';
    p.style.animationDelay    = (Math.random() * 6)        + 's';
    p.style.transform         = `rotate(${Math.random() * 360}deg)`;
    p.style.borderRadius      = Math.random() > 0.5 ? '50%' : '2px';
    container.appendChild(p);
  }
}

function spawnFloatingGifts() {
  const gifSrcs = ['gift.gif', 'pepe-christmas.gif', 'happybirthday-happyquarantine.gif'];
  const sizes   = [60, 75, 85, 55, 70, 90, 65];
  const container = document.getElementById('giftContainer');

  gifSrcs.forEach((src, gi) => {
    for (let i = 0; i < 4; i++) {
      const div  = document.createElement('div');
      div.className = 'floating-gift';
      const size  = sizes[Math.floor(Math.random() * sizes.length)];
      div.style.left             = (3 + Math.random() * 90) + 'vw';
      div.style.animationDuration = (7 + Math.random() * 8) + 's';
      div.style.animationDelay   = (gi * 2 + i * 3 + Math.random() * 3) + 's';
      const img  = document.createElement('img');
      img.src    = src;
      img.style.width = size + 'px';
      div.appendChild(img);
      container.appendChild(div);
    }
  });
}

function spawnEmojiRain() {
  const emojis = ['🎁','🎉','🎂','🌟','💕','✨','🎈','🎊','💖','🥳'];
  const container = document.getElementById('emojiRain');
  for (let i = 0; i < 25; i++) {
    const e = document.createElement('div');
    e.className = 'emoji-rain';
    e.textContent              = emojis[Math.floor(Math.random() * emojis.length)];
    e.style.left               = Math.random() * 100 + 'vw';
    e.style.fontSize           = (20 + Math.random() * 22) + 'px';
    e.style.animationDuration  = (5  + Math.random() * 7)  + 's';
    e.style.animationDelay     = (Math.random() * 8)        + 's';
    container.appendChild(e);
  }
}

// ========== TRANSITION ==========
function goToPage2() {
  playClickSound();
  document.getElementById('page1').classList.add('hide');
  setTimeout(() => {
    document.getElementById('page1').style.display = 'none';
    const p2 = document.getElementById('page2');
    p2.classList.add('show');
    spawnConfetti();
    spawnFloatingGifts();
    spawnEmojiRain();
    playBirthdayMusic();
  }, 600);
}
