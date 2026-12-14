const links = document.querySelectorAll('.paper-figure > a');
if (links.length) {
  const dialog = document.createElement('dialog');
  dialog.id = 'figure-view';
  dialog.innerHTML = '<form method="dialog"><button>Close image</button></form><img alt="Original research figure">';
  document.body.append(dialog);
  links.forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    dialog.querySelector('img').src = link.querySelector('img').src;
    dialog.querySelector('img').alt = link.querySelector('img').alt;
    dialog.showModal();
  }));
}

const navTabs = Array.from(document.querySelectorAll('.section-nav a[data-tab]'));
const tabPanels = Array.from(document.querySelectorAll('main > section.tab-panel'));

if (navTabs.length && tabPanels.length) {
  const panelIds = new Set(tabPanels.map(panel => panel.id));
  const legacyHashMap = {
    'publications': 'publication',
    'other-results': 'publication',
    'selected-publications': 'research'
  };

  function resolveTabForHash(rawHash) {
    const id = (rawHash || '').replace(/^#/, '');
    if (!id) return { tabId: 'about', targetEl: null };
    if (panelIds.has(id)) return { tabId: id, targetEl: null };
    if (legacyHashMap[id]) return { tabId: legacyHashMap[id], targetEl: null };
    const targetEl = document.getElementById(id);
    if (targetEl) {
      const parentPanel = targetEl.closest('section.tab-panel');
      if (parentPanel && panelIds.has(parentPanel.id)) {
        return { tabId: parentPanel.id, targetEl };
      }
    }
    return { tabId: 'about', targetEl: null };
  }

  function activateTab(tabId, { pushHistory = false, targetEl = null, scrollTop = false } = {}) {
    const validId = panelIds.has(tabId) ? tabId : 'about';

    navTabs.forEach(tab => {
      const active = tab.dataset.tab === validId;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    tabPanels.forEach(panel => {
      const active = panel.id === validId;
      panel.hidden = !active;
      panel.classList.toggle('is-active', active);
    });

    if (pushHistory) {
      const nextHash = targetEl ? `#${targetEl.id}` : `#${validId}`;
      if (window.location.hash !== nextHash) {
        history.pushState(null, '', nextHash);
      }
    }

    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (scrollTop) {
      const nav = document.querySelector('.section-nav');
      if (nav) {
        const navTop = nav.getBoundingClientRect().top + window.scrollY;
        if (window.scrollY > navTop) {
          window.scrollTo({ top: navTop, behavior: 'smooth' });
        }
      }
    }
  }

  navTabs.forEach(tab => {
    tab.addEventListener('click', event => {
      event.preventDefault();
      activateTab(tab.dataset.tab, { pushHistory: true, scrollTop: true });
    });
  });

  document.addEventListener('click', event => {
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor || anchor.matches('.section-nav a[data-tab]')) return;

    const explicitTab = anchor.dataset.tabTarget;
    if (explicitTab && panelIds.has(explicitTab)) {
      event.preventDefault();
      activateTab(explicitTab, { pushHistory: true, scrollTop: true });
      return;
    }

    const href = anchor.getAttribute('href');
    if (!href || href === '#top' || href === '#main') return;

    const id = href.slice(1);
    if (panelIds.has(id) || legacyHashMap[id]) {
      event.preventDefault();
      const { tabId } = resolveTabForHash(href);
      activateTab(tabId, { pushHistory: true, scrollTop: true });
      return;
    }

    const targetEl = document.getElementById(id);
    if (targetEl) {
      const parentPanel = targetEl.closest('section.tab-panel');
      if (parentPanel && panelIds.has(parentPanel.id)) {
        event.preventDefault();
        activateTab(parentPanel.id, { pushHistory: true, targetEl });
      }
    }
  });

  function syncFromHash() {
    const { tabId, targetEl } = resolveTabForHash(window.location.hash);
    activateTab(tabId, { pushHistory: false, targetEl });
  }

  window.addEventListener('hashchange', syncFromHash);
  window.addEventListener('popstate', syncFromHash);
  syncFromHash();
}
