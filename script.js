/* ==========================================================================
   SHAHAN EP. — Portfolio Interactions (Bootstrap 5 + Vanilla JS)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const config = window.PORTFOLIO_CONFIG || {
    OWNER_PROJECTS: [],
    CATEGORY_SHOWCASE_SLOTS: [],
    EXPERIENCE_TIMELINE: []
  };

  let activeCategory = 'All';
  const localUploadedProjects = [];

  const getAllProjects = () => [...config.OWNER_PROJECTS, ...localUploadedProjects];

  // ------------------------------------------------------------------------
  // 1. Sticky Header & Bootstrap ScrollSpy Refresh
  // ------------------------------------------------------------------------
  const header = document.querySelector('.site-header');
  const onScroll = () => {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 36);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (window.bootstrap && window.bootstrap.ScrollSpy) {
    new window.bootstrap.ScrollSpy(document.body, {
      target: '#mainNavbar',
      offset: 110
    });
  }

  // ------------------------------------------------------------------------
  // 2. Kinetic Hero Word Animation
  // ------------------------------------------------------------------------
  const kineticWordEl = document.getElementById('kineticWord');
  const words = ['Experiences.', 'Visual Stories.', 'Bold Identities.', 'Artworks.'];
  let wordIndex = 0;

  if (kineticWordEl && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(() => {
      kineticWordEl.classList.add('is-changing');
      setTimeout(() => {
        wordIndex = (wordIndex + 1) % words.length;
        kineticWordEl.textContent = words[wordIndex];
        kineticWordEl.classList.remove('is-changing');
      }, 320);
    }, 3200);
  }

  // ------------------------------------------------------------------------
  // 3. Scroll Reveal Observer
  // ------------------------------------------------------------------------
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  document.querySelectorAll('.reveal:not(.visible)').forEach((el) => {
    revealObserver.observe(el);
  });

  // ------------------------------------------------------------------------
  // 4. Portrait Auto-Detection & Live Local Preview (Hero & About)
  // ------------------------------------------------------------------------
  const portraitInput = document.getElementById('portraitFileInput');
  const heroPortraitImg = document.getElementById('heroPortraitImg');
  const heroPortraitFallback = document.getElementById('heroPortraitFallback');
  const aboutPortraitImg = document.getElementById('aboutPortraitImg');
  const aboutGraphicFallback = document.getElementById('aboutGraphicFallback');

  const syncPortraitPair = (imgEl, fallbackEl) => {
    if (!imgEl || !fallbackEl) return;
    const showReal = () => {
      imgEl.style.display = 'block';
      fallbackEl.style.display = 'none';
    };
    if (imgEl.complete && imgEl.naturalWidth > 0) {
      showReal();
    } else {
      imgEl.addEventListener('load', showReal, { once: true });
    }
  };

  syncPortraitPair(heroPortraitImg, heroPortraitFallback);
  syncPortraitPair(aboutPortraitImg, aboutGraphicFallback);

  if (portraitInput) {
    portraitInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const objectUrl = URL.createObjectURL(file);

      if (heroPortraitImg && heroPortraitFallback) {
        heroPortraitImg.src = objectUrl;
        heroPortraitImg.style.display = 'block';
        heroPortraitFallback.style.display = 'none';
      }
      if (aboutPortraitImg && aboutGraphicFallback) {
        aboutPortraitImg.src = objectUrl;
        aboutPortraitImg.style.display = 'block';
        aboutGraphicFallback.style.display = 'none';
      }
    });
  }

  // ------------------------------------------------------------------------
  // 5. Bootstrap Modal Lightbox
  // ------------------------------------------------------------------------
  const lightboxEl = document.getElementById('lightboxModal');
  const lightboxMedia = document.getElementById('lightboxMedia');
  const lightboxCategory = document.getElementById('lightboxCategory');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const bsLightboxModal =
    lightboxEl && window.bootstrap && window.bootstrap.Modal
      ? new window.bootstrap.Modal(lightboxEl)
      : null;

  if (lightboxEl) {
    lightboxEl.addEventListener('hidden.bs.modal', () => {
      if (lightboxMedia) lightboxMedia.innerHTML = '';
    });
  }

  const openLightbox = (project, isVideo) => {
    if (!lightboxEl || !bsLightboxModal) return;
    lightboxMedia.innerHTML = isVideo
      ? `<video src="${project.image}" controls autoplay playsinline></video>`
      : `<img src="${project.image}" alt="${escapeHtml(project.title)}" />`;
    lightboxCategory.textContent = project.category;
    lightboxTitle.textContent = project.title;
    lightboxDesc.textContent = project.description || '';
    bsLightboxModal.show();
  };

  // ------------------------------------------------------------------------
  // 6. Portfolio Rendering & Category Filtering (Bootstrap .col-md-6 Cards)
  // ------------------------------------------------------------------------
  const portfolioGrid = document.getElementById('portfolioGrid');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const ownerNoticeBanner = document.getElementById('ownerNoticeBanner');

  const renderPortfolio = () => {
    if (!portfolioGrid) return;
    const allRealProjects = getAllProjects();
    const hasRealProjects = allRealProjects.length > 0;

    if (ownerNoticeBanner) {
      ownerNoticeBanner.classList.toggle('d-none', hasRealProjects);
    }

    portfolioGrid.innerHTML = '';

    if (hasRealProjects) {
      const filtered =
        activeCategory === 'All'
          ? allRealProjects
          : allRealProjects.filter((p) => p.category === activeCategory);

      if (filtered.length === 0) {
        portfolioGrid.innerHTML = `
          <div class="col-12">
            <div class="owner-notice-banner d-flex align-items-center gap-3">
              <div class="owner-notice-icon">✦</div>
              <div class="owner-notice-copy">
                <strong>No works assigned to "${escapeHtml(activeCategory)}" yet</strong>
                <p class="mb-0">Add projects under this category in <code>portfolio-data.js</code> or upload files via Load Owner Images.</p>
              </div>
            </div>
          </div>
        `;
        return;
      }

      filtered.forEach((project) => {
        const col = document.createElement('div');
        col.className = 'col-md-6';

        const card = document.createElement('article');
        card.className = 'project-card h-100 reveal visible';
        const isVideo = project.isVideo || (project.image && /\.(mp4|webm|mov)$/i.test(project.image));

        card.innerHTML = `
          <div class="project-thumb">
            ${
              isVideo
                ? `<video src="${project.image}" muted playsinline loop preload="metadata"></video>`
                : `<img src="${project.image}" alt="${escapeHtml(project.title)} — ${escapeHtml(project.category)}" loading="lazy" />`
            }
            <span class="project-overlay-pill">${escapeHtml(project.year || 'OWNER WORK')}</span>
          </div>
          <div class="project-meta">
            <div>
              <span class="project-cat-label">${escapeHtml(project.category)}</span>
              <h3>${escapeHtml(project.title)}</h3>
              ${project.description ? `<p>${escapeHtml(project.description)}</p>` : ''}
            </div>
            <span class="project-arrow" aria-hidden="true">↗</span>
          </div>
        `;

        card.addEventListener('click', () => openLightbox(project, isVideo));
        col.appendChild(card);
        portfolioGrid.appendChild(col);
      });
    } else {
      const slots =
        activeCategory === 'All'
          ? config.CATEGORY_SHOWCASE_SLOTS
          : config.CATEGORY_SHOWCASE_SLOTS.filter((s) => s.category === activeCategory);

      slots.forEach((slot) => {
        const col = document.createElement('div');
        col.className = 'col-md-6';

        const card = document.createElement('article');
        card.className = 'project-card h-100 reveal visible';
        card.innerHTML = `
          <div class="project-thumb">
            <div class="slot-artwork-visual">
              <div class="slot-top-row">
                <span>${escapeHtml(slot.code)}</span>
                <span>AWAITING OWNER ASSET</span>
              </div>
              <div class="slot-center-mark">${escapeHtml(slot.headline)}</div>
              <div class="slot-bottom-hint">Drop artwork at <code>${escapeHtml(slot.suggestedPath)}</code></div>
            </div>
            <span class="project-overlay-pill">CATEGORY SLOT</span>
          </div>
          <div class="project-meta">
            <div>
              <span class="project-cat-label">${escapeHtml(slot.category)}</span>
              <h3>${escapeHtml(slot.headline)}</h3>
              <p>${escapeHtml(slot.subtitle)}</p>
            </div>
            <span class="project-arrow" aria-hidden="true">+</span>
          </div>
        `;

        card.addEventListener('click', () => {
          const fileInput = document.getElementById('projectFilesInput');
          if (fileInput) {
            fileInput.dataset.targetCategory = slot.category;
            fileInput.click();
          }
        });
        col.appendChild(card);
        portfolioGrid.appendChild(col);
      });
    }
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.category;
      filterButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });
      renderPortfolio();
    });
  });

  // Local Owner Artwork Loader
  const projectFilesInput = document.getElementById('projectFilesInput');
  if (projectFilesInput) {
    projectFilesInput.addEventListener('change', (e) => {
      const files = Array.from(e.target.files || []);
      if (!files.length) return;

      const targetCategory =
        projectFilesInput.dataset.targetCategory ||
        (activeCategory !== 'All' ? activeCategory : 'Event Posters');

      files.forEach((file) => {
        const url = URL.createObjectURL(file);
        const cleanTitle = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ');
        localUploadedProjects.push({
          id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          title: cleanTitle,
          category: targetCategory,
          image: url,
          isVideo: file.type.startsWith('video/'),
          year: 'OWNER PREVIEW',
          description: 'Loaded from local device for live gallery preview.'
        });
      });

      delete projectFilesInput.dataset.targetCategory;
      renderPortfolio();
    });
  }

  renderPortfolio();

  // ------------------------------------------------------------------------
  // 7. Experience Timeline Rendering
  // ------------------------------------------------------------------------
  const timelineContainer = document.getElementById('experienceTimeline');
  if (timelineContainer && Array.isArray(config.EXPERIENCE_TIMELINE)) {
    timelineContainer.innerHTML = config.EXPERIENCE_TIMELINE.map(
      (item) => `
      <article class="timeline-item reveal visible">
        <span class="timeline-node" aria-hidden="true"></span>
        <div class="timeline-top">
          <span class="timeline-period">${escapeHtml(item.period)}</span>
          <span class="timeline-status">${escapeHtml(item.status)}</span>
        </div>
        <h3>${escapeHtml(item.role)}</h3>
        <p class="timeline-org">${escapeHtml(item.organization)}</p>
        <p class="timeline-desc">${escapeHtml(item.description)}</p>
      </article>
    `
    ).join('');
  }

  // ------------------------------------------------------------------------
  // 8. Services -> Preselect Contact Service
  // ------------------------------------------------------------------------
  const serviceSelect = document.getElementById('serviceSelect');
  document.querySelectorAll('.service-inquire').forEach((link) => {
    link.addEventListener('click', () => {
      const selectedService = link.dataset.service;
      if (serviceSelect && selectedService) {
        serviceSelect.value = selectedService;
      }
    });
  });

  // ------------------------------------------------------------------------
  // 9. Copy-to-Clipboard & Bootstrap Validated Contact Form
  // ------------------------------------------------------------------------
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        const orig = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(() => {
          btn.textContent = orig;
        }, 1600);
      } catch {
        btn.textContent = 'Ready';
      }
    });
  });

  const inquiryForm = document.getElementById('inquiryForm');
  const formFeedback = document.getElementById('formFeedback');
  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      inquiryForm.classList.add('was-validated');

      if (!inquiryForm.checkValidity()) {
        formFeedback.textContent = 'Please complete all required fields.';
        return;
      }

      const name = document.getElementById('senderName').value.trim();
      const email = document.getElementById('senderEmail').value.trim();
      const service = serviceSelect ? serviceSelect.value : 'Creative Inquiry';
      const message = document.getElementById('projectMessage').value.trim();

      const subject = encodeURIComponent(`[Portfolio Inquiry] ${service} — from ${name}`);
      const body = encodeURIComponent(
        `Hi Shahan EP,\n\nName: ${name}\nEmail: ${email}\nService: ${service}\n\nProject Details:\n${message}\n`
      );
      window.location.href = `mailto:shahanw@777gmail.com?subject=${subject}&body=${body}`;
      formFeedback.textContent = 'Opening your email client with the pre-filled brief...';
    });
  }

  // Footer Current Year
  const yearNowEl = document.getElementById('yearNow');
  if (yearNowEl) {
    yearNowEl.textContent = String(new Date().getFullYear());
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
});
