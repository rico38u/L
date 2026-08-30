export function renderIntro(root, enter) {
root.innerHTML = `
<section class="intro-screen">
  <div class="aurora"></div><div class="star-field"></div>
  <div class="intro-left">
    <div class="hero-one">1</div>
    <h1>Black <span>1</span></h1>
    <p>One Platform. Unlimited World.</p>
  </div>
  <div class="glass enter-panel">
    <div class="eyebrow">WELCOME TO THE FUTURE</div>
    <h2>Enter <span>Black 1</span></h2>
    <p>Your social world, media, music, games and marketplace in one ecosystem.</p>
    <button id="enter-world" class="primary giant">Enter the World <b>→</b></button>
    <div class="sound-line"><span>Ambient interface sounds</span><button id="sound-state" class="ghost">🔊 ON</button></div>
  </div>
</section>`;
root.querySelector('#enter-world').onclick = () => { window.Black1.sound.click(620); enter(); };
root.querySelector('#sound-state').onclick = e => {
 const on = window.Black1.sound.toggle();
 e.target.textContent = on ? '🔊 ON' : '🔇 OFF';
};
}