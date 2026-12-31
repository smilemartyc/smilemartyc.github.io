/* Apple 中国官网首页本地复刻 · 交互脚本 */
(() => {
  'use strict';

  const body = document.body;
  const menuToggle = document.querySelector('.nav-menu-toggle');
  const searchToggle = document.querySelector('.nav-search-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const searchPanel = document.getElementById('search-panel');
  const searchClose = searchPanel ? searchPanel.querySelector('.search-close') : null;
  const searchInput = document.getElementById('site-search');

  const isOpen = (panel) => Boolean(panel) && !panel.hidden;

  function syncBodyLock() {
    const hasOpenPanel = isOpen(mobileMenu) || isOpen(searchPanel);
    body.classList.toggle('panel-open', hasOpenPanel);
  }

  function closeMenu(returnFocus = false) {
    if (!mobileMenu || !menuToggle) return;

    mobileMenu.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', '打开菜单');
    syncBodyLock();

    if (returnFocus) menuToggle.focus();
  }

  function closeSearch(returnFocus = false) {
    if (!searchPanel || !searchToggle) return;

    searchPanel.hidden = true;
    searchToggle.setAttribute('aria-expanded', 'false');
    syncBodyLock();

    if (returnFocus) searchToggle.focus();
  }

  function openMenu() {
    if (!mobileMenu || !menuToggle) return;

    closeSearch();
    mobileMenu.hidden = false;
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', '关闭菜单');
    syncBodyLock();
  }

  function openSearch() {
    if (!searchPanel || !searchToggle) return;

    closeMenu();
    searchPanel.hidden = false;
    searchToggle.setAttribute('aria-expanded', 'true');
    syncBodyLock();

    if (searchInput) {
      window.setTimeout(() => searchInput.focus(), 40);
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      if (isOpen(mobileMenu)) {
        closeMenu(true);
      } else {
        openMenu();
      }
    });
  }

  if (searchToggle) {
    searchToggle.addEventListener('click', () => {
      if (isOpen(searchPanel)) {
        closeSearch(true);
      } else {
        openSearch();
      }
    });
  }

  if (searchClose) {
    searchClose.addEventListener('click', () => closeSearch(true));
  }

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;

    if (isOpen(searchPanel)) {
      event.preventDefault();
      closeSearch(true);
    } else if (isOpen(mobileMenu)) {
      event.preventDefault();
      closeMenu(true);
    }
  });

  // 从手机宽度拉宽到桌面宽度时，收起移动菜单，避免遮罩残留。
  const desktopQuery = window.matchMedia('(min-width: 834px)');
  const handleDesktopChange = (event) => {
    if (event.matches) closeMenu();
  };

  if (typeof desktopQuery.addEventListener === 'function') {
    desktopQuery.addEventListener('change', handleDesktopChange);
  } else {
    desktopQuery.addListener(handleDesktopChange);
  }

  // 页脚目录：桌面端默认展开，手机端默认收起为可点击的折叠项。
  const footerGroups = Array.from(document.querySelectorAll('.footer-group'));
  const mobileFooterQuery = window.matchMedia('(max-width: 833px)');

  function syncFooterGroups(event) {
    const isMobile = event ? event.matches : mobileFooterQuery.matches;
    footerGroups.forEach((group) => {
      group.open = !isMobile;
    });
  }

  syncFooterGroups();

  if (typeof mobileFooterQuery.addEventListener === 'function') {
    mobileFooterQuery.addEventListener('change', syncFooterGroups);
  } else {
    mobileFooterQuery.addListener(syncFooterGroups);
  }
})();
