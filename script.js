// Basic UI interactions: nav toggle, modals, form confirm & toast
document.addEventListener('DOMContentLoaded', () => {
  // set year
  document.getElementById('year').textContent = new Date().getFullYear();

  // nav toggle for small screens
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');
  navToggle && navToggle.addEventListener('click', () => {
    mainNav.style.display = mainNav.style.display === 'flex' ? 'none' : 'flex';
    mainNav.style.flexDirection = 'column';
  });

  // Photo modal
  const photo = document.getElementById('profile-photo');
  const photoModal = document.getElementById('photo-modal');

  function openModal(modal){
    modal.setAttribute('aria-hidden','false');
  }
  function closeModal(modal){
    modal.setAttribute('aria-hidden','true');
  }

  photo && photo.addEventListener('click', () => openModal(photoModal));
  photo && photo.addEventListener('keydown', (e) => {
    if(e.key === 'Enter' || e.key === ' ') openModal(photoModal);
  });

  // close modal buttons
  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const modal = btn.closest('.modal');
      if(modal) closeModal(modal);
    });
  });

  // click outside to close
  document.querySelectorAll('.modal').forEach(m => {
    m.addEventListener('click', (e) => {
      if(e.target === m) closeModal(m);
    });
  });

  // Contact form: show confirm modal before actual submit
  const form = document.getElementById('contact-form');
  const confirmModal = document.getElementById('confirm-modal');
  const confirmYes = document.getElementById('confirm-yes');
  const toast = document.getElementById('toast');

  form && form.addEventListener('submit', (e) => {
    e.preventDefault();
    openModal(confirmModal);
  });

  // If user confirms submission
  confirmYes && confirmYes.addEventListener('click', () => {
    // Here you would normally send to backend via fetch()
    // For demo, just close the modal, reset form, show toast
    closeModal(confirmModal);
    form.reset();
    // Show toast
    toast.classList.add('show');
    toast.setAttribute('aria-hidden','false');
    setTimeout(()=>{
      toast.classList.remove('show');
      toast.setAttribute('aria-hidden','true');
    }, 3500);
  });

  // smooth scrolling for nav links
  document.querySelectorAll('.nav-link').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const id = a.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
      // collapse nav on mobile after click
      if(window.innerWidth < 720) mainNav.style.display = 'none';
    });
  });

});
