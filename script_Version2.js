// Basic interactions: mobile menu, modal, signup form
document.addEventListener('DOMContentLoaded', () => {
  // year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // mobile menu toggle
  const menuBtn = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if(menuBtn){
    menuBtn.addEventListener('click', () => {
      const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      navLinks.classList.toggle('show');
    });
  }

  // modal logic
  const modal = document.getElementById('modal');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const openButtons = document.querySelectorAll('.js-open-modal');
  const closeButtons = document.querySelectorAll('.js-close-modal');
  const modalClose = document.querySelector('.modal-close');

  function openModal(gameName){
    modalTitle.textContent = gameName;
    modalDesc.textContent = `Loading ${gameName} preview... Enjoy a short demo or jump into a match.`;
    modal.setAttribute('aria-hidden','false');
  }
  function closeModal(){
    modal.setAttribute('aria-hidden','true');
  }

  openButtons.forEach(btn => {
    btn.addEventListener('click', () => openModal(btn.dataset.game || 'Game'));
  });

  closeButtons.forEach(b => b.addEventListener('click', closeModal));
  if(modalClose) modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if(e.target === modal) closeModal();
  });

  // demo: search button scrolls to games and filters simple match
  const searchBtn = document.getElementById('searchBtn');
  const searchInput = document.getElementById('search');
  const gameGrid = document.getElementById('gameGrid');

  if(searchBtn && searchInput && gameGrid){
    searchBtn.addEventListener('click', () => {
      const q = searchInput.value.trim().toLowerCase();
      // scroll to games
      document.getElementById('games').scrollIntoView({behavior:'smooth'});
      // simple highlight: fade non-matches
      const cards = gameGrid.querySelectorAll('.game-card');
      cards.forEach(c => {
        const title = c.querySelector('h4')?.textContent.toLowerCase() || '';
        const desc = c.querySelector('p')?.textContent.toLowerCase() || '';
        if(q === '' || title.includes(q) || desc.includes(q)){
          c.style.opacity = '1';
          c.style.transform = 'scale(1)';
        } else {
          c.style.opacity = '0.28';
          c.style.transform = 'scale(.98)';
        }
      });
    });
  }

  // signup form demo
  const signup = document.getElementById('signupForm');
  if(signup){
    signup.addEventListener('submit', e => {
      e.preventDefault();
      const email = signup.querySelector('input[type="email"]').value;
      alert(`Thanks! ${email} has been added to the beta waitlist.`);
      signup.reset();
    });
  }
});