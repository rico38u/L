import { navItems } from '../data/navigation.js';
import { homePage } from './home.js';
import { discoverPage } from './discover.js';
import { socialPage } from './social.js';
import { videoPage } from './video.js';
import { shortsPage } from './shorts.js';
import { musicPage } from './music.js';
import { gamesPage } from './games.js';
import { marketPage } from './market.js';
import { messagesPage } from './messages.js';
import { profilePage } from './profile.js';
import { settingsPage } from './settings.js';
import { notificationsPage } from './notifications.js';

const pages={home:homePage,discover:discoverPage,social:socialPage,video:videoPage,shorts:shortsPage,music:musicPage,games:gamesPage,market:marketPage,messages:messagesPage,profile:profilePage,settings:settingsPage,notifications:notificationsPage};

export function renderShell(root){
root.innerHTML=`<aside class="sidebar glass">
<div class="brand"><div class="brand-mark">1</div><div>Black <b>1</b></div></div>
<nav>${navItems.map(n=>`<button class="nav-btn ${n.id==='home'?'active':''}" data-page="${n.id}"><span>${n.icon}</span><b>${n.label}</b>${n.badge?`<i>${n.badge}</i>`:''}</button>`).join('')}</nav>
<div class="profile-mini"><div class="avatar">B1</div><div><b>John Black</b><small>Black 1 Premium</small></div></div>
</aside>
<main class="main-area"><header class="topbar glass"><label class="global-search">⌕<input id="global-search" placeholder="Search Black 1"></label><div class="header-actions"><button class="icon-action">✎</button><button class="icon-action">♧</button><button class="icon-action">☼</button></div></header><section id="page-root" class="page-root"></section></main>
<div id="command-palette" class="command-palette hidden"></div>`;
const load=(id)=>{
 [...root.querySelectorAll('.nav-btn')].forEach(b=>b.classList.toggle('active',b.dataset.page===id));
 (pages[id]||homePage)(root.querySelector('#page-root'));
};
root.querySelectorAll('.nav-btn').forEach(b=>b.onclick=()=>{window.Black1.sound.click();load(b.dataset.page)});
root.querySelector('#global-search').oninput=e=>window.Black1.toast(e.target.value?`Searching for “${e.target.value}”`:'');
root.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>window.Black1.sound.click(),{capture:true}));
load('home');
}