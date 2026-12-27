import {
  USER_PROFILE,
  MILESTONES,
  CONTINUE_COURSE,
  POPULAR_COURSES,
  EXTRA_COURSES,
  PROGRAMS,
  RESOURCES,
  COMMUNITY_POSTS,
  NOTIFICATIONS,
} from './data.js';

const ALL_COURSES = [...POPULAR_COURSES, ...EXTRA_COURSES];
const DONUT_CIRCUMFERENCE = 2 * Math.PI * 47; // r=47 => ~295.31

const state = {
  activeView: 'home',
  courseFilter: 'All',
  enrolledIds: new Set(['python-for-developers']),
  notifications: NOTIFICATIONS.map((n) => ({ ...n })),
  continueCourse: {
    ...CONTINUE_COURSE,
    chapters: CONTINUE_COURSE.chapters.map((c) => ({ ...c })),
  },
  weeklyGoalPct: USER_PROFILE.weeklyGoalPct,
  stats: { ...USER_PROFILE.stats },
  selectedMilestone: null,
};

// ============================================================================
// Crisp SVG Icon Helpers
// ============================================================================

function getCourseIconSvg(icon) {
  switch (icon) {
    case 'code':
      return `
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="8 7 3 12 8 17"></polyline>
          <polyline points="16 7 21 12 16 17"></polyline>
          <line x1="14" y1="5" x2="10" y2="19"></line>
        </svg>`;
    case 'shield':
      return `
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 3l7.5 3v6c0 4.6-3.2 7.8-7.5 9-4.3-1.2-7.5-4.4-7.5-9V6L12 3z"></path>
        </svg>`;
    case 'cpu':
      return `
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="6" y="6" width="12" height="12" rx="2"></rect>
          <rect x="9.5" y="9.5" width="5" height="5" rx="0.8"></rect>
          <line x1="9" y1="2" x2="9" y2="6"></line>
          <line x1="15" y1="2" x2="15" y2="6"></line>
          <line x1="9" y1="18" x2="9" y2="22"></line>
          <line x1="15" y1="18" x2="15" y2="22"></line>
          <line x1="2" y1="9" x2="6" y2="9"></line>
          <line x1="2" y1="15" x2="6" y2="15"></line>
          <line x1="18" y1="9" x2="22" y2="9"></line>
          <line x1="18" y1="15" x2="22" y2="15"></line>
        </svg>`;
    case 'pen':
      return `
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 19l7-7 3 3-7 7-3-3z" opacity="0"></path>
          <path d="M12 3L5.5 14.2L9.2 19.5H14.8L18.5 14.2L12 3Z"></path>
          <line x1="12" y1="3" x2="12" y2="12.5"></line>
          <circle cx="12" cy="13.5" r="1.5" fill="currentColor"></circle>
        </svg>`;
    default:
      return '';
  }
}

function getArrowRightSvg() {
  return `
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <polyline points="12 5 19 12 12 19"></polyline>
    </svg>`;
}

// ============================================================================
// Renderers
// ============================================================================

function createCourseCardHtml(course) {
  const tagsLine = course.tags.join(' &nbsp;·&nbsp; ');
  return `
    <article class="course-card" data-course-id="${course.id}" data-accent="${course.accent}" tabindex="0" role="button" aria-label="Open ${course.title}">
      <div class="course-card-top">
        <div class="course-badge accent-${course.accent}">
          ${getCourseIconSvg(course.icon)}
        </div>
        <h3 class="course-title">${course.title}</h3>
        <p class="course-tags">${tagsLine}</p>
      </div>
      <div class="course-card-footer">
        <span class="course-meta">${course.lessons} Lessons &nbsp;·&nbsp; ${course.level}</span>
        <span class="course-arrow-btn" aria-hidden="true">
          ${getArrowRightSvg()}
        </span>
      </div>
    </article>
  `;
}

function renderPopularCourses() {
  const grid = document.getElementById('popularCoursesGrid');
  if (!grid) return;
  grid.innerHTML = POPULAR_COURSES.map(createCourseCardHtml).join('');
  bindCourseCardEvents(grid);
}

function renderCatalogCourses() {
  const grid = document.getElementById('catalogCoursesGrid');
  if (!grid) return;
  const filtered =
    state.courseFilter === 'All'
      ? ALL_COURSES
      : ALL_COURSES.filter((c) => c.category === state.courseFilter);
  grid.innerHTML = filtered.map(createCourseCardHtml).join('');
  bindCourseCardEvents(grid);
}

function renderPrograms() {
  const grid = document.getElementById('programsGrid');
  if (!grid) return;
  grid.innerHTML = PROGRAMS.map(
    (p) => `
    <article class="program-card">
      <span class="pill-tag">${p.badge}</span>
      <h3>${p.title}</h3>
      <div class="program-duration">${p.duration} · ${p.coursesCount} Courses</div>
      <p>${p.description}</p>
      <div class="card-action-row">
        <span class="course-meta">Mentor-guided cohort</span>
        <button class="btn btn-secondary btn-sm-track" data-program-title="${p.title}" type="button" style="height:36px;padding:0 16px;font-size:13px;">
          View Syllabus
        </button>
      </div>
    </article>
  `
  ).join('');

  grid.querySelectorAll('[data-program-title]').forEach((btn) => {
    btn.addEventListener('click', () => {
      showToast(`Opened syllabus preview for ${btn.dataset.programTitle}`);
    });
  });
}

function renderResources() {
  const grid = document.getElementById('resourcesGrid');
  if (!grid) return;
  grid.innerHTML = RESOURCES.map(
    (r) => `
    <article class="resource-card">
      <span class="pill-tag">${r.type}</span>
      <h3>${r.title}</h3>
      <div class="resource-meta">${r.meta}</div>
      <p>${r.description}</p>
      <div class="card-action-row">
        <span class="course-meta">Free for EduPath learners</span>
        <button class="btn btn-secondary" data-resource-title="${r.title}" type="button" style="height:36px;padding:0 16px;font-size:13px;">
          Open Resource
        </button>
      </div>
    </article>
  `
  ).join('');

  grid.querySelectorAll('[data-resource-title]').forEach((btn) => {
    btn.addEventListener('click', () => {
      showToast(`Loading "${btn.dataset.resourceTitle}"…`);
    });
  });
}

function renderCommunity() {
  const list = document.getElementById('communityList');
  if (!list) return;
  list.innerHTML = COMMUNITY_POSTS.map(
    (post) => `
    <article class="community-card">
      <div class="community-top">
        <div class="community-author">
          <div class="community-avatar">${post.initials}</div>
          <div>
            <div style="font-size:14px;font-weight:600;">${post.author}</div>
            <div class="community-meta">${post.role} · ${post.time}</div>
          </div>
        </div>
        <span class="pill-tag" style="margin-bottom:0;">${post.tag}</span>
      </div>
      <h3>${post.title}</h3>
      <div class="community-stats">
        <span>${post.replies} replies</span>
        <span>${post.likes} upvotes</span>
      </div>
    </article>
  `
  ).join('');
}

function renderNotifications() {
  const list = document.getElementById('notifList');
  const dot = document.getElementById('notifDot');
  if (!list || !dot) return;

  const hasUnread = state.notifications.some((n) => n.unread);
  dot.classList.toggle('is-hidden', !hasUnread);

  list.innerHTML = state.notifications
    .map(
      (n) => `
      <div class="notif-item ${n.unread ? 'is-unread' : ''}">
        <div class="notif-item-top">
          <span>${n.title}</span>
          <span class="notif-item-time">${n.time}</span>
        </div>
        <p>${n.body}</p>
      </div>
    `
    )
    .join('');
}

function renderProgressWidgets() {
  const { progress, chapter, lessonTitle } = state.continueCourse;
  const fill = document.getElementById('continueProgressFill');
  const pct = document.getElementById('continueProgressPct');
  const bar = document.getElementById('continueProgressBar');
  const meta = document.getElementById('continueMeta');

  if (fill) fill.style.width = `${progress}%`;
  if (pct) pct.textContent = `${progress}%`;
  if (bar) bar.setAttribute('aria-valuenow', String(progress));
  if (meta) meta.innerHTML = `${chapter} &nbsp;·&nbsp; ${lessonTitle}`;

  // Update Weekly Progress Donut Ring
  const donutArc = document.getElementById('weeklyDonutArc');
  const donutValue = document.getElementById('weeklyDonutValue');
  if (donutArc && donutValue) {
    const offset = DONUT_CIRCUMFERENCE * (1 - state.weeklyGoalPct / 100);
    donutArc.style.strokeDasharray = DONUT_CIRCUMFERENCE.toFixed(2);
    donutArc.style.strokeDashoffset = offset.toFixed(2);
    donutValue.textContent = `${state.weeklyGoalPct}%`;
  }

  const statLessons = document.getElementById('statLessons');
  const statProjects = document.getElementById('statProjects');
  const statCertificates = document.getElementById('statCertificates');
  if (statLessons) statLessons.textContent = String(state.stats.lessons);
  if (statProjects) statProjects.textContent = String(state.stats.projects);
  if (statCertificates) statCertificates.textContent = String(state.stats.certificates);
}

// ============================================================================
// Navigation & View Switching
// ============================================================================

function switchView(viewName) {
  state.activeView = viewName;
  document.querySelectorAll('.page-view').forEach((section) => {
    const isMatch = section.id === `view-${viewName}`;
    section.hidden = !isMatch;
    section.classList.toggle('is-active', isMatch);
  });

  document.querySelectorAll('[data-nav]').forEach((el) => {
    el.classList.toggle('is-active', el.dataset.nav === viewName);
  });

  // Hide mobile drawer if open
  const mobileNav = document.getElementById('mobileNav');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  if (mobileNav && !mobileNav.hidden) {
    mobileNav.hidden = true;
    mobileMenuBtn?.setAttribute('aria-expanded', 'false');
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================================================
// Interactive Modals (Lesson Player & Course Detail)
// ============================================================================

function openModal({ kicker, title, bodyHtml }) {
  const backdrop = document.getElementById('modalBackdrop');
  const kickerEl = document.getElementById('modalKicker');
  const titleEl = document.getElementById('modalTitle');
  const bodyEl = document.getElementById('modalBody');
  if (!backdrop || !kickerEl || !titleEl || !bodyEl) return;

  kickerEl.textContent = kicker;
  titleEl.textContent = title;
  bodyEl.innerHTML = bodyHtml;

  backdrop.hidden = false;
  backdrop.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const backdrop = document.getElementById('modalBackdrop');
  if (!backdrop) return;
  backdrop.hidden = true;
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function openCourseModal(courseId) {
  const course = ALL_COURSES.find((c) => c.id === courseId);
  if (!course) return;

  const isEnrolled = state.enrolledIds.has(course.id);

  openModal({
    kicker: `${course.category} · ${course.level}`,
    title: course.title,
    bodyHtml: `
      <p class="modal-desc">${course.description}</p>
      <div class="modal-stats-bar">
        <span class="modal-chip">${course.lessons} Lessons</span>
        <span class="modal-chip">${course.duration}</span>
        <span class="modal-chip">★ ${course.rating} (${course.enrolled} learners)</span>
        <span class="modal-chip">${course.instructor}</span>
      </div>
      <div class="modal-section-label">Key Modules</div>
      <ul class="syllabus-list">
        ${course.syllabus
          .map(
            (item, idx) => `
          <li class="syllabus-item">
            <span>${idx + 1}. ${item}</span>
            <span style="font-size:12px;color:#7c8394;">Module ${idx + 1}</span>
          </li>`
          )
          .join('')}
      </ul>
      <div class="modal-footer">
        <button class="btn btn-secondary" id="modalDismissBtn" type="button" style="height:40px;padding:0 18px;">Close</button>
        <button class="btn btn-primary" id="modalEnrollBtn" type="button" style="height:40px;padding:0 20px;">
          ${isEnrolled ? 'Continue Course' : 'Start Learning Free'}
        </button>
      </div>
    `,
  });

  document.getElementById('modalDismissBtn')?.addEventListener('click', closeModal);
  document.getElementById('modalEnrollBtn')?.addEventListener('click', () => {
    state.enrolledIds.add(course.id);
    closeModal();
    showToast(`Enrolled in ${course.title} — added to My Learning`);
  });
}

function openLessonPlayerModal() {
  const course = state.continueCourse;
  const activeChapter = course.chapters.find((c) => c.active) || course.chapters[5];
  const isCompleted = activeChapter.done;

  openModal({
    kicker: `${course.title} · ${course.progress}% Complete`,
    title: activeChapter.title,
    bodyHtml: `
      <p class="modal-desc">
        Learn how to read, write, and safely stream files using Python's <code>pathlib</code> and context managers without leaking descriptors.
      </p>
      <pre class="code-preview"><code>${escapeHtml(activeChapter.snippet || '')}</code></pre>
      <div class="modal-section-label">Course Chapters</div>
      <ul class="syllabus-list">
        ${course.chapters
          .slice(3)
          .map(
            (ch) => `
          <li class="syllabus-item ${ch.done ? 'is-done' : ''} ${ch.active ? 'is-active' : ''}">
            <span>${ch.done ? '✓ ' : ch.active ? '▶ ' : '○ '}${ch.title}</span>
            <span style="font-size:12px;color:#8e95a5;">${ch.duration}</span>
          </li>`
          )
          .join('')}
      </ul>
      <div class="modal-footer">
        <button class="btn btn-secondary" id="lessonDismissBtn" type="button" style="height:40px;padding:0 18px;">Close</button>
        <button class="btn btn-primary" id="completeLessonBtn" type="button" style="height:40px;padding:0 20px;">
          ${isCompleted ? 'Completed ✓' : 'Mark Chapter 6 Complete'}
        </button>
      </div>
    `,
  });

  document.getElementById('lessonDismissBtn')?.addEventListener('click', closeModal);
  document.getElementById('completeLessonBtn')?.addEventListener('click', () => {
    if (!activeChapter.done) {
      activeChapter.done = true;
      activeChapter.active = false;
      const nextChapter = course.chapters.find((c) => !c.done);
      if (nextChapter) {
        nextChapter.active = true;
        const [chLabel, chName] = nextChapter.title.split(' · ');
        course.chapter = chLabel;
        course.lessonTitle = chName;
      }
      course.progress = Math.min(100, course.progress + 12);
      state.weeklyGoalPct = Math.min(100, state.weeklyGoalPct + 8);
      state.stats.lessons += 1;
      renderProgressWidgets();
      closeModal();
      showToast('Chapter 6 completed! Weekly progress updated to ' + state.weeklyGoalPct + '%.');
    } else {
      closeModal();
    }
  });
}

function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

// ============================================================================
// Search, Popovers, Mountain Milestones & Toast
// ============================================================================

function bindCourseCardEvents(container) {
  container.querySelectorAll('.course-card').forEach((card) => {
    const open = () => openCourseModal(card.dataset.courseId);
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

function setupSearch() {
  const input = document.getElementById('globalSearch');
  const dropdown = document.getElementById('searchDropdown');
  if (!input || !dropdown) return;

  const updateResults = () => {
    const query = input.value.trim().toLowerCase();
    if (!query) {
      dropdown.hidden = true;
      return;
    }

    const matches = ALL_COURSES.filter(
      (c) =>
        c.title.toLowerCase().includes(query) ||
        c.category.toLowerCase().includes(query) ||
        c.tags.some((t) => t.toLowerCase().includes(query))
    );

    if (matches.length === 0) {
      dropdown.innerHTML = `<div class="search-empty">No courses matched "${escapeHtml(input.value.trim())}"</div>`;
    } else {
      dropdown.innerHTML = matches
        .slice(0, 5)
        .map(
          (c) => `
          <button class="search-result-item" data-search-course="${c.id}" type="button">
            <div>
              <div class="search-result-title">${c.title}</div>
              <div class="search-result-meta">${c.tags.join(' · ')} · ${c.level}</div>
            </div>
            <span style="font-size:12px;color:#9ca3af;">${c.lessons} lessons</span>
          </button>`
        )
        .join('');

      dropdown.querySelectorAll('[data-search-course]').forEach((btn) => {
        btn.addEventListener('click', () => {
          dropdown.hidden = true;
          input.value = '';
          openCourseModal(btn.dataset.searchCourse);
        });
      });
    }
    dropdown.hidden = false;
  };

  input.addEventListener('input', updateResults);
  input.addEventListener('focus', updateResults);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      dropdown.hidden = true;
      input.blur();
    }
  });
}

function setupPopovers() {
  const notifBtn = document.getElementById('notifBtn');
  const notifPanel = document.getElementById('notifPanel');
  const profileBtn = document.getElementById('profileBtn');
  const profilePanel = document.getElementById('profilePanel');
  const markReadBtn = document.getElementById('markReadBtn');

  const closeAll = () => {
    if (notifPanel) notifPanel.hidden = true;
    if (profilePanel) profilePanel.hidden = true;
    notifBtn?.setAttribute('aria-expanded', 'false');
    profileBtn?.setAttribute('aria-expanded', 'false');
  };

  notifBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const willOpen = notifPanel.hidden;
    closeAll();
    notifPanel.hidden = !willOpen;
    notifBtn.setAttribute('aria-expanded', String(willOpen));
  });

  profileBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const willOpen = profilePanel.hidden;
    closeAll();
    profilePanel.hidden = !willOpen;
    profileBtn.setAttribute('aria-expanded', String(willOpen));
  });

  markReadBtn?.addEventListener('click', () => {
    state.notifications.forEach((n) => (n.unread = false));
    renderNotifications();
    showToast('All notifications marked as read');
  });

  document.getElementById('profileMyLearning')?.addEventListener('click', () => {
    closeAll();
    switchView('home');
    document.querySelector('.dashboard-section')?.scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('profileResumePython')?.addEventListener('click', () => {
    closeAll();
    openLessonPlayerModal();
  });

  document.getElementById('profileExploreCourses')?.addEventListener('click', () => {
    closeAll();
    switchView('courses');
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.popover-anchor')) closeAll();
    if (!e.target.closest('#searchBox')) {
      const dd = document.getElementById('searchDropdown');
      if (dd) dd.hidden = true;
    }
  });
}

function setupMountainMilestones() {
  const tooltip = document.getElementById('milestoneTooltip');
  const metricEl = document.getElementById('tooltipMetric');
  const titleEl = document.getElementById('tooltipTitle');
  const descEl = document.getElementById('tooltipDesc');
  const closeBtn = document.getElementById('tooltipClose');
  const nodes = document.querySelectorAll('.milestone-node');

  const selectMilestone = (id) => {
    const milestone = MILESTONES.find((m) => m.id === id);
    if (!milestone || !tooltip) return;

    state.selectedMilestone = id;
    nodes.forEach((n) => n.classList.toggle('is-selected', n.dataset.milestone === id));

    metricEl.textContent = milestone.metric;
    titleEl.textContent = `${milestone.label} — ${milestone.title}`;
    descEl.textContent = milestone.description;
    tooltip.hidden = false;
  };

  nodes.forEach((node) => {
    node.addEventListener('click', () => selectMilestone(node.dataset.milestone));
    node.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectMilestone(node.dataset.milestone);
      }
    });
  });

  closeBtn?.addEventListener('click', () => {
    tooltip.hidden = true;
    state.selectedMilestone = null;
    nodes.forEach((n) => n.classList.remove('is-selected'));
  });
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 3200);
}

// ============================================================================
// Bootstrap
// ============================================================================

function init() {
  renderPopularCourses();
  renderCatalogCourses();
  renderPrograms();
  renderResources();
  renderCommunity();
  renderNotifications();
  renderProgressWidgets();

  // Navigation buttons
  document.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      switchView(el.dataset.nav);
    });
  });

  // Hero CTAs & View All links
  document.getElementById('exploreCoursesBtn')?.addEventListener('click', () => switchView('courses'));
  document.getElementById('myLearningBtn')?.addEventListener('click', () => {
    document.querySelector('.dashboard-section')?.scrollIntoView({ behavior: 'smooth' });
  });
  document.getElementById('popularViewAll')?.addEventListener('click', () => switchView('courses'));
  document.getElementById('continueViewAll')?.addEventListener('click', () => openLessonPlayerModal());

  // Continue Learning card + Play button
  const continueCard = document.getElementById('continueCard');
  continueCard?.addEventListener('click', () => openLessonPlayerModal());
  continueCard?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openLessonPlayerModal();
    }
  });

  // Course catalog category filter pills
  document.getElementById('courseFilters')?.addEventListener('click', (e) => {
    const pill = e.target.closest('.filter-pill');
    if (!pill) return;
    state.courseFilter = pill.dataset.filter;
    document.querySelectorAll('.filter-pill').forEach((p) => p.classList.toggle('is-active', p === pill));
    renderCatalogCourses();
  });

  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  mobileMenuBtn?.addEventListener('click', () => {
    const isHidden = mobileNav.hidden;
    mobileNav.hidden = !isHidden;
    mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
  });

  // Modal close handlers
  document.getElementById('modalCloseBtn')?.addEventListener('click', closeModal);
  document.getElementById('modalBackdrop')?.addEventListener('click', (e) => {
    if (e.target.id === 'modalBackdrop') closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  setupSearch();
  setupPopovers();
  setupMountainMilestones();
}

document.addEventListener('DOMContentLoaded', init);
