/* ==========================================================================
   The Virtual Queue — Global UI & Shared Feed Utilities
   ========================================================================== */

(function () {
  const THEME_KEY = 'vq-theme';

  const DISNEY_CATS = [
    'disney',
    'epcot',
    'animal kingdom',
    'hollywood studios',
    'magic kingdom',
    'disneyland',
    'disney resorts',
    'disney cruise'
  ];

  const UNIVERSAL_CATS = [
    'universal',
    'halloween horror nights',
    'hhn',
    'islands of adventure',
    'epic universe',
    'universal studios florida',
    'universal resorts',
    'universal orlando',
    'universal hollywood'
  ];

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  const OTHER_CATS = [
    'other',
    'adventureland',
    'six flags',
    'sea world',
    'seaworld',
    'busch gardens',
    'legoland',
    'cedar',
    'otherland',
    'other resorts'
  ];

  function categorySlug(category) {
    if (!category) return 'default';
    const c = String(category).trim().toLowerCase();
    if (DISNEY_CATS.some((k) => c.includes(k))) return 'disney';
    if (UNIVERSAL_CATS.some((k) => c.includes(k))) return 'universal';
    if (OTHER_CATS.some((k) => c.includes(k))) return 'other';
    return 'default';
  }

  function formatDate(dateStr, style = 'short') {
    if (!dateStr) return 'Recent';
    const d = new Date(dateStr);
    if (Number.isNaN(d.getTime())) return 'Recent';
    return d.toLocaleDateString('en-US', {
      month: style === 'long' ? 'long' : 'short',
      day: 'numeric',
      year: 'numeric'
    });
  }

  function cleanExcerpt(text, maxLen = 165) {
    if (!text) return '';
    const cleaned = String(text).replace(/\s+/g, ' ').trim();
    if (cleaned.length <= maxLen) return cleaned;
    const cut = cleaned.slice(0, maxLen);
    const lastSpace = cut.lastIndexOf(' ');
    return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).replace(/[.,;:\-\s]+$/, '')}…`;
  }

  function readingTime(text) {
    if (!text) return '1 min read';
    const words = String(text).trim().split(/\s+/).filter(Boolean).length;
    const mins = Math.max(1, Math.round(words / 220));
    return `${mins} min read`;
  }

  function getPreferredTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (_) {}
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const toggle = document.getElementById('theme-toggle');
    if (toggle) {
      const isDark = theme === 'dark';
      toggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      toggle.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      toggle.setAttribute('aria-pressed', String(isDark));
    }
  }

  function initThemeToggle() {
    applyTheme(getPreferredTheme());
    const toggle = document.getElementById('theme-toggle');
    if (!toggle) return;
    toggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (_) {}
      applyTheme(next);
    });
  }

  function loadFooter() {
    const footer = document.querySelector('footer');
    if (!footer) return;
    const year = new Date().getFullYear();
    footer.innerHTML = `
      <div class="footer-inner">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="/" aria-label="The Virtual Queue Home">
              <img src="/vq-logo-nav.png" alt="The Virtual Queue" loading="lazy">
            </a>
            <p class="footer-tagline">Fast, accurate, fluff-free theme park news covering Disney, Universal, and parks around the world.</p>
            <div class="footer-social">
              <a href="https://instagram.com/thevirtualqueue" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none"/></svg>
              </a>
              <a href="https://facebook.com/thevirtualqueue" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="https://youtube.com/@thevirtualqueue" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none"/></svg>
              </a>
              <a href="https://bsky.app/profile/thevirtualqueue.bsky.social" target="_blank" rel="noopener noreferrer" aria-label="Bluesky">
                <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.378 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.039.415-.056-.138.022-.276.04-.415.056-3.912.58-7.387 2.005-2.83 7.078 5.013 5.19 6.87-1.113 7.823-4.308.953 3.195 2.05 9.271 7.733 4.308 4.267-4.308 1.172-6.498-2.74-7.078a8.741 8.741 0 0 1-.415-.056c.14.017.279.036.415.056 2.67.297 5.568-.628 6.383-3.364.246-.828.624-5.79.624-6.478 0-.69-.139-1.861-.902-2.204-.659-.299-1.664-.62-4.3 1.24C16.046 4.748 13.087 8.687 12 10.8z"/></svg>
              </a>
            </div>
          </div>

          <div class="footer-col">
            <h3>Coverage</h3>
            <div class="footer-links">
              <a href="/">Latest News</a>
              <a href="/disney">Disney Parks</a>
              <a href="/universal">Universal Parks</a>
              <a href="/other">Other Parks</a>
            </div>
          </div>

          <div class="footer-col">
            <h3>Site</h3>
            <div class="footer-links">
              <a href="/about">About Us</a>
              <a href="/contact">Contact &amp; Tips</a>
              <a href="/feed.xml">RSS Feed</a>
              <a href="/legal">Privacy &amp; Terms</a>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <span>&copy; ${year} The Virtual Queue. All rights reserved.</span>
          <span>Independent fan news — not affiliated with Disney, Universal, or any park operator.</span>
        </div>
      </div>
    `;
  }

  function initSiteNav() {
    const nav = document.querySelector('nav');
    if (nav) {
      const onScroll = () => nav.classList.toggle('nav-scrolled', window.scrollY > 8);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    const btn = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    if (btn && mobileMenu) {
      const closeMenu = () => {
        btn.classList.remove('open');
        mobileMenu.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      };

      btn.setAttribute('aria-expanded', 'false');
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = btn.classList.toggle('open');
        mobileMenu.classList.toggle('open', isOpen);
        btn.setAttribute('aria-expanded', String(isOpen));
      });

      mobileMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));

      document.addEventListener('click', (e) => {
        if (mobileMenu.classList.contains('open') && !mobileMenu.contains(e.target) && !btn.contains(e.target)) {
          closeMenu();
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('open')) closeMenu();
      });
    }

    const searchToggle = document.getElementById('search-toggle');
    const searchBox = document.querySelector('.search-box');
    const searchInput = document.getElementById('site-search');
    const clearBtn = document.getElementById('search-clear');

    if (searchToggle && searchBox && searchInput) {
      const updateClearBtn = () => {
        if (clearBtn) clearBtn.classList.toggle('visible', searchInput.value.trim().length > 0);
      };

      searchToggle.addEventListener('click', () => {
        if (!searchBox.classList.contains('active')) {
          searchBox.classList.add('active');
          setTimeout(() => searchInput.focus(), 40);
        } else if (searchInput.value.trim() && !document.getElementById('article-container')) {
          window.location.href = `/?q=${encodeURIComponent(searchInput.value.trim())}`;
        } else {
          searchBox.classList.remove('active');
        }
      });

      searchInput.addEventListener('input', updateClearBtn);

      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          if (searchInput.value) {
            searchInput.value = '';
            searchInput.dispatchEvent(new Event('input', { bubbles: true }));
          } else {
            searchBox.classList.remove('active');
          }
        } else if (e.key === 'Enter' && !document.getElementById('article-container')) {
          const term = searchInput.value.trim();
          if (term) window.location.href = `/?q=${encodeURIComponent(term)}`;
        }
      });

      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          searchInput.value = '';
          updateClearBtn();
          searchInput.dispatchEvent(new Event('input', { bubbles: true }));
          searchInput.focus();
        });
      }
    }

    // Mobile search redirect on non-feed pages
    const mobileSearch = document.getElementById('mobile-search');
    if (mobileSearch && !document.getElementById('article-container')) {
      mobileSearch.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const term = mobileSearch.value.trim();
          if (term) window.location.href = `/?q=${encodeURIComponent(term)}`;
        }
      });
    }
  }

  function renderSkeleton() {
    const heroCont = document.getElementById('hero-container');
    const cardCont = document.getElementById('article-container');
    const moreSection = document.getElementById('more-stories-section');
    if (moreSection) moreSection.classList.add('is-empty');

    if (heroCont) {
      heroCont.innerHTML = `
        <div class="skeleton-hero" aria-hidden="true">
          <div class="skeleton-block skeleton-hero-media"></div>
          <div class="skeleton-hero-body">
            <div class="skeleton-block sk-tag"></div>
            <div class="skeleton-block sk-title-lg"></div>
            <div class="skeleton-block sk-title-md"></div>
            <div class="skeleton-block sk-line"></div>
            <div class="skeleton-block sk-line-short"></div>
          </div>
        </div>
      `;
    }
    if (cardCont) {
      cardCont.innerHTML = [1, 2, 3]
        .map(
          () => `
          <div class="skeleton-card" aria-hidden="true">
            <div class="skeleton-block skeleton-card-media"></div>
            <div class="skeleton-card-body">
              <div class="skeleton-block sk-tag"></div>
              <div class="skeleton-block sk-title-sm"></div>
              <div class="skeleton-block sk-line"></div>
              <div class="skeleton-block sk-line-short"></div>
            </div>
          </div>`
        )
        .join('');
    }
  }

  function renderCardHtml(a) {
    const cat = a.category || 'News';
    const catAttr = categorySlug(cat);
    const imgSrc = escapeHtml(a.image || '/VQNewLOGO.png');
    const title = escapeHtml(a.title || 'Untitled Story');
    const excerpt = escapeHtml(cleanExcerpt(a.excerpt, 130));
    const id = encodeURIComponent(a.id || '');
    return `
      <a href="/article?id=${id}" class="featured-card">
        <div class="featured-card-media">
          <img src="${imgSrc}" alt="${title}" class="featured-card-img" loading="lazy" onerror="this.src='/vq-logo-nav.png';this.style.objectFit='contain';this.style.padding='24px';">
        </div>
        <div class="featured-card-body">
          <span class="featured-card-tag" data-cat="${catAttr}">${escapeHtml(cat)}</span>
          <h3>${title}</h3>
          ${excerpt ? `<p>${excerpt}</p>` : ''}
          <div class="featured-card-meta">
            <span class="featured-card-date">${formatDate(a.date)}</span>
            <span class="read-arrow" aria-hidden="true">Read &rarr;</span>
          </div>
        </div>
      </a>`;
  }

  function renderFeed(articles, emptyMsg) {
    const heroCont = document.getElementById('hero-container');
    const cardCont = document.getElementById('article-container');
    const listCont = document.getElementById('more-stories-container');
    const moreSection = document.getElementById('more-stories-section');

    if (heroCont) heroCont.innerHTML = '';
    if (cardCont) cardCont.innerHTML = '';
    if (listCont) listCont.innerHTML = '';

    if (!articles || articles.length === 0) {
      if (moreSection) moreSection.classList.add('is-empty');
      if (cardCont) {
        cardCont.innerHTML = `
          <div class="empty-state">
            <div class="empty-state-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </div>
            <h3>Nothing in the queue</h3>
            <p>${escapeHtml(emptyMsg || 'No stories found. Check back soon for fresh park updates!')}</p>
          </div>`;
      }
      return;
    }

    const [first, ...rest] = articles;
    if (heroCont && first) {
      const cat = first.category || 'News';
      const catAttr = categorySlug(cat);
      const imgSrc = escapeHtml(first.image || '/VQNewLOGO.png');
      const title = escapeHtml(first.title || 'Untitled Story');
      const excerpt = escapeHtml(cleanExcerpt(first.excerpt, 190));
      const id = encodeURIComponent(first.id || '');
      heroCont.innerHTML = `
        <a href="/article?id=${id}" class="hero-card">
          <div class="hero-media">
            <img src="${imgSrc}" alt="${title}" class="hero-img" onerror="this.src='/vq-logo-nav.png';this.style.objectFit='contain';this.style.padding='36px';">
            <span class="hero-latest-badge">Latest</span>
          </div>
          <div class="hero-body">
            <span class="featured-card-tag" data-cat="${catAttr}">${escapeHtml(cat)}</span>
            <h2>${title}</h2>
            ${excerpt ? `<p class="hero-excerpt">${excerpt}</p>` : ''}
            <div class="hero-footer">
              <span class="featured-card-date">${formatDate(first.date)}</span>
              <span class="hero-cta">Read Story <span aria-hidden="true">&rarr;</span></span>
            </div>
          </div>
        </a>`;
    }

    if (cardCont) {
      const featured = rest.slice(0, 3);
      cardCont.innerHTML = featured.map(renderCardHtml).join('');
      cardCont.style.display = featured.length ? '' : 'none';
    }

    const extras = rest.slice(3);
    if (moreSection) moreSection.classList.toggle('is-empty', extras.length === 0);
    if (listCont && extras.length > 0) {
      listCont.innerHTML = extras
        .map((a) => {
          const cat = a.category || 'News';
          const catAttr = categorySlug(cat);
          const imgSrc = escapeHtml(a.image || '/VQNewLOGO.png');
          const title = escapeHtml(a.title || 'Untitled Story');
          const excerpt = escapeHtml(cleanExcerpt(a.excerpt, 150));
          const id = encodeURIComponent(a.id || '');
          return `
            <a href="/article?id=${id}" class="article-list-item">
              <div class="article-list-thumb">
                <img src="${imgSrc}" alt="${title}" loading="lazy" onerror="this.src='/vq-logo-nav.png';this.style.objectFit='contain';this.style.padding='16px';">
              </div>
              <div class="article-list-body">
                <div class="article-list-top">
                  <span class="featured-card-tag" data-cat="${catAttr}">${escapeHtml(cat)}</span>
                  <span class="featured-card-date">${formatDate(a.date)}</span>
                </div>
                <div class="article-list-title">${title}</div>
                ${excerpt ? `<div class="article-list-excerpt">${excerpt}</div>` : ''}
              </div>
            </a>`;
        })
        .join('');
    }
  }

  function attachSearch(getArticles) {
    const searchInput = document.getElementById('site-search');
    const mobileSearch = document.getElementById('mobile-search');
    const searchBox = document.querySelector('.search-box');
    const clearBtn = document.getElementById('search-clear');
    const statusEl = document.getElementById('search-status');

    function applyFilter(rawTerm) {
      const term = (rawTerm || '').trim();
      const lower = term.toLowerCase();
      const master = getArticles() || [];

      if (searchInput && searchInput.value !== rawTerm) searchInput.value = rawTerm;
      if (mobileSearch && mobileSearch.value !== rawTerm) mobileSearch.value = rawTerm;
      if (clearBtn) clearBtn.classList.toggle('visible', term.length > 0);

      if (!term) {
        if (statusEl) {
          statusEl.classList.remove('visible');
          statusEl.innerHTML = '';
        }
        renderFeed(master);
        return;
      }

      const filtered = master.filter(
        (a) =>
          (a.title && a.title.toLowerCase().includes(lower)) ||
          (a.category && a.category.toLowerCase().includes(lower)) ||
          (a.excerpt && a.excerpt.toLowerCase().includes(lower))
      );

      if (statusEl) {
        const countText = filtered.length === 1 ? '1 story' : `${filtered.length} stories`;
        statusEl.innerHTML = `<span>Showing <strong>${countText}</strong> for &ldquo;${escapeHtml(term)}&rdquo;</span><button type="button" id="search-status-clear">Clear search</button>`;
        statusEl.classList.add('visible');
        statusEl.querySelector('#search-status-clear')?.addEventListener('click', () => {
          applyFilter('');
          if (searchInput) searchInput.focus();
        });
      }

      renderFeed(filtered, `No stories matched "${term}". Try a different park or keyword.`);
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => applyFilter(e.target.value));
    }
    if (mobileSearch) {
      mobileSearch.addEventListener('input', (e) => applyFilter(e.target.value));
    }

    // Apply ?q= query string if redirected from another page
    const urlQ = new URLSearchParams(window.location.search).get('q');
    if (urlQ) {
      if (searchBox) searchBox.classList.add('active');
      applyFilter(urlQ);
    }

    return applyFilter;
  }

  function initReadingProgress() {
    const bar = document.getElementById('reading-progress');
    if (!bar) return;
    const update = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const max = doc.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (scrollTop / max) * 100)) : 0;
      bar.style.width = `${pct}%`;
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
  }

  window.VQ = {
    escapeHtml,
    categorySlug,
    formatDate,
    cleanExcerpt,
    readingTime,
    renderSkeleton,
    renderCardHtml,
    renderFeed,
    attachSearch,
    initReadingProgress
  };

  function initGlobalUi() {
    initThemeToggle();
    loadFooter();
    initSiteNav();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGlobalUi);
  } else {
    initGlobalUi();
  }
})();
