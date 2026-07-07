/* ============================================================
   SHARED UI BEHAVIOUR
   Mobile nav toggle, app-shell sidebar toggle, toast helper.
   Included on every page.
   ============================================================ */

(function () {
  // ---------- Marketing navbar (hamburger) ----------
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      })
    );
  }

  // ---------- App shell sidebar (dashboard / crm / proposal) ----------
  const menuBtn = document.querySelector('.menu-btn');
  const sidebar = document.querySelector('.sidebar');
  const sidebarClose = document.querySelector('.sidebar-close');
  const scrim = document.querySelector('.overlay-scrim');

  function openSidebar() {
    sidebar?.classList.add('open');
    scrim?.classList.add('show');
  }
  function closeSidebar() {
    sidebar?.classList.remove('open');
    scrim?.classList.remove('show');
  }
  menuBtn?.addEventListener('click', openSidebar);
  sidebarClose?.addEventListener('click', closeSidebar);
  scrim?.addEventListener('click', closeSidebar);

  // ---------- Active sidebar / nav link highlighting ----------
  const currentPath = window.location.pathname.split('/').pop() || 'landing.html';
  const currentHash = window.location.hash.replace('#', '');
  document.querySelectorAll('.sidebar-link, .nav-links a').forEach((link) => {
    const href = link.getAttribute('href');
    if (!href) return;
    const [pathPart, hashPart] = href.split('#');
    const isMatch = pathPart === currentPath && (!hashPart || hashPart === currentHash);
    if (isMatch) link.classList.add('active');
    if (pathPart === currentPath && !hashPart) link.classList.add('active');
  });

  // ---------- Toast helper ----------
  window.showToast = function (message, type = 'success') {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      toast.innerHTML = '<span class="toast-msg"></span>';
      document.body.appendChild(toast);
    }
    toast.style.borderLeftColor =
      type === 'error' ? 'var(--danger)' : type === 'info' ? 'var(--info)' : 'var(--success)';
    toast.querySelector('.toast-msg').textContent = message;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 3200);
  };

  // ---------- Footer year ----------
  document.querySelectorAll('.js-year').forEach((el) => (el.textContent = new Date().getFullYear()));
})();
