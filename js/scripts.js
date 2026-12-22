const menuButton=document.querySelector('.menu-button');
const navLinks=document.querySelector('.nav-links');

const setMenuOpen=(open)=>{
  menuButton?.setAttribute('aria-expanded',String(open));
  navLinks?.classList.toggle('is-open',open);
};

menuButton?.addEventListener('click',()=>{
  setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
});

navLinks?.querySelectorAll('a').forEach(link=>{
  link.addEventListener('click',()=>setMenuOpen(false));
});

document.addEventListener('keydown',(event)=>{
  if(event.key==='Escape')setMenuOpen(false);
});

const year=document.querySelector('#year');
if(year)year.textContent=new Date().getFullYear();