/* ==========================================================================
   Main Entry — sebas022.me
   Renders work plates, craft matrix, trajectory rail, clock, nav observer,
   and keyboard-driven Quick Index palette.
   ========================================================================== */

import { WORKS, CRAFT_PILLARS, TRAJECTORY } from './data.js';
import { initArchitectureExplorer, selectSystem } from './architecture.js';

document.documentElement.classList.add('js-ready');

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/* --------------------------------------------------------------------------
   1. Work Plates & Discipline Filters
   -------------------------------------------------------------------------- */
function buildWorkPlate(work, idx) {
  const article = el('article', `work-plate reveal${idx % 2 === 1 ? ' is-reversed' : ''}`);
  article.id = `work-${work.id}`;
  article.dataset.discipline = work.disciplineKey;

  // Visual Frame
  const visual = el('figure', 'plate-visual');
  const img = el('img');
  img.src = work.image;
  img.alt = work.imageAlt;
  img.width = 1200;
  img.height = 800;
  img.loading = 'eager';
  img.decoding = 'async';
  visual.appendChild(img);

  const badge = el('span', `plate-overlay-top${work.isLive ? ' is-live' : ''}`, work.visibility);
  visual.appendChild(badge);

  const caption = el('figcaption', 'plate-overlay-bottom');
  caption.appendChild(el('span', '', work.plateCaption));
  caption.appendChild(el('span', '', work.plateRight));
  visual.appendChild(caption);

  // Content Column
  const content = el('div', 'plate-content');

  const metaRow = el('div', 'plate-meta-row');
  metaRow.appendChild(el('span', 'plate-index', `${work.index} /`));
  metaRow.appendChild(el('span', '', work.disciplineLabel));
  content.appendChild(metaRow);

  content.appendChild(el('h3', 'plate-title', work.title));
  content.appendChild(el('p', 'plate-subtitle', work.subtitle));
  content.appendChild(el('p', 'plate-description', work.description));

  // Interactive Sub-Tabs
  const tabsWrap = el('div', 'plate-tabs-wrap');
  const tablist = el('div', 'plate-tabs');
  tablist.setAttribute('role', 'tablist');
  tablist.setAttribute('aria-label', `${work.title} highlights`);

  const tabButtons = [];
  const tabPanels = [];

  work.tabs.forEach((tab, tIdx) => {
    const tabId = `tab-${work.id}-${tab.id}`;
    const panelId = `panel-${work.id}-${tab.id}`;

    const btn = el('button', 'plate-tab', tab.label);
    btn.type = 'button';
    btn.id = tabId;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', tIdx === 0 ? 'true' : 'false');
    btn.setAttribute('aria-controls', panelId);
    btn.setAttribute('tabindex', tIdx === 0 ? '0' : '-1');

    const panel = el('div', 'plate-tab-panel');
    panel.id = panelId;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tabId);
    if (tIdx !== 0) panel.hidden = true;

    panel.appendChild(el('h4', 'tab-panel-headline', tab.headline));
    panel.appendChild(el('p', 'tab-panel-copy', tab.copy));
    panel.appendChild(el('p', 'tab-panel-note', tab.note));

    tabButtons.push(btn);
    tabPanels.push(panel);
    tablist.appendChild(btn);
  });

  const activateTab = (targetIdx) => {
    tabButtons.forEach((b, i) => {
      const active = i === targetIdx;
      b.setAttribute('aria-selected', active ? 'true' : 'false');
      b.setAttribute('tabindex', active ? '0' : '-1');
      tabPanels[i].hidden = !active;
    });
  };

  tabButtons.forEach((btn, i) => {
    btn.addEventListener('click', () => activateTab(i));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const dir = e.key === 'ArrowRight' ? 1 : -1;
        const nextIdx = (i + dir + tabButtons.length) % tabButtons.length;
        activateTab(nextIdx);
        tabButtons[nextIdx].focus();
      }
    });
  });

  tabsWrap.appendChild(tablist);
  tabPanels.forEach((p) => tabsWrap.appendChild(p));
  content.appendChild(tabsWrap);

  // Stack Chips
  const stackRow = el('div', 'stack-row');
  work.stack.forEach((tech) => {
    stackRow.appendChild(el('span', 'stack-chip', tech));
  });
  content.appendChild(stackRow);

  // Action Row
  const actions = el('div', 'plate-actions');
  const inspectBtn = el('button', 'btn-secondary', 'Inspect Architecture Map →');
  inspectBtn.type = 'button';
  inspectBtn.id = `inspect-arch-${work.id}`;
  inspectBtn.addEventListener('click', () => selectSystem(work.id, true));
  actions.appendChild(inspectBtn);

  if (work.liveUrl) {
    const liveLink = el('a', 'btn-primary', 'Visit Live Storefront ↗');
    liveLink.href = work.liveUrl;
    liveLink.target = '_blank';
    liveLink.rel = 'noopener noreferrer';
    liveLink.id = `visit-live-${work.id}`;
    actions.appendChild(liveLink);
  }

  content.appendChild(actions);

  article.appendChild(visual);
  article.appendChild(content);
  return article;
}

function initWorks() {
  const container = document.getElementById('works-list');
  if (!container) return;

  container.replaceChildren();
  WORKS.forEach((work, idx) => {
    container.appendChild(buildWorkPlate(work, idx));
  });

  const filterBtns = [...document.querySelectorAll('.filter-btn')];
  const plates = [...container.querySelectorAll('.work-plate')];

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      let visibleIdx = 0;
      plates.forEach((plate) => {
        const matches = target === 'all' || plate.dataset.discipline === target;
        plate.classList.toggle('is-hidden', !matches);
        if (matches) {
          plate.classList.toggle('is-reversed', visibleIdx % 2 === 1 && target === 'all');
          plate.classList.add('is-visible');
          visibleIdx += 1;
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   2. Engineering Craft Matrix & Build Trajectory
   -------------------------------------------------------------------------- */
function initCraft() {
  const matrix = document.getElementById('craft-matrix');
  if (matrix) {
    matrix.replaceChildren();
    CRAFT_PILLARS.forEach((pillar) => {
      const cell = el('article', 'craft-cell reveal');
      cell.appendChild(el('span', 'craft-num', pillar.num));
      cell.appendChild(el('h3', 'craft-title', pillar.title));
      cell.appendChild(el('p', 'craft-copy', pillar.copy));

      const tags = el('div', 'craft-tags');
      pillar.tags.forEach((t) => tags.appendChild(el('span', 'craft-tag', t)));
      cell.appendChild(tags);
      matrix.appendChild(cell);
    });
  }

  const rail = document.getElementById('trajectory-rail');
  if (rail) {
    rail.replaceChildren();
    TRAJECTORY.forEach((step) => {
      const item = el('div', 'trajectory-step reveal');
      item.appendChild(el('span', 'trajectory-stage', step.stage));
      item.appendChild(el('h4', 'trajectory-title', step.title));
      item.appendChild(el('p', 'trajectory-desc', step.desc));
      rail.appendChild(item);
    });
  }
}

/* --------------------------------------------------------------------------
   3. Hero Ledger Jump Controls
   -------------------------------------------------------------------------- */
function initLedgerLinks() {
  document.querySelectorAll('[data-jump-work]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.jumpWork;
      // Ensure filter shows all so target plate is visible
      const allFilter = document.getElementById('filter-all');
      if (allFilter) allFilter.click();
      const target = document.getElementById(`work-${id}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      selectSystem(id, false);
    });
  });
}

/* --------------------------------------------------------------------------
   4. Live Valencia Clock
   -------------------------------------------------------------------------- */
function initClock() {
  const target = document.getElementById('valencia-time');
  const mobileTarget = document.getElementById('mobile-valencia-time');
  if (!target && !mobileTarget) return;

  const fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Madrid',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });

  const tick = () => {
    const str = fmt.format(new Date());
    if (target) target.textContent = str;
    if (mobileTarget) mobileTarget.textContent = `VLC ${str}`;
  };
  tick();
  setInterval(tick, 1000);
}

/* --------------------------------------------------------------------------
   5. Copy Domain Action
   -------------------------------------------------------------------------- */
function copyDomain(feedbackEl) {
  const value = 'sebas022.me';
  const showDone = () => {
    if (!feedbackEl) return;
    const original = feedbackEl.textContent;
    feedbackEl.textContent = 'Copied ✓';
    feedbackEl.classList.add('copy-feedback');
    setTimeout(() => {
      feedbackEl.textContent = original;
      feedbackEl.classList.remove('copy-feedback');
    }, 2000);
  };

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(value).then(showDone).catch(() => fallbackCopy(value, showDone));
  } else {
    fallbackCopy(value, showDone);
  }
}

function fallbackCopy(text, done) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
  } catch {
    // Ignore clipboard failure in restricted browsers
  }
  document.body.removeChild(ta);
  done();
}

function initCopyButtons() {
  const btn = document.getElementById('copy-domain-btn');
  const feedback = document.getElementById('copy-domain-status');
  if (btn) {
    btn.addEventListener('click', () => copyDomain(feedback));
  }
}

/* --------------------------------------------------------------------------
   6. Scroll State, Active Nav Highlight & Reveal Observer
   -------------------------------------------------------------------------- */
function initObservers() {
  const header = document.getElementById('site-header');
  const onScroll = () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 18);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const reveals = [...document.querySelectorAll('.reveal')];
  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );
    reveals.forEach((node) => revealObs.observe(node));
  } else {
    reveals.forEach((node) => node.classList.add('is-visible'));
  }

  const navLinks = [...document.querySelectorAll('.nav-link')];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === id);
            });
          }
        });
      },
      { rootMargin: '-38% 0px -54% 0px' }
    );
    sections.forEach((sec) => navObs.observe(sec));
  }
}

/* --------------------------------------------------------------------------
   7. Mobile Navigation Drawer
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const btn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (!btn || !drawer) return;

  const setOpen = (open) => {
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
  };

  btn.addEventListener('click', () => {
    setOpen(btn.getAttribute('aria-expanded') !== 'true');
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      setOpen(false);
    }
  });
}

/* --------------------------------------------------------------------------
   8. Command Palette / Quick Index (Cmd+K / Ctrl+K / '/')
   -------------------------------------------------------------------------- */
function initCommandPalette() {
  const backdrop = document.getElementById('palette-backdrop');
  const input = document.getElementById('palette-input');
  const list = document.getElementById('palette-list');
  const trigger = document.getElementById('cmd-trigger');
  const footerTrigger = document.getElementById('footer-cmd-trigger');
  if (!backdrop || !input || !list) return;

  const COMMANDS = [
    { group: 'Navigate', title: 'Selected Work', sub: '01 · Projects by discipline', action: () => scrollToSection('#work') },
    { group: 'Navigate', title: 'Architecture Explorer', sub: '02 · Interactive system maps', action: () => scrollToSection('#architecture') },
    { group: 'Navigate', title: 'Engineering Craft', sub: '03 · Stack & build trajectory', action: () => scrollToSection('#craft') },
    { group: 'Navigate', title: 'Profile & Contact', sub: '04 · Valencia, Spain', action: () => scrollToSection('#profile') },
    { group: 'Inspect Systems', title: 'Inspect NYRA Architecture', sub: 'AI Works · Hybrid Cloud + Local', action: () => selectSystem('nyra', true) },
    { group: 'Inspect Systems', title: 'Inspect StudyFlow Architecture', sub: 'Multi-Platform · 5 Targets', action: () => selectSystem('studyflow', true) },
    { group: 'Inspect Systems', title: 'Inspect Medusa Architecture', sub: "Web I've Made · Live Commerce", action: () => selectSystem('medusa', true) },
    { group: 'External & Actions', title: 'Open Medusa Live Storefront', sub: 'medusa-medusa10.vercel.app ↗', action: () => window.open('https://medusa-medusa10.vercel.app', '_blank', 'noopener,noreferrer') },
    { group: 'External & Actions', title: 'Open GitHub Profile', sub: 'github.com/SebasValero22 ↗', action: () => window.open('https://github.com/SebasValero22', '_blank', 'noopener,noreferrer') },
    { group: 'External & Actions', title: 'Copy Domain (sebas022.me)', sub: 'Clipboard', action: () => copyDomain(document.getElementById('copy-domain-status')) }
  ];

  let activeIndex = 0;
  let visibleCommands = [...COMMANDS];
  let lastFocused = null;

  function scrollToSection(selector) {
    const target = document.querySelector(selector);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function closePalette() {
    backdrop.hidden = true;
    input.value = '';
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  function openPalette() {
    lastFocused = document.activeElement;
    backdrop.hidden = false;
    activeIndex = 0;
    renderList('');
    requestAnimationFrame(() => input.focus());
  }

  function renderList(query) {
    const q = query.trim().toLowerCase();
    visibleCommands = COMMANDS.filter(
      (c) => !q || c.title.toLowerCase().includes(q) || c.sub.toLowerCase().includes(q) || c.group.toLowerCase().includes(q)
    );
    activeIndex = Math.min(activeIndex, Math.max(0, visibleCommands.length - 1));
    list.replaceChildren();

    if (!visibleCommands.length) {
      list.appendChild(el('div', 'palette-empty', `No matches for "${query}"`));
      return;
    }

    let currentGroup = '';
    visibleCommands.forEach((cmd, idx) => {
      if (cmd.group !== currentGroup) {
        currentGroup = cmd.group;
        list.appendChild(el('div', 'palette-group-label', currentGroup));
      }
      const item = el('button', `palette-item${idx === activeIndex ? ' is-active' : ''}`);
      item.type = 'button';
      item.dataset.idx = String(idx);
      item.appendChild(el('span', 'palette-item-title', cmd.title));
      item.appendChild(el('span', 'palette-item-sub', cmd.sub));
      item.addEventListener('click', () => {
        closePalette();
        cmd.action();
      });
      item.addEventListener('mousemove', () => {
        if (activeIndex !== idx) {
          activeIndex = idx;
          updateActiveHighlight();
        }
      });
      list.appendChild(item);
    });
  }

  function updateActiveHighlight() {
    list.querySelectorAll('.palette-item').forEach((item) => {
      const idx = Number(item.dataset.idx);
      item.classList.toggle('is-active', idx === activeIndex);
    });
  }

  input.addEventListener('input', () => {
    activeIndex = 0;
    renderList(input.value);
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (visibleCommands.length) {
        activeIndex = (activeIndex + 1) % visibleCommands.length;
        updateActiveHighlight();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (visibleCommands.length) {
        activeIndex = (activeIndex - 1 + visibleCommands.length) % visibleCommands.length;
        updateActiveHighlight();
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const cmd = visibleCommands[activeIndex];
      if (cmd) {
        closePalette();
        cmd.action();
      }
    }
  });

  if (trigger) trigger.addEventListener('click', openPalette);
  if (footerTrigger) footerTrigger.addEventListener('click', openPalette);

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closePalette();
  });

  document.addEventListener('keydown', (e) => {
    const tag = (document.activeElement?.tagName || '').toLowerCase();
    const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select';

    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (backdrop.hidden) openPalette();
      else closePalette();
    } else if (e.key === '/' && backdrop.hidden && !isTyping) {
      e.preventDefault();
      openPalette();
    } else if (e.key === 'Escape' && !backdrop.hidden) {
      e.preventDefault();
      closePalette();
    }
  });
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initWorks();
  initCraft();
  initArchitectureExplorer();
  initLedgerLinks();
  initClock();
  initCopyButtons();
  initMobileNav();
  initCommandPalette();
  initObservers();
});
