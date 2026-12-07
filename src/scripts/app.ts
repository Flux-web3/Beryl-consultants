/**
 * Client-side behaviour: theme switching, sidebar (drawer on mobile,
 * collapsible rail on desktop), services sub-menu, scroll reveal, contact form.
 * Progressive enhancement: every page is fully readable without JS.
 */

const root = document.documentElement;
const THEME_KEY = 'beryl-theme';
const SIDEBAR_KEY = 'beryl-sidebar';
type ThemePref = 'light' | 'dark' | 'system';

const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

function store(key: string, value: string) {
  try { localStorage.setItem(key, value); } catch { /* private mode */ }
}

/* ------------------------------ Theme ---------------------------------- */
function applyTheme(pref: ThemePref) {
  const dark = pref === 'dark' || (pref === 'system' && darkQuery.matches);
  root.dataset.theme = dark ? 'dark' : 'light';
  root.dataset.themePref = pref;
  document.querySelectorAll<HTMLButtonElement>('[data-theme-value]').forEach((btn) => {
    btn.setAttribute('aria-checked', String(btn.dataset.themeValue === pref));
  });
  document.querySelectorAll<HTMLButtonElement>('[data-theme-quick]').forEach((btn) => {
    btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    btn.setAttribute('aria-pressed', String(dark));
  });
}

function setTheme(pref: ThemePref) {
  root.classList.add('theme-anim');
  applyTheme(pref);
  store(THEME_KEY, pref);
  window.setTimeout(() => root.classList.remove('theme-anim'), 350);
}

applyTheme((root.dataset.themePref as ThemePref) || 'system');

document.querySelectorAll<HTMLButtonElement>('[data-theme-value]').forEach((btn) => {
  btn.addEventListener('click', () => setTheme(btn.dataset.themeValue as ThemePref));
});

// Arrow-key support for the radiogroup.
document.querySelectorAll<HTMLElement>('[data-theme-control]').forEach((group) => {
  group.addEventListener('keydown', (e) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    const btns = [...group.querySelectorAll<HTMLButtonElement>('[data-theme-value]')];
    const i = btns.findIndex((b) => b.getAttribute('aria-checked') === 'true');
    const next = btns[(i + (e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 1) + btns.length) % btns.length];
    next.focus();
    setTheme(next.dataset.themeValue as ThemePref);
  });
});

document.querySelectorAll<HTMLButtonElement>('[data-theme-quick]').forEach((btn) => {
  btn.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
});

darkQuery.addEventListener('change', () => {
  if (root.dataset.themePref === 'system') applyTheme('system');
});

/* ------------------------------ Sidebar -------------------------------- */
const sidebar = document.getElementById('sidebar');
const scrim = document.querySelector<HTMLElement>('.scrim');
const openBtn = document.querySelector<HTMLButtonElement>('[data-drawer-open]');
const mobileQuery = window.matchMedia('(max-width: 1023.98px)');

function openDrawer() {
  if (!sidebar || !scrim) return;
  root.dataset.drawer = 'open';
  scrim.hidden = false;
  openBtn?.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
  sidebar.querySelector<HTMLElement>('a, button')?.focus();
}

function closeDrawer(returnFocus = true) {
  if (root.dataset.drawer !== 'open') return;
  delete root.dataset.drawer;
  if (scrim) scrim.hidden = true;
  openBtn?.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
  if (returnFocus) openBtn?.focus();
}

openBtn?.addEventListener('click', openDrawer);
document.querySelectorAll('[data-drawer-close]').forEach((el) => el.addEventListener('click', () => closeDrawer()));

document.addEventListener('keydown', (e) => {
  if (root.dataset.drawer !== 'open') return;
  if (e.key === 'Escape') closeDrawer();
  // Keep keyboard focus inside the open drawer.
  if (e.key === 'Tab' && sidebar) {
    const focusables = [...sidebar.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')].filter(
      (el) => el.offsetParent !== null,
    );
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

mobileQuery.addEventListener('change', (e) => { if (!e.matches) closeDrawer(false); });

// Desktop: collapse to an icon rail.
document.querySelector<HTMLButtonElement>('[data-sidebar-collapse]')?.addEventListener('click', (e) => {
  const collapsed = root.dataset.sidebar === 'collapsed';
  if (collapsed) delete root.dataset.sidebar;
  else root.dataset.sidebar = 'collapsed';
  const btn = e.currentTarget as HTMLButtonElement;
  btn.setAttribute('aria-label', collapsed ? 'Collapse sidebar' : 'Expand sidebar');
  btn.title = collapsed ? 'Collapse sidebar' : 'Expand sidebar';
  store(SIDEBAR_KEY, collapsed ? 'expanded' : 'collapsed');
});
if (root.dataset.sidebar === 'collapsed') {
  const btn = document.querySelector<HTMLButtonElement>('[data-sidebar-collapse]');
  btn?.setAttribute('aria-label', 'Expand sidebar');
  if (btn) btn.title = 'Expand sidebar';
}

// Services sub-menu.
document.querySelectorAll<HTMLButtonElement>('.nav-group__toggle').forEach((btn) => {
  btn.addEventListener('click', () => {
    const group = btn.closest<HTMLElement>('.nav-group');
    if (!group) return;
    const open = group.dataset.open !== 'true';
    // In the collapsed rail, expanding the sub-menu also expands the sidebar.
    if (open && root.dataset.sidebar === 'collapsed' && !mobileQuery.matches) {
      delete root.dataset.sidebar;
      store(SIDEBAR_KEY, 'expanded');
    }
    group.dataset.open = String(open);
    btn.setAttribute('aria-expanded', String(open));
  });
});

/* --------------------------- Scroll reveal ----------------------------- */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealEls = document.querySelectorAll<HTMLElement>('[data-reveal]');
if (!reduceMotion && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  revealEls.forEach((el) => {
    // Only hide elements that start below the fold, so nothing flickers.
    if (el.getBoundingClientRect().top > window.innerHeight) {
      el.classList.add('reveal');
      io.observe(el);
    }
  });
}

/* ---------------------------- Contact form ----------------------------- */
const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
if (form) {
  const status = form.querySelector<HTMLElement>('[data-form-status]');
  const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const endpoint = form.dataset.endpoint || '';
  const fallbackEmail = form.dataset.email || '';

  const setStatus = (msg: string, kind: 'ok' | 'error' | 'info') => {
    if (!status) return;
    status.textContent = msg;
    status.dataset.kind = kind;
    status.hidden = false;
  };

  const buildLines = (data: FormData) =>
    [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      data.get('organisation') ? `Organisation: ${data.get('organisation')}` : '',
      data.get('phone') ? `Phone: ${data.get('phone')}` : '',
      data.get('service') ? `Interested in: ${data.get('service')}` : '',
      '',
      String(data.get('message') ?? ''),
    ].filter((l, i) => l !== '' || i === 5);

  form.querySelector<HTMLButtonElement>('[data-send-whatsapp]')?.addEventListener('click', () => {
    form.classList.add('was-validated');
    if (!form.checkValidity()) {
      form.querySelector<HTMLElement>(':invalid')?.focus();
      setStatus('Please complete the highlighted fields.', 'error');
      return;
    }
    const data = new FormData(form);
    if (data.get('company_website')) return;
    const text = `Hello Beryl Consults,\n\n${buildLines(data).join('\n')}`;
    window.open(`https://wa.me/${form.dataset.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    setStatus('WhatsApp should now open with your message ready to send.', 'info');
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    form.classList.add('was-validated');
    if (!form.checkValidity()) {
      form.querySelector<HTMLElement>(':invalid')?.focus();
      setStatus('Please complete the highlighted fields.', 'error');
      return;
    }
    const data = new FormData(form);
    if (data.get('company_website')) return; // honeypot: silently drop bots

    if (!endpoint) {
      const lines = buildLines(data);
      const subject = `Website enquiry from ${data.get('name')}`;
      window.location.href = `mailto:${fallbackEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
      setStatus('Your email app should now open with your message ready to send.', 'info');
      return;
    }

    submit?.setAttribute('disabled', '');
    setStatus('Sending…', 'info');
    try {
      const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      form.classList.remove('was-validated');
      setStatus('Thank you — your message has been sent. We will be in touch shortly.', 'ok');
    } catch {
      setStatus(`Sorry, something went wrong. Please email us directly at ${fallbackEmail}.`, 'error');
    } finally {
      submit?.removeAttribute('disabled');
    }
  });
}
