import { renderIntro } from './pages/intro.js';
import { renderShell } from './pages/shell.js';
import { createSoundEngine } from './services/sound-engine.js';
import { toast } from './components/ui/toast.js';

const sound = createSoundEngine();
window.Black1 = { sound, toast };

renderIntro(document.querySelector('#intro'), () => {
  document.querySelector('#intro').classList.add('hidden');
  const app = document.querySelector('#app');
  app.classList.remove('hidden');
  renderShell(app);
  toast('Welcome to Black 1 ✦');
});
