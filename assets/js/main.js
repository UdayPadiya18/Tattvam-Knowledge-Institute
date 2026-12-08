/**
 * Tattvam Knowledge Institute (TKI), Vadodara — Main Interactive Controller (ES6+)
 */

(() => {
  'use strict';

  const DATA = window.TKI_DATA || {};
  const CONFIG = DATA.config || {};

  const qs = (sel, root = document) => root.querySelector(sel);
  const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const escapeHtml = (str) =>
    String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const refreshIcons = () => {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  };

  function initHeaderAndNav() {
    const header = qs('#site-header');
    if (header) {
      const onScroll = () => {
        header.classList.toggle('is-scrolled', window.scrollY > 16);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }


    const currentFile = window.location.pathname.split('/').pop() || 'index.html';
    qsa('[data-nav-page]').forEach((link) => {
      const target = link.getAttribute('data-nav-page');
      if (target === currentFile) {
        link.classList.add('nav-link-active');
        link.setAttribute('aria-current', 'page');
      }
    });


    const dropdowns = qsa('.nav-dropdown');
    dropdowns.forEach((dd) => {
      const btn = qs('[data-dropdown-toggle]', dd);
      if (!btn) return;

      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const isOpen = dd.classList.contains('is-open');
        dropdowns.forEach((other) => {
          other.classList.remove('is-open');
          const otherBtn = qs('[data-dropdown-toggle]', other);
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        });
        dd.classList.toggle('is-open', !isOpen);
        btn.setAttribute('aria-expanded', String(!isOpen));
      });
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.nav-dropdown')) {
        dropdowns.forEach((dd) => {
          dd.classList.remove('is-open');
          const btn = qs('[data-dropdown-toggle]', dd);
          if (btn) btn.setAttribute('aria-expanded', 'false');
        });
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        dropdowns.forEach((dd) => {
          dd.classList.remove('is-open');
          const btn = qs('[data-dropdown-toggle]', dd);
          if (btn) btn.setAttribute('aria-expanded', 'false');
        });
      }
    });
  }


  function initMobileDrawer() {
    const openBtn = qs('#mobile-menu-btn');
    if (!openBtn) return;

    const drawerHtml = `
      <div id="mobile-drawer" class="fixed inset-0 z-[80] hidden" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
        <div id="mobile-drawer-backdrop" class="tki-modal-backdrop absolute inset-0 opacity-0 transition-opacity duration-200"></div>
        <aside id="mobile-drawer-panel" class="relative ml-auto flex h-full w-full max-w-sm flex-col bg-white shadow-2xl translate-x-full transition-transform duration-300">
          <div class="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <a href="index.html" class="flex items-center gap-2.5">
              <img src="assets/images/logo.png" alt="Tattvam Knowledge Institute Logo" class="h-11 w-auto object-contain" />
            </a>
            <button id="mobile-drawer-close" type="button" class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100" aria-label="Close navigation menu">
              <i data-lucide="x" class="h-5 w-5"></i>
            </button>
          </div>
          <nav class="flex-1 overflow-y-auto px-5 py-5 space-y-1.5" aria-label="Mobile menu">
            <a href="index.html" class="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-600">Home</a>

            <div class="rounded-xl border border-slate-100 bg-slate-50/70 p-2">
              <a href="about.html" class="block rounded-lg px-3 py-2 text-sm font-semibold text-slate-900 hover:text-blue-600">About Tattvam</a>
              <div class="mt-1 space-y-0.5 pl-3 text-sm text-slate-600">
                <a href="about.html#mission-vision" class="block rounded-lg px-3 py-1.5 hover:bg-white hover:text-blue-600">Mission &amp; Vision</a>
                <a href="faculty.html#founders" class="block rounded-lg px-3 py-1.5 hover:bg-white hover:text-blue-600">Founders</a>
                <a href="faculty.html#associates" class="block rounded-lg px-3 py-1.5 hover:bg-white hover:text-blue-600">Associates</a>
                <a href="faculty.html#faculties" class="block rounded-lg px-3 py-1.5 hover:bg-white hover:text-blue-600">Faculties</a>
                <a href="about.html#administration" class="block rounded-lg px-3 py-1.5 hover:bg-white hover:text-blue-600">Administration</a>
              </div>
            </div>

            <a href="programs.html" class="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-600">Academic Programs</a>
            <a href="faculty.html" class="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-600">Faculty</a>

            <div class="rounded-xl border border-slate-100 bg-slate-50/70 p-2">
              <a href="results.html" class="block rounded-lg px-3 py-2 text-sm font-semibold text-slate-900 hover:text-blue-600">Results</a>
              <div class="mt-1 space-y-0.5 pl-3 text-sm text-slate-600">
                <a href="results.html#testimonials" class="block rounded-lg px-3 py-1.5 hover:bg-white hover:text-blue-600">Testimonials</a>
                <a href="results.html#past-performance" class="block rounded-lg px-3 py-1.5 hover:bg-white hover:text-blue-600">Past Performance</a>
                <a href="results.html#parakh-results" class="block rounded-lg px-3 py-1.5 hover:bg-white hover:text-blue-600">Parakh Results</a>
              </div>
            </div>

            <a href="gallery.html" class="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-600">Gallery</a>
            <a href="exams.html" class="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-600">Exams</a>
            <a href="contact.html" class="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-600">Contact</a>
          </nav>
          <div class="border-t border-slate-200 p-5 space-y-3 bg-slate-50">
            <button type="button" data-open-enquiry class="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-md hover:bg-amber-400 transition">
              <i data-lucide="graduation-cap" class="h-4 w-4"></i>
              Admission Enquiry
            </button>
            <div class="flex items-center justify-between text-xs text-slate-600">
              <a href="tel:+918156004843" class="inline-flex items-center gap-1.5 font-semibold text-slate-800 hover:text-blue-600">
                <i data-lucide="phone" class="h-3.5 w-3.5 text-blue-600"></i> +91 81560 04843
              </a>
              <a href="mailto:tattvamki@gmail.com" class="font-medium hover:text-blue-600">tattvamki@gmail.com</a>
            </div>
          </div>
        </aside>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', drawerHtml);
    refreshIcons();

    const drawer = qs('#mobile-drawer');
    const backdrop = qs('#mobile-drawer-backdrop');
    const panel = qs('#mobile-drawer-panel');
    const closeBtn = qs('#mobile-drawer-close');

    const openDrawer = () => {
      drawer.classList.remove('hidden');
      requestAnimationFrame(() => {
        backdrop.classList.remove('opacity-0');
        panel.classList.remove('translate-x-full');
      });
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    };

    const closeDrawer = () => {
      backdrop.classList.add('opacity-0');
      panel.classList.add('translate-x-full');
      openBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      setTimeout(() => drawer.classList.add('hidden'), 260);
    };

    openBtn.addEventListener('click', openDrawer);
    closeBtn.addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);
    qsa('a, [data-open-enquiry]', drawer).forEach((el) => {
      el.addEventListener('click', closeDrawer);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.classList.contains('hidden')) {
        closeDrawer();
      }
    });
  }

  function initPersistentUtilities() {
    // Back to top button
    const backBtn = document.createElement('button');
    backBtn.id = 'back-to-top';
    backBtn.type = 'button';
    backBtn.setAttribute('aria-label', 'Back to top');
    backBtn.className =
      'fixed bottom-20 md:bottom-6 right-5 z-40 hidden h-12 w-12 items-center justify-center rounded-2xl bg-[#0B1535] text-white shadow-xl border border-white/15 hover:bg-blue-600 transition-all duration-200';
    backBtn.innerHTML = '<i data-lucide="arrow-up" class="h-5 w-5"></i>';
    document.body.appendChild(backBtn);

    backBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    const toggleBackBtn = () => {
      if (window.scrollY > 360) {
        backBtn.classList.remove('hidden');
        backBtn.classList.add('inline-flex');
      } else {
        backBtn.classList.add('hidden');
        backBtn.classList.remove('inline-flex');
      }
    };
    window.addEventListener('scroll', toggleBackBtn, { passive: true });
    toggleBackBtn();


    const waText = encodeURIComponent(
      'Hello Tattvam Knowledge Institute, I would like to enquire about admissions.'
    );
    const stickyBar = `
      <div class="fixed bottom-0 inset-x-0 z-50 md:hidden bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-8px_24px_rgba(11,21,53,0.1)] px-3 py-2">
        <div class="grid grid-cols-3 gap-2">
          <a href="tel:+918156004843" class="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-100 px-3 py-2.5 text-xs font-bold text-[#0B1535] active:scale-95 transition">
            <i data-lucide="phone" class="h-4 w-4 text-blue-600"></i>
            <span>Call</span>
          </a>
          <a href="https://wa.me/${CONFIG.whatsappNumber}?text=${waText}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2.5 text-xs font-bold text-white active:scale-95 transition">
            <i data-lucide="message-circle" class="h-4 w-4"></i>
            <span>WhatsApp</span>
          </a>
          <button type="button" data-open-enquiry class="inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-500 px-3 py-2.5 text-xs font-bold text-slate-950 active:scale-95 transition">
            <i data-lucide="sparkles" class="h-4 w-4"></i>
            <span>Enquire</span>
          </button>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', stickyBar);
    refreshIcons();
  }

  function initScrollAndCounters() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealEls = qsa('.reveal-on-scroll');

    if (prefersReduced || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      revealEls.forEach((el) => observer.observe(el));
    }

    // Animated Counters
    const counters = qsa('[data-counter]');
    if (!counters.length) return;

    const animateCounter = (el) => {
      const target = parseInt(el.getAttribute('data-counter'), 10);
      const suffix = el.getAttribute('data-suffix') || '';
      const prefix = el.getAttribute('data-prefix') || '';
      if (Number.isNaN(target)) return;

      if (prefersReduced) {
        el.textContent = `${prefix}${target.toLocaleString('en-IN')}${suffix}`;
        return;
      }

      const duration = 1200;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(target * eased);
        el.textContent = `${prefix}${current.toLocaleString('en-IN')}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = `${prefix}${target.toLocaleString('en-IN')}${suffix}`;
        }
      };
      requestAnimationFrame(step);
    };

    if ('IntersectionObserver' in window) {
      const counterObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              counterObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.35 }
      );
      counters.forEach((c) => counterObserver.observe(c));
    } else {
      counters.forEach(animateCounter);
    }
  }

  function initTimeline() {
    const container = qs('#tki-timeline');
    if (!container || !DATA.timeline) return;

    const tabsWrap = qs('[data-timeline-tabs]', container);
    const detailWrap = qs('[data-timeline-detail]', container);
    if (!tabsWrap || !detailWrap) return;

    let activeIdx = 0;

    const render = () => {
      tabsWrap.innerHTML = DATA.timeline
        .map(
          (item, i) => `
          <button type="button" data-timeline-idx="${i}"
            class="text-left rounded-2xl px-4 py-3.5 transition border ${
              i === activeIdx
                ? 'bg-[#0B1535] text-white border-[#0B1535] shadow-lg'
                : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300 hover:bg-blue-50/40'
            }">
            <span class="block text-xs font-bold uppercase tracking-wider ${
              i === activeIdx ? 'text-amber-400' : 'text-blue-600'
            }">${escapeHtml(item.year)}</span>
            <span class="mt-1 block font-display text-sm font-bold">${escapeHtml(item.title)}</span>
          </button>
        `
        )
        .join('');

      const active = DATA.timeline[activeIdx];
      detailWrap.innerHTML = `
        <div class="rounded-3xl bg-white border border-slate-200 p-6 md:p-8 shadow-sm">
          <span class="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
            <i data-lucide="calendar" class="h-3.5 w-3.5"></i>
            Milestone: ${escapeHtml(active.year)}
          </span>
          <h3 class="mt-4 font-display text-2xl font-bold text-[#0B1535]">${escapeHtml(active.title)}</h3>
          <p class="mt-3 text-slate-600 leading-relaxed">${escapeHtml(active.description)}</p>
        </div>
      `;
      refreshIcons();

      qsa('[data-timeline-idx]', tabsWrap).forEach((btn) => {
        btn.addEventListener('click', () => {
          activeIdx = Number(btn.getAttribute('data-timeline-idx'));
          render();
        });
      });
    };

    render();
  }

  function initPrograms() {
    const grid = qs('#programs-grid');
    if (!grid || !DATA.programs) return;

    const filterBtns = qsa('[data-program-filter]');
    let activeFilter = 'all';

    const render = () => {
      const items =
        activeFilter === 'all'
          ? DATA.programs
          : DATA.programs.filter((p) => p.category === activeFilter);

      grid.innerHTML = items
        .map(
          (prog) => `
          <article class="tki-card p-7 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-3">
                <span class="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <i data-lucide="${escapeHtml(prog.icon)}" class="h-6 w-6"></i>
                </span>
                <span class="rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-semibold text-amber-800">
                  ${escapeHtml(prog.board)}
                </span>
              </div>
              <p class="mt-5 text-xs font-bold uppercase tracking-wider text-blue-600">${escapeHtml(prog.target)}</p>
              <h3 class="mt-1.5 font-display text-xl font-bold text-[#0B1535]">${escapeHtml(prog.title)}</h3>
              <p class="mt-3 text-sm text-slate-600 leading-relaxed">${escapeHtml(prog.description)}</p>
              <div class="mt-4 flex flex-wrap gap-1.5">
                ${prog.subjects
                  .map(
                    (sub) =>
                      `<span class="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">${escapeHtml(sub)}</span>`
                  )
                  .join('')}
              </div>
              <ul class="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
                ${prog.highlights
                  .map(
                    (h) => `
                    <li class="flex items-start gap-2">
                      <i data-lucide="check-circle-2" class="h-4 w-4 mt-0.5 shrink-0 text-blue-600"></i>
                      <span>${escapeHtml(h)}</span>
                    </li>
                  `
                  )
                  .join('')}
              </ul>
            </div>
            <div class="mt-6 pt-2 flex items-center gap-3">
              <button type="button" data-open-enquiry data-program-prefill="${escapeHtml(prog.title)}"
                class="inline-flex items-center gap-2 rounded-xl bg-[#0B1535] px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-600 transition">
                Learn More &amp; Enquire
                <i data-lucide="arrow-right" class="h-4 w-4"></i>
              </button>
            </div>
          </article>
        `
        )
        .join('');

      refreshIcons();
    };

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.getAttribute('data-program-filter');
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('bg-[#0B1535]', active);
          b.classList.toggle('text-white', active);
          b.classList.toggle('bg-white', !active);
          b.classList.toggle('text-slate-700', !active);
        });
        render();
      });
    });

    render();
  }

  function initFaculty() {
    const grid = qs('#faculty-grid');
    if (!grid || !DATA.faculty) return;

    const filterBtns = qsa('[data-faculty-filter]');
    let activeSubject = 'all';

    // Ensure Profile Modal exists
    if (!qs('#faculty-profile-modal')) {
      document.body.insertAdjacentHTML(
        'beforeend',
        `
        <div id="faculty-profile-modal" class="fixed inset-0 z-[90] hidden items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="faculty-modal-title">
          <div id="faculty-modal-backdrop" class="tki-modal-backdrop absolute inset-0"></div>
          <div class="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 md:p-8 shadow-2xl">
            <div class="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <span id="faculty-modal-badge" class="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800"></span>
                <h3 id="faculty-modal-title" class="mt-2 font-display text-2xl font-bold text-[#0B1535]"></h3>
                <p id="faculty-modal-qual" class="mt-1 text-sm font-medium text-blue-600"></p>
              </div>
              <button type="button" id="faculty-modal-close" class="h-10 w-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100" aria-label="Close profile">
                <i data-lucide="x" class="h-5 w-5"></i>
              </button>
            </div>
            <div id="faculty-modal-body" class="mt-5 space-y-3 text-sm md:text-base text-slate-600 leading-relaxed"></div>
            <div class="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div id="faculty-modal-subjects" class="flex flex-wrap gap-1.5"></div>
              <button type="button" data-open-enquiry class="rounded-xl bg-[#0B1535] px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-600 transition">
                Enquire for Guidance
              </button>
            </div>
          </div>
        </div>
      `
      );
    }

    const modal = qs('#faculty-profile-modal');
    const closeModal = () => {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      document.body.style.overflow = '';
    };
    qs('#faculty-modal-close').addEventListener('click', closeModal);
    qs('#faculty-modal-backdrop').addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
    });

    const openProfile = (member) => {
      qs('#faculty-modal-badge').textContent = member.roleBadge;
      qs('#faculty-modal-title').textContent = member.name;
      qs('#faculty-modal-qual').textContent = `${member.qualification} • ${member.experience}`;
      qs('#faculty-modal-body').innerHTML = member.bio
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join('');
      qs('#faculty-modal-subjects').innerHTML = member.subjects
        .map(
          (s) =>
            `<span class="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">${escapeHtml(s)}</span>`
        )
        .join('');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.body.style.overflow = 'hidden';
      refreshIcons();
    };

    const render = () => {
      const list =
        activeSubject === 'all'
          ? DATA.faculty
          : DATA.faculty.filter((f) => f.filterTags.includes(activeSubject));

      grid.innerHTML = list
        .map((f) => {
          const mediaHtml = f.photo
            ? `<img src="${escapeHtml(f.photo)}" alt="${escapeHtml(f.name)} — ${escapeHtml(f.roleBadge)}" loading="lazy" class="h-64 w-full object-cover object-top transition duration-500 group-hover:scale-105" />`
            : `<div class="h-64 w-full bg-gradient-to-br from-[#0B1535] via-[#13214D] to-[#1E3A8A] flex flex-col items-center justify-center p-6 text-center">
                 <div class="h-20 w-20 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center font-display text-2xl font-extrabold text-amber-400">${escapeHtml(f.monogram)}</div>
                 <p class="mt-3 text-xs text-slate-300 max-w-[210px]">Verified institutional monogram (original site portrait asset unavailable)</p>
               </div>`;

          return `
          <article class="tki-card group overflow-hidden flex flex-col justify-between">
            <div>
              <div class="relative overflow-hidden bg-slate-100">
                ${mediaHtml}
                <span class="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#0B1535] shadow-sm">
                  ${escapeHtml(f.roleBadge)}
                </span>
              </div>
              <div class="p-6">
                <h3 class="font-display text-xl font-bold text-[#0B1535]">${escapeHtml(f.name)}</h3>
                <p class="mt-1 text-xs font-semibold text-blue-600">${escapeHtml(f.qualification)}</p>
                <p class="mt-1 text-xs text-slate-500">${escapeHtml(f.experience)}</p>
                <div class="mt-3 flex flex-wrap gap-1.5">
                  ${f.subjects
                    .map(
                      (s) =>
                        `<span class="rounded-lg bg-amber-50 border border-amber-200/70 px-2.5 py-0.5 text-xs font-semibold text-amber-900">${escapeHtml(s)}</span>`
                    )
                    .join('')}
                </div>
                <p class="mt-3 text-sm text-slate-600 leading-relaxed">${escapeHtml(f.shortIntro)}</p>
              </div>
            </div>
            <div class="px-6 pb-6 pt-2">
              <button type="button" data-view-profile="${escapeHtml(f.id)}"
                class="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-[#0B1535] hover:bg-[#0B1535] hover:text-white transition">
                View Full Profile
                <i data-lucide="user-check" class="h-4 w-4"></i>
              </button>
            </div>
          </article>
        `;
        })
        .join('');

      refreshIcons();
      qsa('[data-view-profile]', grid).forEach((btn) => {
        btn.addEventListener('click', () => {
          const member = DATA.faculty.find((m) => m.id === btn.getAttribute('data-view-profile'));
          if (member) openProfile(member);
        });
      });
    };

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSubject = btn.getAttribute('data-faculty-filter');
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('bg-[#0B1535]', active);
          b.classList.toggle('text-white', active);
          b.classList.toggle('bg-white', !active);
          b.classList.toggle('text-slate-700', !active);
        });
        render();
      });
    });

    render();
  }

  function initResults() {
    const rankersGrid = qs('#rankers-grid');
    const highlightsGrid = qs('#subject-highlights-grid');
    if (!rankersGrid && !highlightsGrid) return;

    const yearSelect = qs('#results-year-filter');
    const searchInput = qs('#results-search-input');
    const stdTabs = qsa('[data-std-filter]');
    let activeStd = 'all';

    const renderRankers = () => {
      if (!rankersGrid || !DATA.rankers) return;
      const year = yearSelect ? yearSelect.value : 'all';
      const query = searchInput ? searchInput.value.trim().toLowerCase() : '';

      const filtered = DATA.rankers.filter((r) => {
        const matchYear = year === 'all' || r.year === year;
        const matchQuery =
          !query ||
          r.name.toLowerCase().includes(query) ||
          r.school.toLowerCase().includes(query) ||
          r.year.includes(query);
        return matchYear && matchQuery;
      });

      if (!filtered.length) {
        rankersGrid.innerHTML = `
          <div class="col-span-full rounded-2xl border border-slate-200 bg-white p-8 text-center">
            <p class="font-display text-lg font-bold text-[#0B1535]">No matching student records</p>
            <p class="mt-1 text-sm text-slate-500">Try clearing the search query or selecting "All Years (2010–2018)".</p>
          </div>
        `;
        return;
      }

      rankersGrid.innerHTML = filtered
        .map(
          (r) => `
          <article class="tki-card p-5 flex items-center justify-between gap-4">
            <div class="flex items-center gap-3.5 min-w-0">
              <div class="h-12 w-12 shrink-0 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
                <i data-lucide="trophy" class="h-5 w-5"></i>
              </div>
              <div class="min-w-0">
                <h4 class="font-display text-base font-bold text-[#0B1535] truncate">${escapeHtml(r.name)}</h4>
                <p class="text-xs font-medium text-slate-500 truncate">${escapeHtml(r.school)} School • ${escapeHtml(r.year)}</p>
              </div>
            </div>
            <span class="shrink-0 rounded-xl bg-[#0B1535] px-3 py-1.5 text-xs font-extrabold text-amber-400">
              ${escapeHtml(r.rank)} Rank
            </span>
          </article>
        `
        )
        .join('');
      refreshIcons();
    };

    const renderHighlights = () => {
      if (!highlightsGrid || !DATA.subjectHighlights) return;
      const list =
        activeStd === 'all'
          ? DATA.subjectHighlights
          : DATA.subjectHighlights.filter((s) => s.std === activeStd);

      highlightsGrid.innerHTML = list
        .map(
          (item) => `
          <article class="tki-card p-5 flex items-center justify-between gap-3">
            <div>
              <span class="inline-block rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-bold uppercase text-blue-700">
                ${item.std === 'std-10' ? 'Std. 10' : 'Std. 9'} • ${escapeHtml(item.subject)}
              </span>
              <h4 class="mt-1.5 font-display text-base font-bold text-[#0B1535]">${escapeHtml(item.name)}</h4>
              <p class="text-xs text-slate-500">${escapeHtml(item.school)}</p>
            </div>
            <div class="text-right shrink-0">
              <span class="block font-display text-xl font-extrabold text-amber-600">${escapeHtml(item.marks)}</span>
              <span class="text-[11px] font-semibold text-slate-400">Verified Score</span>
            </div>
          </article>
        `
        )
        .join('');
    };

    if (yearSelect) yearSelect.addEventListener('change', renderRankers);
    if (searchInput) searchInput.addEventListener('input', renderRankers);
    stdTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeStd = btn.getAttribute('data-std-filter');
        stdTabs.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('bg-[#0B1535]', active);
          b.classList.toggle('text-white', active);
          b.classList.toggle('bg-white', !active);
          b.classList.toggle('text-slate-700', !active);
        });
        renderHighlights();
      });
    });

    renderRankers();
    renderHighlights();
  }

  function initCarousel() {
    const carousel = qs('#tki-carousel');
    if (!carousel) return;

    const track = qs('[data-carousel-track]', carousel);
    const slides = qsa('[data-carousel-slide]', carousel);
    const prevBtn = qs('[data-carousel-prev]', carousel);
    const nextBtn = qs('[data-carousel-next]', carousel);
    const dotsWrap = qs('[data-carousel-dots]', carousel);
    if (!track || !slides.length) return;

    let idx = 0;
    let touchStartX = 0;

    const update = () => {
      track.style.transform = `translateX(-${idx * 100}%)`;
      if (dotsWrap) {
        qsa('button', dotsWrap).forEach((d, i) => {
          d.classList.toggle('bg-amber-500', i === idx);
          d.classList.toggle('w-8', i === idx);
          d.classList.toggle('bg-slate-300', i !== idx);
          d.classList.toggle('w-2.5', i !== idx);
          d.setAttribute('aria-current', i === idx ? 'true' : 'false');
        });
      }
    };

    if (dotsWrap) {
      dotsWrap.innerHTML = slides
        .map(
          (_, i) =>
            `<button type="button" class="h-2.5 rounded-full transition-all duration-200 ${
              i === 0 ? 'w-8 bg-amber-500' : 'w-2.5 bg-slate-300'
            }" aria-label="Go to slide ${i + 1}"></button>`
        )
        .join('');
      qsa('button', dotsWrap).forEach((dot, i) => {
        dot.addEventListener('click', () => {
          idx = i;
          update();
        });
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        idx = (idx - 1 + slides.length) % slides.length;
        update();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        idx = (idx + 1) % slides.length;
        update();
      });
    }

    carousel.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    carousel.addEventListener(
      'touchend',
      (e) => {
        const diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) > 45) {
          idx = diff < 0 ? (idx + 1) % slides.length : (idx - 1 + slides.length) % slides.length;
          update();
        }
      },
      { passive: true }
    );

    update();
  }

  function initGalleryAndLightbox() {
    const grid = qs('#gallery-grid');
    if (grid && DATA.gallery) {
      const filterBtns = qsa('[data-gallery-filter]');
      let activeCat = 'all';

      const renderGallery = () => {
        const items =
          activeCat === 'all'
            ? DATA.gallery
            : DATA.gallery.filter((g) => g.category === activeCat);

        grid.innerHTML = items
          .map(
            (item) => `
            <figure class="masonry-item group relative overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm cursor-pointer" data-lightbox-src="${escapeHtml(item.src)}" data-lightbox-title="${escapeHtml(item.title)}" data-lightbox-caption="${escapeHtml(item.caption)}" tabindex="0" role="button" aria-label="View ${escapeHtml(item.title)} in full screen">
              <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)}" loading="lazy" decoding="async" class="w-full h-auto object-cover transition duration-500 group-hover:scale-[1.03]" />
              <figcaption class="p-4 bg-white">
                <span class="inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-700">${escapeHtml(item.categoryLabel)}</span>
                <h3 class="mt-1.5 font-display text-sm font-bold text-[#0B1535]">${escapeHtml(item.title)}</h3>
                <p class="mt-1 text-xs text-slate-500">${escapeHtml(item.caption)}</p>
              </figcaption>
            </figure>
          `
          )
          .join('');
        bindLightboxTriggers();
      };

      filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          activeCat = btn.getAttribute('data-gallery-filter');
          filterBtns.forEach((b) => {
            const active = b === btn;
            b.classList.toggle('bg-[#0B1535]', active);
            b.classList.toggle('text-white', active);
            b.classList.toggle('bg-white', !active);
            b.classList.toggle('text-slate-700', !active);
          });
          renderGallery();
        });
      });

      renderGallery();
    } else {
      bindLightboxTriggers();
    }
  }

  function bindLightboxTriggers() {
    const triggers = qsa('[data-lightbox-src]');
    if (!triggers.length) return;

    if (!qs('#tki-lightbox')) {
      document.body.insertAdjacentHTML(
        'beforeend',
        `
        <div id="tki-lightbox" class="fixed inset-0 z-[95] hidden items-center justify-center p-4 md:p-8" role="dialog" aria-modal="true" aria-label="Image Lightbox">
          <div id="lightbox-backdrop" class="tki-modal-backdrop absolute inset-0"></div>
          <div class="relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col items-center">
            <div class="mb-3 flex w-full items-center justify-between text-white">
              <div>
                <h4 id="lightbox-title" class="font-display text-base md:text-lg font-bold"></h4>
                <p id="lightbox-caption" class="text-xs md:text-sm text-slate-300"></p>
              </div>
              <button type="button" id="lightbox-close" class="h-10 w-10 rounded-xl bg-white/15 text-white hover:bg-white/25 flex items-center justify-center" aria-label="Close lightbox">
                <i data-lucide="x" class="h-5 w-5"></i>
              </button>
            </div>
            <div class="relative flex items-center justify-center w-full">
              <button type="button" id="lightbox-prev" class="absolute left-2 md:left-4 h-11 w-11 rounded-full bg-black/55 text-white hover:bg-black/80 flex items-center justify-center" aria-label="Previous image">
                <i data-lucide="chevron-left" class="h-6 w-6"></i>
              </button>
              <img id="lightbox-img" src="" alt="" class="max-h-[75vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl bg-slate-900" />
              <button type="button" id="lightbox-next" class="absolute right-2 md:right-4 h-11 w-11 rounded-full bg-black/55 text-white hover:bg-black/80 flex items-center justify-center" aria-label="Next image">
                <i data-lucide="chevron-right" class="h-6 w-6"></i>
              </button>
            </div>
          </div>
        </div>
      `
      );
      refreshIcons();

      const lb = qs('#tki-lightbox');
      const closeLb = () => {
        lb.classList.add('hidden');
        lb.classList.remove('flex');
        document.body.style.overflow = '';
      };

      qs('#lightbox-close').addEventListener('click', closeLb);
      qs('#lightbox-backdrop').addEventListener('click', closeLb);
      qs('#lightbox-prev').addEventListener('click', () => window.__tkiLbStep(-1));
      qs('#lightbox-next').addEventListener('click', () => window.__tkiLbStep(1));
      document.addEventListener('keydown', (e) => {
        if (lb.classList.contains('hidden')) return;
        if (e.key === 'Escape') closeLb();
        if (e.key === 'ArrowLeft') window.__tkiLbStep(-1);
        if (e.key === 'ArrowRight') window.__tkiLbStep(1);
      });
    }

    let currentIdx = 0;
    const items = qsa('[data-lightbox-src]');
    const show = (index) => {
      currentIdx = (index + items.length) % items.length;
      const el = items[currentIdx];
      qs('#lightbox-img').src = el.getAttribute('data-lightbox-src');
      qs('#lightbox-img').alt = el.getAttribute('data-lightbox-title') || 'TKI Image';
      qs('#lightbox-title').textContent = el.getAttribute('data-lightbox-title') || '';
      qs('#lightbox-caption').textContent = el.getAttribute('data-lightbox-caption') || '';
      const lb = qs('#tki-lightbox');
      lb.classList.remove('hidden');
      lb.classList.add('flex');
      document.body.style.overflow = 'hidden';
      qs('#lightbox-prev').style.display = items.length > 1 ? 'flex' : 'none';
      qs('#lightbox-next').style.display = items.length > 1 ? 'flex' : 'none';
    };

    window.__tkiLbStep = (delta) => show(currentIdx + delta);

    items.forEach((el, idx) => {
      if (el.dataset.lbBound) return;
      el.dataset.lbBound = '1';
      el.addEventListener('click', () => show(idx));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          show(idx);
        }
      });
    });
  }

  function initAccordions() {
    const faqContainer = qs('#tki-faq-list');
    if (faqContainer && DATA.faqs && !faqContainer.children.length) {
      faqContainer.innerHTML = DATA.faqs
        .map(
          (item, i) => `
          <div class="accordion-item rounded-2xl border border-slate-200 bg-white overflow-hidden">
            <button type="button" class="accordion-trigger w-full flex items-center justify-between gap-4 px-6 py-4 text-left font-display text-base font-bold text-[#0B1535] hover:bg-slate-50 transition" aria-expanded="${i === 0 ? 'true' : 'false'}">
              <span>${escapeHtml(item.q)}</span>
              <i data-lucide="chevron-down" class="accordion-chevron h-5 w-5 shrink-0 text-blue-600"></i>
            </button>
            <div class="accordion-content">
              <div class="accordion-inner">
                <p class="px-6 pb-5 text-sm text-slate-600 leading-relaxed">${escapeHtml(item.a)}</p>
              </div>
            </div>
          </div>
        `
        )
        .join('');
      const first = qs('.accordion-item', faqContainer);
      if (first) first.classList.add('is-open');
      refreshIcons();
    }

    qsa('.accordion-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.accordion-item');
        const isOpen = item.classList.contains('is-open');
        item.classList.toggle('is-open', !isOpen);
        btn.setAttribute('aria-expanded', String(!isOpen));
      });
    });
  }

  function initBranches() {
    const wrap = qs('#tki-branches-switcher');
    if (!wrap || !DATA.branches) return;

    const tabs = qs('[data-branch-tabs]', wrap);
    const titleEl = qs('[data-branch-name]', wrap);
    const addrEl = qs('[data-branch-address]', wrap);
    const landmarkEl = qs('[data-branch-landmark]', wrap);
    const dirLink = qs('[data-branch-directions]', wrap);
    const mapFrame = qs('[data-branch-map]', wrap);

    let activeId = DATA.branches[0].id;

    const render = () => {
      tabs.innerHTML = DATA.branches
        .map(
          (b) => `
          <button type="button" data-branch-id="${escapeHtml(b.id)}"
            class="rounded-xl px-4 py-2.5 text-sm font-semibold transition border ${
              b.id === activeId
                ? 'bg-[#0B1535] text-white border-[#0B1535] shadow-sm'
                : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
            }">
            ${escapeHtml(b.shortName)}
          </button>
        `
        )
        .join('');

      const active = DATA.branches.find((b) => b.id === activeId) || DATA.branches[0];
      titleEl.textContent = active.name;
      addrEl.textContent = active.address;
      landmarkEl.textContent = active.landmark;
      dirLink.href = active.directionsUrl;
      mapFrame.src = active.mapEmbed;
      mapFrame.title = `${active.name} Google Map`;

      qsa('[data-branch-id]', tabs).forEach((btn) => {
        btn.addEventListener('click', () => {
          activeId = btn.getAttribute('data-branch-id');
          render();
        });
      });
    };

    render();
  }

  function initExamsPortal() {
    const parakhForm = qs('#parakh-lookup-form');
    if (parakhForm) {
      const statusBox = qs('#parakh-status-box');
      parakhForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const roll = qs('#parakh-roll', parakhForm);
        const dob = qs('#parakh-dob', parakhForm);
        let valid = true;

        valid = validateField(roll, (v) => /^B-\d{3,6}$/i.test(v), 'Enter a valid Roll No in B-xxxx format (e.g., B-1024).') && valid;
        valid = validateField(dob, (v) => /^\d{4}-\d{2}-\d{2}$/.test(v), 'Select a valid Date of Birth.') && valid;
        if (!valid) return;

        statusBox.className = 'mt-5 rounded-2xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900';
        statusBox.innerHTML = `<div class="flex items-center gap-2 font-semibold"><i data-lucide="loader-2" class="h-4 w-4 animate-spin"></i> Checking Parakh examination portal for Roll No ${escapeHtml(roll.value.toUpperCase())}...</div>`;
        statusBox.classList.remove('hidden');
        refreshIcons();

        if (CONFIG.parakhEndpoint) {
          try {
            const res = await fetch(`${CONFIG.parakhEndpoint}?roll=${encodeURIComponent(roll.value)}&dob=${encodeURIComponent(dob.value)}`);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const payload = await res.json();
            if (!payload || !payload.found) {
              statusBox.className = 'mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900';
              statusBox.textContent = 'No Parakh result record matched the provided Roll Number and Date of Birth.';
            } else {
              statusBox.className = 'mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900';
              statusBox.textContent = `Record retrieved for ${payload.studentName || roll.value}: ${payload.summary || 'Result available.'}`;
            }
          } catch (err) {
            statusBox.className = 'mt-5 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900';
            statusBox.textContent = 'Unable to reach the Parakh server right now. Please verify with the Subhanpura office (+91 81560 04843).';
          }
        } else {
          setTimeout(() => {
            statusBox.className = 'mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950';
            statusBox.innerHTML = `
              <p class="font-bold text-[#0B1535]">Live Examination Server Not Connected in Static Preview</p>
              <p class="mt-1 text-slate-700">Your inputs (<strong>${escapeHtml(roll.value.toUpperCase())}</strong>) are validated. In production, connect <code>TKI_DATA.config.parakhEndpoint</code> to TKI's live results API, or contact the Subhanpura office directly for immediate Parakh verification.</p>
              <div class="mt-3 flex flex-wrap gap-2">
                <a href="tel:+918156004843" class="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1535] px-3.5 py-2 text-xs font-bold text-white hover:bg-blue-600">Call +91 81560 04843</a>
                <a href="https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(`Hello TKI, I would like to check Parakh Result for Roll No: ${roll.value.toUpperCase()}, DOB: ${dob.value}`)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-500">Verify on WhatsApp</a>
              </div>
            `;
          }, 450);
        }
      });
    }

    const examSearch = qs('#exam-search-input');
    const examFilterBtns = qsa('[data-exam-filter]');
    const examCards = qsa('[data-exam-item]');
    const examEmpty = qs('#exam-empty-state');

    if (examCards.length) {
      let currentType = 'all';
      const applyExamFilter = () => {
        const q = examSearch ? examSearch.value.trim().toLowerCase() : '';
        let visible = 0;
        examCards.forEach((card) => {
          const type = card.getAttribute('data-exam-type') || '';
          const text = card.textContent.toLowerCase();
          const show = (currentType === 'all' || type === currentType) && (!q || text.includes(q));
          card.classList.toggle('hidden', !show);
          if (show) visible++;
        });
        if (examEmpty) examEmpty.classList.toggle('hidden', visible > 0);
      };

      if (examSearch) examSearch.addEventListener('input', applyExamFilter);
      examFilterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          currentType = btn.getAttribute('data-exam-filter');
          examFilterBtns.forEach((b) => {
            const active = b === btn;
            b.classList.toggle('bg-[#0B1535]', active);
            b.classList.toggle('text-white', active);
            b.classList.toggle('bg-white', !active);
            b.classList.toggle('text-slate-700', !active);
          });
          applyExamFilter();
        });
      });
    }

    qsa('[data-open-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = qs(`#${btn.getAttribute('data-open-modal')}`);
        if (target) {
          target.classList.remove('hidden');
          target.classList.add('flex');
          document.body.style.overflow = 'hidden';
        }
      });
    });

    qsa('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const modal = btn.closest('[role="dialog"]');
        if (modal) {
          modal.classList.add('hidden');
          modal.classList.remove('flex');
          document.body.style.overflow = '';
        }
      });
    });
  }

  function validateField(input, checkFn, message) {
    if (!input) return true;
    const val = input.value.trim();
    const errEl = input.parentElement ? qs('.field-error', input.parentElement) : null;
    const ok = checkFn(val);
    input.classList.toggle('is-invalid', !ok);
    input.setAttribute('aria-invalid', String(!ok));
    if (errEl) {
      errEl.textContent = ok ? '' : message;
      errEl.classList.toggle('is-visible', !ok);
    }
    return ok;
  }

  function buildAdmissionFormHtml(prefix = 'modal') {
    return `
      <form id="${prefix}-enquiry-form" class="space-y-4" novalidate>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label for="${prefix}-student-name" class="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Student Name *</label>
            <input id="${prefix}-student-name" name="studentName" type="text" class="input-field" placeholder="e.g., Aarav Patel" required />
            <p class="field-error" role="alert"></p>
          </div>
          <div>
            <label for="${prefix}-parent-name" class="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Parent Name *</label>
            <input id="${prefix}-parent-name" name="parentName" type="text" class="input-field" placeholder="e.g., Rajesh Patel" required />
            <p class="field-error" role="alert"></p>
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label for="${prefix}-mobile" class="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Mobile Number *</label>
            <input id="${prefix}-mobile" name="mobile" type="tel" class="input-field" placeholder="10-digit mobile number" required />
            <p class="field-error" role="alert"></p>
          </div>
          <div>
            <label for="${prefix}-email" class="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Email Address *</label>
            <input id="${prefix}-email" name="email" type="email" class="input-field" placeholder="parent@example.com" required />
            <p class="field-error" role="alert"></p>
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label for="${prefix}-class" class="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Current Class *</label>
            <select id="${prefix}-class" name="currentClass" class="input-field" required>
              <option value="">Select Class</option>
              <option value="Std. 7th (Moving to 8th)">Std. 7th (Moving to 8th)</option>
              <option value="Std. 8th">Std. 8th</option>
              <option value="Std. 9th">Std. 9th</option>
              <option value="Std. 10th">Std. 10th</option>
              <option value="Std. 11th Science">Std. 11th Science</option>
              <option value="Std. 12th Science">Std. 12th Science</option>
            </select>
            <p class="field-error" role="alert"></p>
          </div>
          <div>
            <label for="${prefix}-school" class="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">School Name *</label>
            <input id="${prefix}-school" name="schoolName" type="text" class="input-field" placeholder="e.g., BHS / St. Kabir / Tejas" required />
            <p class="field-error" role="alert"></p>
          </div>
          <div>
            <label for="${prefix}-program" class="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Interested Program *</label>
            <select id="${prefix}-program" name="program" class="input-field" required>
              <option value="">Select Program</option>
              <option value="Std. 8th Foundation Program">Std. 8th Foundation Program</option>
              <option value="Std. 9th Concept Mastery">Std. 9th Concept Mastery</option>
              <option value="Std. 10th Board Excellence">Std. 10th Board Excellence</option>
              <option value="11th & 12th Std. Physics">11th &amp; 12th Std. Physics</option>
              <option value="JEE / NEET & Career Guidance">JEE / NEET &amp; Career Guidance</option>
            </select>
            <p class="field-error" role="alert"></p>
          </div>
        </div>
        <div>
          <label for="${prefix}-message" class="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Message / Preferred Center</label>
          <textarea id="${prefix}-message" name="message" rows="3" class="input-field" placeholder="Preferred Vadodara center (Subhanpura, Diwalipura, Sun-Pharma Rd, New Alkapuri) or any question..."></textarea>
        </div>
        <button type="submit" class="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-md hover:bg-amber-400 transition">
          <i data-lucide="send" class="h-4 w-4"></i>
          Submit Admission Enquiry
        </button>
        <div id="${prefix}-enquiry-feedback" class="hidden rounded-2xl p-4 text-sm" role="status"></div>
      </form>
    `;
  }

  function bindEnquiryForm(form, feedbackEl) {
    if (!form || form.dataset.bound) return;
    form.dataset.bound = '1';

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const student = qs('[name="studentName"]', form);
      const parent = qs('[name="parentName"]', form);
      const mobile = qs('[name="mobile"]', form);
      const email = qs('[name="email"]', form);
      const cls = qs('[name="currentClass"]', form);
      const school = qs('[name="schoolName"]', form);
      const program = qs('[name="program"]', form);
      const message = qs('[name="message"]', form);

      let valid = true;
      valid = validateField(student, (v) => v.length >= 2, 'Please enter the student’s full name.') && valid;
      valid = validateField(parent, (v) => v.length >= 2, 'Please enter the parent/guardian’s name.') && valid;
      valid = validateField(mobile, (v) => /^[6-9]\d{9}$/.test(v.replace(/\D/g, '').slice(-10)), 'Enter a valid 10-digit Indian mobile number.') && valid;
      valid = validateField(email, (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Enter a valid email address.') && valid;
      valid = validateField(cls, (v) => v !== '', 'Please select current class.') && valid;
      valid = validateField(school, (v) => v.length >= 2, 'Please enter current school name.') && valid;
      valid = validateField(program, (v) => v !== '', 'Please select an interested program.') && valid;

      if (!valid) return;

      const payload = {
        studentName: student.value.trim(),
        parentName: parent.value.trim(),
        mobile: mobile.value.trim(),
        email: email.value.trim(),
        currentClass: cls.value,
        schoolName: school.value.trim(),
        program: program.value,
        message: message ? message.value.trim() : ''
      };

      if (CONFIG.enquiryEndpoint) {
        feedbackEl.className = 'rounded-2xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900';
        feedbackEl.textContent = 'Submitting your enquiry to Tattvam Knowledge Institute...';
        feedbackEl.classList.remove('hidden');
        try {
          const resp = await fetch(CONFIG.enquiryEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
          feedbackEl.className = 'rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900';
          feedbackEl.textContent = 'Enquiry received by Tattvam Knowledge Institute. Our academic coordinator will contact you shortly.';
          form.reset();
        } catch (err) {
          feedbackEl.className = 'rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900';
          feedbackEl.textContent = 'Submission could not reach the server. Please call +91 81560 04843 or send via WhatsApp.';
        }
      } else {
        const summary = `Admission Enquiry — TKI Vadodara\nStudent: ${payload.studentName}\nParent: ${payload.parentName}\nMobile: ${payload.mobile}\nEmail: ${payload.email}\nClass: ${payload.currentClass}\nSchool: ${payload.schoolName}\nProgram: ${payload.program}\nNotes: ${payload.message || 'N/A'}`;
        const waHref = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(summary)}`;
        const mailHref = `mailto:${CONFIG.email}?subject=${encodeURIComponent(`Admission Enquiry: ${payload.studentName} (${payload.program})`)}&body=${encodeURIComponent(summary)}`;

        feedbackEl.className = 'rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-slate-800';
        feedbackEl.innerHTML = `
          <p class="font-bold text-[#0B1535]">Details Validated — Choose Instant Dispatch</p>
          <p class="mt-1 text-xs text-slate-600">No backend server is connected to this static preview, so your enquiry has not been auto-transmitted yet. Send it directly to TKI's admission desk in one click:</p>
          <div class="mt-3 flex flex-wrap gap-2">
            <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-500">Send via WhatsApp</a>
            <a href="${mailHref}" class="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1535] px-4 py-2 text-xs font-bold text-white hover:bg-blue-600">Send via Email</a>
          </div>
        `;
        feedbackEl.classList.remove('hidden');
      }
    });
  }

  function initAdmissionSystem() {
    qsa('[data-inline-enquiry]').forEach((slot, i) => {
      const prefix = `inline-${i}`;
      slot.innerHTML = buildAdmissionFormHtml(prefix);
      bindEnquiryForm(qs(`#${prefix}-enquiry-form`, slot), qs(`#${prefix}-enquiry-feedback`, slot));
    });

    if (!qs('#admission-enquiry-modal')) {
      document.body.insertAdjacentHTML(
        'beforeend',
        `
        <div id="admission-enquiry-modal" class="fixed inset-0 z-[90] hidden items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="enquiry-modal-heading">
          <div id="enquiry-modal-backdrop" class="tki-modal-backdrop absolute inset-0"></div>
          <div class="relative z-10 w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white p-6 md:p-8 shadow-2xl">
            <div class="flex items-start justify-between gap-4 border-b border-slate-100 pb-4 mb-5">
              <div>
                <span class="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">Since 2004 • Vadodara</span>
                <h3 id="enquiry-modal-heading" class="mt-2 font-display text-2xl font-bold text-[#0B1535]">Your Child's Brighter Future Starts Here</h3>
                <p class="mt-1 text-sm text-slate-500">Std. 8th, 9th &amp; 10th (Guj. Board &amp; CBSE) • 11th–12th Physics • JEE/NEET Guidance</p>
              </div>
              <button type="button" id="enquiry-modal-close" class="h-10 w-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100" aria-label="Close enquiry modal">
                <i data-lucide="x" class="h-5 w-5"></i>
              </button>
            </div>
            ${buildAdmissionFormHtml('modal')}
          </div>
        </div>
      `
      );
    }
    refreshIcons();

    const modal = qs('#admission-enquiry-modal');
    const modalForm = qs('#modal-enquiry-form', modal);
    const modalFeedback = qs('#modal-enquiry-feedback', modal);
    bindEnquiryForm(modalForm, modalFeedback);

    const closeModal = () => {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      document.body.style.overflow = '';
    };
    qs('#enquiry-modal-close').addEventListener('click', closeModal);
    qs('#enquiry-modal-backdrop').addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
    });

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-open-enquiry]');
      if (!trigger) return;
      e.preventDefault();
      const prefill = trigger.getAttribute('data-program-prefill');
      if (prefill && qs('#modal-program')) {
        qs('#modal-program').value = prefill;
      }
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.body.style.overflow = 'hidden';
      const firstInput = qs('#modal-student-name');
      if (firstInput) firstInput.focus();
    });
  }

  function initContactAndNewsletter() {
    const contactForm = qs('#tki-contact-form');
    if (contactForm) {
      const statusEl = qs('#contact-form-status');
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = qs('#contact-name', contactForm);
        const email = qs('#contact-email', contactForm);
        const subject = qs('#contact-subject', contactForm);
        const message = qs('#contact-message', contactForm);

        let valid = true;
        valid = validateField(name, (v) => v.length >= 2, 'Please enter your name.') && valid;
        valid = validateField(email, (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Please enter a valid email address.') && valid;
        valid = validateField(subject, (v) => v.length >= 3, 'Please enter a subject.') && valid;
        valid = validateField(message, (v) => v.length >= 10, 'Please enter at least 10 characters in your message.') && valid;
        if (!valid) return;

        const body = `Name: ${name.value.trim()}\nEmail: ${email.value.trim()}\nMessage:\n${message.value.trim()}`;
        const mailto = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject.value.trim())}&body=${encodeURIComponent(body)}`;
        const wa = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(`Contact Inquiry (${subject.value.trim()})\n${body}`)}`;

        statusEl.className = 'mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-slate-800';
        statusEl.innerHTML = `
          <p class="font-bold text-[#0B1535]">Message Ready to Send</p>
          <p class="mt-1 text-xs text-slate-600">Send your validated message directly via Email or WhatsApp to TKI's office:</p>
          <div class="mt-3 flex flex-wrap gap-2">
            <a href="${mailto}" class="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1535] px-4 py-2 text-xs font-bold text-white hover:bg-blue-600">Open Email Client</a>
            <a href="${wa}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-500">Send via WhatsApp</a>
          </div>
        `;
        statusEl.classList.remove('hidden');
      });
    }

    qsa('.tki-newsletter-form').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = qs('input[type="email"]', form);
        const msg = qs('.newsletter-status', form.parentElement);
        if (!input || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) {
          if (msg) {
            msg.textContent = 'Please enter a valid email address.';
            msg.className = 'newsletter-status mt-2 text-xs text-amber-300';
          }
          return;
        }
        if (msg) {
          const emailVal = input.value.trim();
          msg.innerHTML = `Validated (${escapeHtml(emailVal)}). <a href="mailto:${CONFIG.email}?subject=${encodeURIComponent('Subscribe to TKI Updates')}&body=${encodeURIComponent(`Please add ${emailVal} to TKI announcements.`)}" class="underline text-amber-300">Click to send subscription email</a>.`;
          msg.className = 'newsletter-status mt-2 text-xs text-slate-300';
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHeaderAndNav();
    initMobileDrawer();
    initPersistentUtilities();
    initScrollAndCounters();
    initTimeline();
    initPrograms();
    initFaculty();
    initResults();
    initCarousel();
    initGalleryAndLightbox();
    initAccordions();
    initBranches();
    initExamsPortal();
    initAdmissionSystem();
    initContactAndNewsletter();
    refreshIcons();
  });
})();
