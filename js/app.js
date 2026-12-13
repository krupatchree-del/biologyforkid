/* =========================================================
   app.js — BioDigest ม.ปลาย Interactive Learning Dashboard Engine
   ========================================================= */

(function () {
  const Store = window.BioStore;
  const LessonsData = window.BioLessonsData;
  const ExercisesData = window.BioExercisesData;
  const WorksheetsData = window.BioWorksheetsData;
  const ExamsData = window.BioExamsData;

  // Global UI State
  const ui = {
    view: 'dashboard',
    lessonSubTab: 'chapters', // 'chapters' | 'anatomy' | 'enzymes'
    activeLessonId: 'overview',
    activeHotspotId: 'mouth',
    enzymeFilter: 'ทั้งหมด',

    exerciseMode: 'flashcards', // 'flashcards' | 'mcq' | 'matching' | 'connect' | 'labeling'
    // Flashcards
    fcCategory: 'ทั้งหมด',
    fcIndex: 0,
    fcFlipped: false,
    // Quick MCQ
    mcqIndex: 0,
    mcqAnswered: false,
    mcqSelected: null,
    mcqScore: 0,
    mcqTopicRes: {},
    mcqFinished: false,
    // Matching
    matchSetIdx: 0,
    matchLeftSel: null,
    matchRightOrder: [],
    matchSolvedIds: [],
    matchMistakes: 0,
    matchCompleted: false,
    // Line Connect
    connectStageIdx: 0,
    connectActiveLeft: null,
    connectPairs: {}, // leftId -> rightId
    connectChecked: false,
    // Anatomy Labeling
    labelAnswers: {}, // pinNum -> selectedOrganId
    labelActivePin: 1,
    labelChecked: false,

    // Worksheets
    activeWsId: 'ws1',
    wsAnswers: {}, // wsId -> { itemId: value }
    wsChecked: {}, // wsId -> boolean

    // Exams
    activeExamId: null,
    examQIdx: 0,
    examAnswers: {}, // qId -> optionIdx
    examSubmitted: false,
    examLastEntry: null,
    examTimerSec: 0,
    examTimerHandle: null
  };

  // DOM References
  const mainEl = document.getElementById('mainContent');
  const pageTitleEl = document.getElementById('pageTitle');
  const pageSubtitleEl = document.getElementById('pageSubtitle');
  const sidebarEl = document.getElementById('sidebar');
  const sidebarOverlayEl = document.getElementById('sidebarOverlay');

  const VIEW_META = {
    dashboard: {
      title: 'ภาพรวมแดชบอร์ดการเรียนรู้',
      subtitle: 'ติดตามพัฒนาการ ความเชี่ยวชาญ และแผนการฝึกฝนเรื่องระบบย่อยอาหาร'
    },
    howto: {
      title: 'วิธีเข้าใช้งานแดชบอร์ด (Start Here)',
      subtitle: 'แผนภาพลำดับขั้นตอน 1 → 6 และเอกสารคู่มือเริ่มต้นใช้งานสำหรับนักเรียน'
    },
    guide: {
      title: 'คู่มือเตรียมสอบ & แผนการอ่านหนังสือ 7 วัน',
      subtitle: 'สรุปเนื้อหาภาพประกอบ 10 ประเด็นออกสอบบ่อย และคลังข้อสอบครบ 48 ข้อ (พิมพ์เป็น PDF ได้)'
    },
    lessons: {
      title: 'บทเรียน & แผนภาพกายวิภาค',
      subtitle: 'เนื้อหาชีววิทยา ม.ปลาย ครบ 6 บท พร้อมแผนภาพอวัยวะแบบโต้ตอบและตารางเอนไซม์'
    },
    simulator: {
      title: 'จำลองเส้นทางเดินอาหาร 7 ด่าน (ปาก → ทวารหนัก)',
      subtitle: 'แอนิเมชันจำลองการย่อยอาหารแบบโต้ตอบ พร้อมเสียงบรรยายภาษาไทยและมาตรวัด pH แบบเรียลไทม์'
    },
    exercises: {
      title: 'ศูนย์แบบฝึกหัด 5 รูปแบบ',
      subtitle: 'ฝึกฝนด้วยแฟลชการ์ด เลือกตอบ จับคู่การ์ด โยงเส้น และชี้ตำแหน่งอวัยวะ'
    },
    worksheets: {
      title: 'ใบงานออนไลน์แบบตรวจอัตโนมัติ',
      subtitle: 'ใบงานทบทวน 4 ชุด พร้อมตรวจให้คะแนนทันทีและพิมพ์เก็บไว้อ่านได้'
    },
    exams: {
      title: 'คลังข้อสอบ 4 ระดับ (ง่าย → A-Level)',
      subtitle: 'วัดระดับความเข้าใจจากพื้นฐานสู่โจทย์วิเคราะห์การทดลองระดับสอบเข้ามหาวิทยาลัย'
    },
    tutor: {
      title: 'AI Tutor ส่วนตัว (Google Gemini รุ่นฟรีล่าสุด)',
      subtitle: 'ห้องติวอัจฉริยะถาม-ตอบได้ครบทุกวิชา ทุกเรื่อง พร้อมบันทึกประวัติลง Google Sheet อัตโนมัติ'
    },
    analytics: {
      title: 'รายงานพัฒนาการและประวัติคะแนน',
      subtitle: 'บันทึกผลการทำแบบฝึก ใบงาน และข้อสอบทุกครั้งเพื่อติดตามการเติบโต'
    }
  };

  /* -------------------- Utilities -------------------- */
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function showToast(msg) {
    const container = document.getElementById('toastContainer');
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s';
      setTimeout(() => el.remove(), 260);
    }, 3200);
  }

  function formatDateTime(iso) {
    const d = new Date(iso);
    return d.toLocaleString('th-TH', {
      day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit'
    });
  }

  function stopExamTimer() {
    if (ui.examTimerHandle) {
      clearInterval(ui.examTimerHandle);
      ui.examTimerHandle = null;
    }
  }

  const VIEW_BANNERS = {
    howto: 'assets/images/hero-digestive-3d.jpg?v=7',
    guide: 'assets/images/sim-stage2.jpg?v=6',
    lessons: 'assets/images/sim-stage4.jpg?v=6',
    simulator: 'assets/images/sim-stage3.jpg?v=6',
    exercises: 'assets/images/sim-stage5.jpg?v=6',
    worksheets: 'assets/images/sim-stage1.jpg?v=6',
    exams: 'assets/images/bg-exams-3d.jpg?v=6',
    tutor: 'assets/images/bg-exams-3d.jpg?v=6',
    analytics: 'assets/images/sim-stage7.jpg?v=6'
  };

  function updateChrome() {
    const s = Store.getState();
    const rank = Store.getRankInfo();
    const mastery = Store.getOverallMastery();

    document.getElementById('sidebarStudentName').textContent = s.studentName;
    document.getElementById('studentAvatar').textContent = s.avatar;
    document.getElementById('sidebarStudentRank').textContent = `ระดับ ${rank.current.level} • ${rank.current.title}`;
    document.getElementById('sidebarXpFill').style.width = `${rank.progressPct}%`;
    document.getElementById('sidebarXpText').textContent = rank.next
      ? `${s.xp} / ${rank.next.minXp} XP`
      : `${s.xp} XP (ระดับสูงสุด!)`;

    document.getElementById('topbarXp').textContent = s.xp;
    document.getElementById('topbarMastery').textContent = `${mastery}%`;
    document.getElementById('navLessonBadge').textContent = `${s.completedLessons.length}/${LessonsData.lessons.length}`;
    document.getElementById('navWorksheetBadge').textContent = `${Object.keys(s.completedWorksheets).length}/${WorksheetsData.length}`;

    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === ui.view);
    });

    const meta = (window.BioSettings && window.BioSettings.getViewMeta(ui.view)) || VIEW_META[ui.view] || VIEW_META.dashboard;
    pageTitleEl.textContent = meta.title;
    pageSubtitleEl.textContent = meta.subtitle;

    const mainWrapper = document.querySelector('.main-wrapper');
    if (mainWrapper) mainWrapper.dataset.view = ui.view;
  }

  function navigate(view) {
    stopExamTimer();
    if (window.BioSimulator) window.BioSimulator.stopAutoPlay();
    ui.view = view;
    closeMobileSidebar();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeMobileSidebar() {
    sidebarEl.classList.remove('open');
    sidebarOverlayEl.classList.remove('open');
  }

  /* -------------------- SVG Charts -------------------- */
  function buildProgressLineChartSVG(attempts, height = 210) {
    if (!attempts || attempts.length === 0) {
      return `
        <div style="text-align:center; padding:36px 16px; color:var(--text-light);">
          <div style="font-size:2.2rem; margin-bottom:8px;">📈</div>
          <p>ยังไม่มีประวัติคะแนน ลองทำแบบฝึกหัด ใบงาน หรือข้อสอบสัก 1 ชุดเพื่อเริ่มวาดกราฟพัฒนาการ!</p>
        </div>
      `;
    }

    const recent = attempts.slice(-12);
    const w = 640;
    const h = height;
    const padL = 42;
    const padR = 20;
    const padT = 20;
    const padB = 34;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    const pts = recent.map((a, idx) => {
      const x = recent.length === 1
        ? padL + plotW / 2
        : padL + (idx / (recent.length - 1)) * plotW;
      const y = padT + plotH - (a.percent / 100) * plotH;
      return { x, y, a, idx };
    });

    const polyline = pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const areaPath = pts.length > 1
      ? `M ${pts[0].x.toFixed(1)},${padT + plotH} L ${pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' L ')} L ${pts[pts.length - 1].x.toFixed(1)},${padT + plotH} Z`
      : '';

    const gridLines = [0, 25, 50, 75, 100].map(val => {
      const y = padT + plotH - (val / 100) * plotH;
      return `
        <line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="#e2e8f0" stroke-dasharray="4 4" />
        <text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#64748b">${val}%</text>
      `;
    }).join('');

    const dots = pts.map(p => {
      const color = p.a.category === 'exam' ? '#4f46e5' : p.a.category === 'worksheet' ? '#f97316' : '#0f766e';
      return `
        <g>
          <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="5.5" fill="${color}" stroke="#fff" stroke-width="2">
            <title>${escapeHtml(p.a.title)}: ${p.a.percent}% (${p.a.score}/${p.a.total})</title>
          </circle>
          <text x="${p.x.toFixed(1)}" y="${(p.y - 10).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">${p.a.percent}%</text>
          <text x="${p.x.toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="10.5" fill="#64748b">#${attempts.length - recent.length + p.idx + 1}</text>
        </g>
      `;
    }).join('');

    return `
      <svg viewBox="0 0 ${w} ${h}" style="width:100%; height:auto; display:block;" role="img" aria-label="กราฟแนวโน้มคะแนนพัฒนาการ">
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#14b8a6" stop-opacity="0.28" />
            <stop offset="100%" stop-color="#14b8a6" stop-opacity="0.02" />
          </linearGradient>
        </defs>
        ${gridLines}
        ${areaPath ? `<path d="${areaPath}" fill="url(#areaGrad)" />` : ''}
        ${pts.length > 1 ? `<polyline points="${polyline}" fill="none" stroke="#0f766e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />` : ''}
        ${dots}
      </svg>
      <div style="display:flex; gap:14px; justify-content:center; flex-wrap:wrap; font-size:0.8rem; color:var(--text-light); margin-top:6px;">
        <span><strong style="color:#0f766e;">●</strong> แบบฝึกหัด</span>
        <span><strong style="color:#f97316;">●</strong> ใบงานออนไลน์</span>
        <span><strong style="color:#4f46e5;">●</strong> ข้อสอบวัดระดับ</span>
      </div>
    `;
  }

  /* ==================== 1. DASHBOARD VIEW ==================== */
  function renderDashboard() {
    const s = Store.getState();
    const mastery = Store.getOverallMastery();
    const badges = Store.getUnlockedBadges();
    const unlockedCount = badges.filter(b => b.unlocked).length;
    const weak = Store.getWeakestTopic();
    const avgScore = s.attempts.length
      ? Math.round(s.attempts.reduce((acc, a) => acc + a.percent, 0) / s.attempts.length)
      : 0;

    // Next recommended lesson
    const nextLesson = LessonsData.lessons.find(l => !s.completedLessons.includes(l.id)) || LessonsData.lessons[0];
    const shareUrl = window.BioSheetsSync
      ? window.BioSheetsSync.getAutoConnectShareUrl()
      : ((window.location.protocol === 'http:' || window.location.protocol === 'https:')
        ? (window.location.origin + window.location.pathname)
        : 'https://krupatchree-del.github.io/biologyforkid/');
    const qrImgUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=8&data=${encodeURIComponent(shareUrl)}`;

    mainEl.innerHTML = `
      <section class="hero-banner">
        <div class="hero-content">
          <h2>สวัสดี ${escapeHtml(s.studentName)}! พร้อมพิชิตระบบย่อยอาหารหรือยัง?</h2>
          <p>เรียนรู้ทีละขั้นจากบทเรียนภาพประกอบสวยงาม ฝึกฝนด้วยเกมจับคู่ โยงเส้น การ์ดคำศัพท์ ใบงานออนไลน์ และตะลุยข้อสอบ 4 ระดับสู่ A-Level</p>
          <div class="hero-actions">
            <button class="btn hero-btn-white" id="heroHowtoBtn">🧭 วิธีใช้งานเริ่มต้น (เริ่มที่นี่)</button>
            <button class="btn hero-btn-ghost" id="heroGuideBtn">📘 คู่มือเตรียมสอบ &amp; แผนอ่าน 7 วัน</button>
            <button class="btn hero-btn-ghost" id="heroStudyBtn">📖 เรียนบทที่ ${nextLesson.number}</button>
            <button class="btn hero-btn-ghost" id="heroSimBtn">🎬 จำลองการย่อย 7 ด่าน</button>
            <button class="btn hero-btn-ghost" id="heroExamBtn">🎯 ทำข้อสอบ</button>
          </div>
        </div>
      </section>

      <div class="grid-4" style="margin-bottom:20px;">
        <div class="kpi-card">
          <div class="kpi-icon" style="background:var(--primary-soft); color:var(--primary);">🏆</div>
          <div>
            <div class="kpi-value">${mastery}%</div>
            <div class="kpi-label">ความเชี่ยวชาญรวม</div>
          </div>
        </div>
        <div class="kpi-card">
          <div class="kpi-icon" style="background:#e0f2fe; color:#0284c7;">📖</div>
          <div>
            <div class="kpi-value">${s.completedLessons.length}/${LessonsData.lessons.length}</div>
            <div class="kpi-label">บทเรียนที่เรียนจบ</div>
          </div>
        </div>
        <div class="kpi-card">
          <div class="kpi-icon" style="background:var(--accent-soft); color:#c2410c;">📝</div>
          <div>
            <div class="kpi-value">${s.attempts.length} ครั้ง</div>
            <div class="kpi-label">ทำแบบฝึก/ใบงาน/สอบ (เฉลี่ย ${avgScore}%)</div>
          </div>
        </div>
        <div class="kpi-card">
          <div class="kpi-icon" style="background:var(--indigo-soft); color:var(--indigo);">🎖️</div>
          <div>
            <div class="kpi-value">${unlockedCount}/${badges.length}</div>
            <div class="kpi-label">เหรียญรางวัลความสำเร็จ</div>
          </div>
        </div>
      </div>

      <div class="card" style="margin-bottom:20px; border-color:var(--primary-soft); background:linear-gradient(135deg, #ffffff 0%, #f0fdfa 100%);">
        <div class="card-header">
          <div>
            <h3 class="card-title">📅 แผนการอ่านหนังสือเตรียมสอบ 7 วัน (เป้าหมายคะแนนระดับท็อป)</h3>
            <p style="font-size:0.86rem; color:var(--text-light); margin-top:2px;">อ่านและฝึกตามแผนวันละ 25–35 นาที พร้อมคู่มือสรุปภาพประกอบ 10 จุดออกสอบบ่อย และข้อสอบครบ 48 ข้อ</p>
          </div>
          <button class="btn btn-primary btn-sm" id="dashOpenGuideBtn">📘 เปิดคู่มือเตรียมสอบ &amp; พิมพ์ PDF →</button>
        </div>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:10px;">
          ${(window.BioExamGuide ? window.BioExamGuide.STUDY_PLAN : []).map((d, i) => {
            const pState = window.BioExamGuide ? window.BioExamGuide.loadPlanState() : {};
            const isDone = !!pState['d' + i];
            return `
              <div style="padding:10px 12px; border-radius:12px; border:1px solid ${isDone ? 'var(--success)' : 'var(--border)'}; background:${isDone ? '#f0fdf4' : '#fff'};">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                  <span class="badge ${isDone ? 'badge-green' : 'badge-teal'}" style="font-size:0.72rem;">${d.day}</span>
                  <span style="font-size:0.74rem; color:var(--text-light);">${isDone ? '✓ เสร็จ' : d.duration}</span>
                </div>
                <div style="font-size:0.82rem; font-weight:600; color:var(--text); line-height:1.4;">${escapeHtml(d.title)}</div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:20px;">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">📈 กราฟพัฒนาการคะแนนล่าสุด</h3>
            <button class="btn btn-secondary btn-sm" id="dashViewAnalyticsBtn">ดูประวัติทั้งหมด →</button>
          </div>
          ${buildProgressLineChartSVG(s.attempts, 210)}
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title">🧠 ความเชี่ยวชาญรายหัวข้อ (6 บท)</h3>
            <span class="badge badge-orange">แนะนำฝึก: ${escapeHtml(weak.topic.name)}</span>
          </div>
          <div>
            ${Store.TOPICS.map(t => {
              const m = Store.getTopicMastery(t.id);
              return `
                <div class="topic-row">
                  <div class="topic-row-head">
                    <span>${t.icon} <strong>${escapeHtml(t.name)}</strong></span>
                    <span style="font-weight:700; color:${t.color};">${m}%</span>
                  </div>
                  <div class="progress-track">
                    <div class="progress-fill" style="width:${m}%; background:${t.color};"></div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
          <div style="margin-top:14px; display:flex; justify-content:flex-end;">
            <button class="btn btn-outline btn-sm" id="dashStudyWeakBtn">ทบทวนหัวข้อที่อ่อนที่สุด →</button>
          </div>
        </div>
      </div>

      <div class="card" style="margin-bottom:20px; border-color:var(--primary-soft);">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:20px; flex-wrap:wrap;">
          <div style="flex:1; min-width:240px;">
            <span class="badge badge-teal" style="margin-bottom:8px;">📱 แชร์เข้าเรียนผ่านมือถือ / แท็บเล็ต</span>
            <h3 style="font-size:1.18rem; margin-bottom:6px;">สแกน QR Code เพื่อเปิดแดชบอร์ดบนอุปกรณ์อื่นได้ทันที</h3>
            <p style="font-size:0.9rem; color:var(--text-muted); margin-bottom:12px;">
              ใช้กล้องมือถือหรือไอแพดสแกน QR Code ด้านข้าง เพื่อเข้าเรียน ทำแบบฝึกหัด ใบงาน และข้อสอบได้ทุกที่ทุกเวลา
            </p>
            <div style="font-size:0.84rem; color:var(--primary); font-weight:600; word-break:break-all; background:var(--primary-bg); padding:8px 12px; border-radius:10px; margin-bottom:12px;">
              ${escapeHtml(shareUrl)}
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button class="btn btn-primary btn-sm" id="homeCopyUrlBtn">📋 คัดลอกลิงก์</button>
              <a class="btn btn-secondary btn-sm" href="${qrImgUrl}" download="biodigest-qrcode.png" target="_blank" rel="noopener">⬇️ บันทึกรูป QR Code</a>
            </div>
          </div>
          <div style="background:#fff; padding:12px; border-radius:16px; border:2px solid var(--border); box-shadow:var(--shadow-sm); flex-shrink:0; text-align:center;">
            <img src="${qrImgUrl}" alt="QR Code เข้าเรียน BioDigest ม.ปลาย" style="width:168px; height:168px; display:block;" />
            <div style="font-size:0.75rem; color:#475569; font-weight:600; margin-top:6px;">สแกนเพื่อเข้าเรียน</div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">🏅 เหรียญรางวัลความสำเร็จ (Achievements)</h3>
          <span class="badge badge-teal">ปลดล็อกแล้ว ${unlockedCount} / ${badges.length}</span>
        </div>
        <div class="badge-grid">
          ${badges.map(b => `
            <div class="achievement-card ${b.unlocked ? 'unlocked' : ''}">
              <div class="achievement-icon">${b.icon}</div>
              <div class="achievement-title">${escapeHtml(b.title)}</div>
              <div class="achievement-desc">${escapeHtml(b.desc)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    document.getElementById('heroHowtoBtn').onclick = () => navigate('howto');
    document.getElementById('heroGuideBtn').onclick = () => navigate('guide');
    document.getElementById('dashOpenGuideBtn').onclick = () => navigate('guide');
    document.getElementById('heroStudyBtn').onclick = () => {
      ui.activeLessonId = nextLesson.id;
      ui.lessonSubTab = 'chapters';
      navigate('lessons');
    };
    document.getElementById('heroSimBtn').onclick = () => navigate('simulator');
    document.getElementById('heroExamBtn').onclick = () => navigate('exams');
    document.getElementById('dashViewAnalyticsBtn').onclick = () => navigate('analytics');
    document.getElementById('dashStudyWeakBtn').onclick = () => {
      ui.activeLessonId = weak.topic.id;
      ui.lessonSubTab = 'chapters';
      navigate('lessons');
    };
    const homeCopyBtn = document.getElementById('homeCopyUrlBtn');
    if (homeCopyBtn) {
      homeCopyBtn.onclick = () => {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(shareUrl).then(() => showToast('✅ คัดลอกลิงก์เรียบร้อยแล้ว!'));
        }
      };
    }
  }

  /* ==================== 2. LESSONS & ANATOMY VIEW ==================== */
  function renderLessons() {
    const s = Store.getState();

    const tabsHtml = `
      <div class="subtabs">
        <button class="subtab-btn ${ui.lessonSubTab === 'chapters' ? 'active' : ''}" data-ltab="chapters">📖 เนื้อหา 6 บทเรียน</button>
        <button class="subtab-btn ${ui.lessonSubTab === 'anatomy' ? 'active' : ''}" data-ltab="anatomy">🗺️ แผนภาพอวัยวะแบบโต้ตอบ</button>
        <button class="subtab-btn ${ui.lessonSubTab === 'enzymes' ? 'active' : ''}" data-ltab="enzymes">🧪 ตารางสรุปเอนไซม์ครบทุกตัว</button>
      </div>
    `;

    let bodyHtml = '';

    if (ui.lessonSubTab === 'chapters') {
      const active = LessonsData.lessons.find(l => l.id === ui.activeLessonId) || LessonsData.lessons[0];
      const isDone = s.completedLessons.includes(active.id);
      const activeIdx = LessonsData.lessons.findIndex(l => l.id === active.id);
      const nextLes = LessonsData.lessons[activeIdx + 1];

      bodyHtml = `
        <div class="lesson-grid">
          <div class="lesson-list">
            ${LessonsData.lessons.map(l => {
              const done = s.completedLessons.includes(l.id);
              return `
                <button class="lesson-nav-card ${l.id === active.id ? 'active' : ''} ${done ? 'completed' : ''}" data-lid="${l.id}">
                  <div class="lesson-num">${done ? '✓' : l.number}</div>
                  <div>
                    <div style="font-weight:600; font-size:0.93rem; color:var(--text);">บทที่ ${l.number}: ${escapeHtml(l.title)}</div>
                    <div style="font-size:0.78rem; color:var(--text-light);">⏱ ${l.duration}</div>
                  </div>
                </button>
              `;
            }).join('')}
          </div>

          <div class="card">
            <div class="card-header">
              <div>
                <span class="badge badge-teal" style="margin-bottom:6px;">บทที่ ${active.number} จาก ${LessonsData.lessons.length}</span>
                <h2 style="font-size:1.35rem; margin-top:4px;">${escapeHtml(active.title)}</h2>
                <p style="color:var(--text-light); font-size:0.92rem;">${escapeHtml(active.subtitle)}</p>
              </div>
              ${isDone ? '<span class="badge badge-green">✓ เรียนจบแล้ว</span>' : ''}
            </div>

            <div class="lesson-hero-img-wrap">
              <img src="${active.image}" alt="${escapeHtml(active.title)}" />
              <div class="img-caption">${escapeHtml(active.imageCaption)}</div>
            </div>

            <div class="concept-box">
              <strong>สรุปใจความสำคัญ:</strong> ${escapeHtml(active.summary)}
            </div>

            ${active.sections.map(sec => `
              <h3 style="font-size:1.08rem; margin:18px 0 8px; color:var(--primary);">${escapeHtml(sec.heading)}</h3>
              <ul class="key-points-list">
                ${sec.points.map(p => `<li><span>🔹</span><div>${p}</div></li>`).join('')}
              </ul>
            `).join('')}

            <div class="concept-box tip-box">
              <strong>💡 เคล็ดลับจำสอบ ม.ปลาย:</strong> ${active.examTip}
            </div>

            <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap; margin-top:22px; padding-top:16px; border-top:1px solid var(--border);">
              <button class="btn ${isDone ? 'btn-secondary' : 'btn-primary'}" id="markLessonDoneBtn">
                ${isDone ? '✓ บันทึกว่าเรียนจบบทนี้แล้ว' : '✓ ทำเครื่องหมายว่าเรียนจบบทนี้ (+35 XP)'}
              </button>
              <div style="display:flex; gap:8px;">
                <button class="btn btn-outline btn-sm" id="lessonToExerciseBtn">🧩 ไปทำแบบฝึกหัด</button>
                ${nextLes ? `<button class="btn btn-accent btn-sm" id="nextLessonBtn">บทถัดไป: บทที่ ${nextLes.number} →</button>` : ''}
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (ui.lessonSubTab === 'anatomy') {
      const spot = LessonsData.anatomyHotspots.find(h => h.id === ui.activeHotspotId) || LessonsData.anatomyHotspots[0];
      bodyHtml = `
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">🗺️ แผนภาพอวัยวะระบบย่อยอาหารแบบโต้ตอบ</h3>
            <span class="badge badge-teal">คลิกหมายเลข 1–10 บนภาพเพื่อสำรวจแต่ละอวัยวะ</span>
          </div>
          <div class="anatomy-explorer">
            <div class="anatomy-stage">
              <img src="assets/images/digestive-overview.jpg" alt="แผนภาพระบบย่อยอาหาร" />
              ${LessonsData.anatomyHotspots.map(h => `
                <button class="hotspot-pin ${h.id === spot.id ? 'active' : ''}"
                  style="left:${h.x}%; top:${h.y}%;"
                  data-hid="${h.id}"
                  title="${escapeHtml(h.name)}">${h.num}</button>
              `).join('')}
            </div>

            <div>
              <div class="card" style="background:var(--primary-bg); border-color:var(--primary-soft); margin-bottom:16px;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                  <span class="badge badge-teal">หมายเลข ${spot.num} • ${escapeHtml(spot.type)}</span>
                  <span class="badge badge-orange">ค่า pH: ${escapeHtml(spot.pH)}</span>
                </div>
                <h3 style="font-size:1.3rem; margin:10px 0 8px; color:var(--primary);">${escapeHtml(spot.name)}</h3>
                <p style="margin-bottom:10px;"><strong>หน้าที่สำคัญ:</strong> ${escapeHtml(spot.role)}</p>
                <div style="background:#fff; padding:10px 14px; border-radius:10px; border:1px solid var(--border); font-size:0.92rem;">
                  <strong>🧪 เอนไซม์ / สารสำคัญ:</strong> ${escapeHtml(spot.enzymes)}
                </div>
              </div>

              <h4 style="margin-bottom:10px; font-size:0.95rem; color:var(--text-muted);">เลือกดูอวัยวะทั้งหมด:</h4>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${LessonsData.anatomyHotspots.map(h => `
                  <button class="btn btn-sm ${h.id === spot.id ? 'btn-primary' : 'btn-secondary'}" data-hid="${h.id}">
                    ${h.num}. ${escapeHtml(h.name.split(' (')[0])}
                  </button>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (ui.lessonSubTab === 'enzymes') {
      const filters = ['ทั้งหมด', 'คาร์โบไฮเดรต', 'โปรตีน', 'ไขมัน'];
      const rows = ui.enzymeFilter === 'ทั้งหมด'
        ? LessonsData.enzymes
        : LessonsData.enzymes.filter(e => e.nutrient === ui.enzymeFilter);

      bodyHtml = `
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">🧪 ตารางสรุปเอนไซม์ระบบย่อยอาหารครบทุกตัว (Master Sheet)</h3>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              ${filters.map(f => `
                <button class="btn btn-sm ${ui.enzymeFilter === f ? 'btn-primary' : 'btn-secondary'}" data-efilter="${f}">${f}</button>
              `).join('')}
            </div>
          </div>
          <div class="bio-table-wrap">
            <table class="bio-table">
              <thead>
                <tr>
                  <th>ชื่อเอนไซม์</th>
                  <th>แหล่งสร้าง</th>
                  <th>บริเวณทำงาน</th>
                  <th>หมู่สารอาหาร</th>
                  <th>สารตั้งต้น</th>
                  <th>ผลิตภัณฑ์ที่ได้</th>
                  <th>pH ที่เหมาะสม</th>
                </tr>
              </thead>
              <tbody>
                ${rows.map(e => `
                  <tr>
                    <td><strong>${escapeHtml(e.name)}</strong></td>
                    <td>${escapeHtml(e.source)}</td>
                    <td>${escapeHtml(e.site)}</td>
                    <td><span class="badge ${e.nutrient === 'คาร์โบไฮเดรต' ? 'badge-amber' : e.nutrient === 'โปรตีน' ? 'badge-orange' : 'badge-teal'}">${escapeHtml(e.nutrient)}</span></td>
                    <td>${escapeHtml(e.substrate)}</td>
                    <td><strong>${escapeHtml(e.product)}</strong></td>
                    <td><span class="badge badge-indigo">${escapeHtml(e.ph)}</span></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    mainEl.innerHTML = tabsHtml + bodyHtml;

    // Bind events
    mainEl.querySelectorAll('[data-ltab]').forEach(btn => {
      btn.onclick = () => {
        ui.lessonSubTab = btn.dataset.ltab;
        render();
      };
    });
    mainEl.querySelectorAll('[data-lid]').forEach(btn => {
      btn.onclick = () => {
        ui.activeLessonId = btn.dataset.lid;
        render();
      };
    });
    mainEl.querySelectorAll('[data-hid]').forEach(btn => {
      btn.onclick = () => {
        ui.activeHotspotId = btn.dataset.hid;
        render();
      };
    });
    mainEl.querySelectorAll('[data-efilter]').forEach(btn => {
      btn.onclick = () => {
        ui.enzymeFilter = btn.dataset.efilter;
        render();
      };
    });

    const markBtn = document.getElementById('markLessonDoneBtn');
    if (markBtn) {
      markBtn.onclick = () => {
        const newlyDone = Store.completeLesson(ui.activeLessonId);
        if (newlyDone) {
          showToast('🎉 เยี่ยมมาก! เรียนจบบทนี้แล้ว ได้รับ +35 XP');
        } else {
          showToast('✓ บทเรียนนี้ถูกบันทึกว่าเรียนจบแล้ว');
        }
        render();
      };
    }
    const nextBtn = document.getElementById('nextLessonBtn');
    if (nextBtn) {
      nextBtn.onclick = () => {
        const idx = LessonsData.lessons.findIndex(l => l.id === ui.activeLessonId);
        if (LessonsData.lessons[idx + 1]) {
          ui.activeLessonId = LessonsData.lessons[idx + 1].id;
          render();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      };
    }
    const toExBtn = document.getElementById('lessonToExerciseBtn');
    if (toExBtn) toExBtn.onclick = () => navigate('exercises');
  }

  /* ==================== 3. EXERCISES (5 MODES) ==================== */
  function initMatchingSet(idx) {
    ui.matchSetIdx = idx;
    const set = ExercisesData.matchingSets[idx];
    ui.matchLeftSel = null;
    ui.matchRightOrder = shuffleArray(set.pairs);
    ui.matchSolvedIds = [];
    ui.matchMistakes = 0;
    ui.matchCompleted = false;
  }

  function renderExercises() {
    const modes = [
      { id: 'flashcards', icon: '🃏', label: 'การ์ดทบทวน' },
      { id: 'mcq', icon: '✅', label: 'เลือกตอบด่วน' },
      { id: 'matching', icon: '🧩', label: 'จับคู่การ์ด' },
      { id: 'connect', icon: '🔗', label: 'โยงเส้นจับคู่' },
      { id: 'labeling', icon: '📍', label: 'ชี้ตำแหน่งบนภาพอวัยวะ' }
    ];

    const tabsHtml = `
      <div class="subtabs">
        ${modes.map(m => `
          <button class="subtab-btn ${ui.exerciseMode === m.id ? 'active' : ''}" data-emode="${m.id}">
            ${m.icon} ${m.label}
          </button>
        `).join('')}
      </div>
    `;

    let contentHtml = '';
    if (ui.exerciseMode === 'flashcards') contentHtml = buildFlashcardsHtml();
    else if (ui.exerciseMode === 'mcq') contentHtml = buildQuickMcqHtml();
    else if (ui.exerciseMode === 'matching') contentHtml = buildMatchingHtml();
    else if (ui.exerciseMode === 'connect') contentHtml = buildLineConnectHtml();
    else if (ui.exerciseMode === 'labeling') contentHtml = buildAnatomyLabelingHtml();

    mainEl.innerHTML = tabsHtml + contentHtml;

    mainEl.querySelectorAll('[data-emode]').forEach(btn => {
      btn.onclick = () => {
        ui.exerciseMode = btn.dataset.emode;
        if (ui.exerciseMode === 'matching' && ui.matchRightOrder.length === 0) {
          initMatchingSet(0);
        }
        render();
      };
    });

    if (ui.exerciseMode === 'flashcards') bindFlashcardsEvents();
    else if (ui.exerciseMode === 'mcq') bindQuickMcqEvents();
    else if (ui.exerciseMode === 'matching') bindMatchingEvents();
    else if (ui.exerciseMode === 'connect') bindLineConnectEvents();
    else if (ui.exerciseMode === 'labeling') bindAnatomyLabelingEvents();
  }

  /* --- 3.1 Flashcards --- */
  function getFilteredFlashcards() {
    return ui.fcCategory === 'ทั้งหมด'
      ? ExercisesData.flashcards
      : ExercisesData.flashcards.filter(c => c.cat === ui.fcCategory);
  }

  function buildFlashcardsHtml() {
    const s = Store.getState();
    const cats = ['ทั้งหมด', 'อวัยวะ', 'เอนไซม์', 'เซลล์และฮอร์โมน', 'การดูดซึมและโรค'];
    const cards = getFilteredFlashcards();
    if (ui.fcIndex >= cards.length) ui.fcIndex = 0;
    const card = cards[ui.fcIndex];
    const isMastered = s.masteredFlashcards.includes(card.id);

    return `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">🃏 การ์ดทบทวนคำศัพท์ &amp; กลไกสำคัญ (3D Flashcards)</h3>
          <span class="badge badge-green">จำได้แล้ว ${s.masteredFlashcards.length} / ${ExercisesData.flashcards.length} ใบ</span>
        </div>

        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;">
          ${cats.map(c => `
            <button class="btn btn-sm ${ui.fcCategory === c ? 'btn-primary' : 'btn-secondary'}" data-fccat="${c}">${c}</button>
          `).join('')}
        </div>

        <div style="text-align:center; font-size:0.9rem; color:var(--text-light);">
          ใบที่ ${ui.fcIndex + 1} จาก ${cards.length} • หมวด: <strong>${escapeHtml(card.cat)}</strong>
          ${isMastered ? ' • <span style="color:var(--success); font-weight:700;">✓ จำได้แล้ว</span>' : ''}
        </div>

        <div class="flashcard-scene">
          <div class="flashcard ${ui.fcFlipped ? 'flipped' : ''}" id="flashcardEl">
            <div class="flashcard-face flashcard-front">
              <span class="badge badge-teal">${escapeHtml(card.cat)}</span>
              <div class="flashcard-term">${escapeHtml(card.front)}</div>
              <div class="flashcard-hint">👆 คลิกที่การ์ดเพื่อพลิกดูคำอธิบาย</div>
            </div>
            <div class="flashcard-face flashcard-back">
              <span class="badge" style="background:rgba(255,255,255,0.2); color:#fff;">คำอธิบาย</span>
              <div style="font-size:1.12rem; line-height:1.7; margin-top:12px;">${escapeHtml(card.back)}</div>
            </div>
          </div>
        </div>

        <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap; margin-top:16px;">
          <button class="btn btn-secondary" id="fcPrevBtn">← ใบก่อนหน้า</button>
          <button class="btn btn-outline" id="fcRetryBtn">🔁 ทบทวนอีกครั้ง</button>
          <button class="btn btn-primary" id="fcMasterBtn">✓ จำได้แล้ว (+5 XP)</button>
          <button class="btn btn-secondary" id="fcNextBtn">ใบถัดไป →</button>
        </div>
      </div>
    `;
  }

  function bindFlashcardsEvents() {
    const cards = getFilteredFlashcards();
    const card = cards[ui.fcIndex];

    mainEl.querySelectorAll('[data-fccat]').forEach(btn => {
      btn.onclick = () => {
        ui.fcCategory = btn.dataset.fccat;
        ui.fcIndex = 0;
        ui.fcFlipped = false;
        render();
      };
    });
    document.getElementById('flashcardEl').onclick = () => {
      ui.fcFlipped = !ui.fcFlipped;
      document.getElementById('flashcardEl').classList.toggle('flipped', ui.fcFlipped);
    };
    document.getElementById('fcPrevBtn').onclick = () => {
      ui.fcIndex = (ui.fcIndex - 1 + cards.length) % cards.length;
      ui.fcFlipped = false;
      render();
    };
    document.getElementById('fcNextBtn').onclick = () => {
      ui.fcIndex = (ui.fcIndex + 1) % cards.length;
      ui.fcFlipped = false;
      render();
    };
    document.getElementById('fcRetryBtn').onclick = () => {
      Store.toggleFlashcardMastered(card.id, false);
      ui.fcIndex = (ui.fcIndex + 1) % cards.length;
      ui.fcFlipped = false;
      render();
    };
    document.getElementById('fcMasterBtn').onclick = () => {
      const added = Store.toggleFlashcardMastered(card.id, true);
      if (added) showToast('⭐ จำการ์ดได้เพิ่มอีก 1 ใบ (+5 XP)');
      ui.fcIndex = (ui.fcIndex + 1) % cards.length;
      ui.fcFlipped = false;
      render();
    };
  }

  /* --- 3.2 Quick MCQ Practice --- */
  function buildQuickMcqHtml() {
    const qs = ExercisesData.quickMcq;
    if (ui.mcqFinished) {
      const pct = Math.round((ui.mcqScore / qs.length) * 100);
      return `
        <div class="card" style="text-align:center; padding:34px 24px;">
          <div style="font-size:3rem; margin-bottom:10px;">${pct >= 80 ? '🏆' : pct >= 60 ? '👍' : '💪'}</div>
          <h3 style="font-size:1.4rem;">ทำแบบฝึกเลือกตอบด่วนครบ ${qs.length} ข้อแล้ว!</h3>
          <p style="font-size:1.15rem; margin:10px 0 18px;">
            คะแนนที่ได้: <strong style="color:var(--primary); font-size:1.45rem;">${ui.mcqScore} / ${qs.length} (${pct}%)</strong>
          </p>
          <p style="color:var(--text-light); margin-bottom:20px;">ระบบบันทึกคะแนนลงในกราฟพัฒนาการเรียบร้อยแล้ว</p>
          <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
            <button class="btn btn-primary" id="mcqRestartBtn">🔁 ทำใหม่อีกครั้ง</button>
            <button class="btn btn-secondary" id="mcqToAnalyticsBtn">📈 ดูกราฟพัฒนาการ</button>
          </div>
        </div>
      `;
    }

    const q = qs[ui.mcqIndex];
    const letters = ['ก', 'ข', 'ค', 'ง'];
    return `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">✅ แบบฝึกเลือกตอบด่วนพร้อมเฉลยทันที</h3>
          <span class="badge badge-teal">ข้อ ${ui.mcqIndex + 1} / ${qs.length} • ถูก ${ui.mcqScore} ข้อ</span>
        </div>
        <div class="progress-track" style="margin-bottom:18px;">
          <div class="progress-fill" style="width:${Math.round(((ui.mcqIndex + (ui.mcqAnswered ? 1 : 0)) / qs.length) * 100)}%; background:var(--primary);"></div>
        </div>
        <h4 style="font-size:1.1rem; line-height:1.6;">${escapeHtml(q.q)}</h4>
        <div class="option-list">
          ${q.options.map((opt, idx) => {
            let cls = '';
            if (ui.mcqAnswered) {
              if (idx === q.answer) cls = 'correct';
              else if (idx === ui.mcqSelected) cls = 'wrong';
            }
            return `
              <button class="option-btn ${cls}" data-mcqopt="${idx}" ${ui.mcqAnswered ? 'disabled' : ''}>
                <span class="option-letter">${letters[idx]}</span>
                <span>${escapeHtml(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>

        ${ui.mcqAnswered ? `
          <div class="explanation-box ${ui.mcqSelected === q.answer ? '' : 'is-wrong'}">
            <strong>${ui.mcqSelected === q.answer ? '✅ ถูกต้อง!' : '❌ ยังไม่ถูก — คำตอบที่ถูกคือข้อ ' + letters[q.answer]}</strong><br/>
            ${escapeHtml(q.explain)}
          </div>
          <div style="display:flex; justify-content:flex-end; margin-top:16px;">
            <button class="btn btn-primary" id="mcqNextBtn">
              ${ui.mcqIndex + 1 < qs.length ? 'ข้อถัดไป →' : 'สรุปคะแนนและบันทึกผล →'}
            </button>
          </div>
        ` : ''}
      </div>
    `;
  }

  function bindQuickMcqEvents() {
    const qs = ExercisesData.quickMcq;
    if (ui.mcqFinished) {
      document.getElementById('mcqRestartBtn').onclick = () => {
        ui.mcqIndex = 0;
        ui.mcqAnswered = false;
        ui.mcqSelected = null;
        ui.mcqScore = 0;
        ui.mcqTopicRes = {};
        ui.mcqFinished = false;
        render();
      };
      document.getElementById('mcqToAnalyticsBtn').onclick = () => navigate('analytics');
      return;
    }

    const q = qs[ui.mcqIndex];
    mainEl.querySelectorAll('[data-mcqopt]').forEach(btn => {
      btn.onclick = () => {
        if (ui.mcqAnswered) return;
        const idx = Number(btn.dataset.mcqopt);
        ui.mcqAnswered = true;
        ui.mcqSelected = idx;
        if (!ui.mcqTopicRes[q.topic]) ui.mcqTopicRes[q.topic] = { correct: 0, total: 0 };
        ui.mcqTopicRes[q.topic].total += 1;
        if (idx === q.answer) {
          ui.mcqScore += 1;
          ui.mcqTopicRes[q.topic].correct += 1;
        }
        render();
      };
    });

    const nextBtn = document.getElementById('mcqNextBtn');
    if (nextBtn) {
      nextBtn.onclick = () => {
        if (ui.mcqIndex + 1 < qs.length) {
          ui.mcqIndex += 1;
          ui.mcqAnswered = false;
          ui.mcqSelected = null;
        } else {
          ui.mcqFinished = true;
          const entry = Store.recordAttempt({
            category: 'exercise',
            subType: 'เลือกตอบด่วน',
            itemId: 'ex_quick_mcq',
            title: 'แบบฝึกเลือกตอบด่วน (15 ข้อ)',
            score: ui.mcqScore,
            total: qs.length,
            topicResults: ui.mcqTopicRes
          });
          showToast(`🎯 บันทึกผลแล้ว! ได้ ${entry.percent}% (+${entry.xpEarned} XP)`);
        }
        render();
      };
    }
  }

  /* --- 3.3 Visual Card Matching --- */
  function buildMatchingHtml() {
    if (ui.matchRightOrder.length === 0) initMatchingSet(ui.matchSetIdx);
    const set = ExercisesData.matchingSets[ui.matchSetIdx];

    return `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">🧩 เกมจับคู่การ์ดอวัยวะ เอนไซม์ และคำอธิบาย</h3>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            ${ExercisesData.matchingSets.map((ms, i) => `
              <button class="btn btn-sm ${ui.matchSetIdx === i ? 'btn-primary' : 'btn-secondary'}" data-mset="${i}">ชุดที่ ${i + 1}</button>
            `).join('')}
          </div>
        </div>

        <p style="color:var(--text-muted); margin-bottom:14px;">
          <strong>${escapeHtml(set.title)}</strong> — คลิกเลือกการ์ดฝั่งซ้าย 1 ใบ แล้วคลิกคำอธิบายที่ตรงกันฝั่งขวา
          (จับคู่ได้แล้ว ${ui.matchSolvedIds.length}/${set.pairs.length} • พลาด ${ui.matchMistakes} ครั้ง)
        </p>

        ${ui.matchCompleted ? `
          <div class="explanation-box" style="margin-bottom:16px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
            <div><strong>🎉 จับคู่ครบทุกคู่แล้ว!</strong> พลาดทั้งหมด ${ui.matchMistakes} ครั้ง บันทึกคะแนนพัฒนาการเรียบร้อย</div>
            <button class="btn btn-primary btn-sm" id="matchReplayBtn">🔁 เล่นชุดนี้อีกครั้ง</button>
          </div>
        ` : ''}

        <div class="match-board">
          <div class="match-col">
            <div style="font-weight:700; color:var(--primary); font-size:0.9rem;">ฝั่งซ้าย: อวัยวะ / สารสำคัญ</div>
            ${set.pairs.map(p => {
              const solved = ui.matchSolvedIds.includes(p.id);
              const sel = ui.matchLeftSel === p.id;
              return `
                <button class="match-card ${solved ? 'matched' : ''} ${sel ? 'selected' : ''}" data-mleft="${p.id}" ${solved ? 'disabled' : ''}>
                  <div class="match-visual-icon">${p.icon}</div>
                  <div><strong>${escapeHtml(p.left)}</strong></div>
                </button>
              `;
            }).join('')}
          </div>

          <div class="match-col">
            <div style="font-weight:700; color:var(--indigo); font-size:0.9rem;">ฝั่งขวา: คำอธิบาย / หน้าที่</div>
            ${ui.matchRightOrder.map(p => {
              const solved = ui.matchSolvedIds.includes(p.id);
              return `
                <button class="match-card ${solved ? 'matched' : ''}" data-mright="${p.id}" ${solved ? 'disabled' : ''}>
                  <div>${escapeHtml(p.right)}</div>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function bindMatchingEvents() {
    const set = ExercisesData.matchingSets[ui.matchSetIdx];

    mainEl.querySelectorAll('[data-mset]').forEach(btn => {
      btn.onclick = () => {
        initMatchingSet(Number(btn.dataset.mset));
        render();
      };
    });

    const replayBtn = document.getElementById('matchReplayBtn');
    if (replayBtn) {
      replayBtn.onclick = () => {
        initMatchingSet(ui.matchSetIdx);
        render();
      };
    }

    mainEl.querySelectorAll('[data-mleft]').forEach(btn => {
      btn.onclick = () => {
        ui.matchLeftSel = btn.dataset.mleft;
        render();
      };
    });

    mainEl.querySelectorAll('[data-mright]').forEach(btn => {
      btn.onclick = () => {
        if (!ui.matchLeftSel) {
          showToast('👆 กรุณาเลือกการ์ดฝั่งซ้ายก่อนนะ');
          return;
        }
        const rightId = btn.dataset.mright;
        if (ui.matchLeftSel === rightId) {
          ui.matchSolvedIds.push(rightId);
          ui.matchLeftSel = null;
          if (ui.matchSolvedIds.length === set.pairs.length) {
            ui.matchCompleted = true;
            const totalPairs = set.pairs.length;
            const score = Math.max(1, totalPairs - Math.min(totalPairs - 1, Math.floor(ui.matchMistakes / 2)));
            const entry = Store.recordAttempt({
              category: 'exercise',
              subType: 'จับคู่การ์ด',
              itemId: set.id,
              title: set.title,
              score,
              total: totalPairs,
              topicResults: { [set.topic]: { correct: score, total: totalPairs } }
            });
            showToast(`🧩 ยอดเยี่ยม! จับคู่ครบแล้ว ได้ ${entry.percent}% (+${entry.xpEarned} XP)`);
          }
          render();
        } else {
          ui.matchMistakes += 1;
          btn.classList.add('wrong-shake');
          setTimeout(() => btn.classList.remove('wrong-shake'), 380);
          showToast('❌ ยังไม่ตรงคู่ ลองดูใหม่อีกครั้งนะ!');
        }
      };
    });
  }

  /* --- 3.4 Interactive Line-Connecting (โยงเส้นจับคู่ SVG) --- */
  function buildLineConnectHtml() {
    const stage = ExercisesData.lineConnectStages[ui.connectStageIdx];
    const connectedCount = Object.keys(ui.connectPairs).length;

    let scoreBanner = '';
    if (ui.connectChecked) {
      let correct = 0;
      stage.leftItems.forEach(l => {
        const chosenR = ui.connectPairs[l.id];
        const rObj = stage.rightItems.find(r => r.id === chosenR);
        if (rObj && rObj.matchLeft === l.id) correct++;
      });
      const pct = Math.round((correct / stage.leftItems.length) * 100);
      scoreBanner = `
        <div class="explanation-box ${pct === 100 ? '' : 'is-wrong'}" style="margin-bottom:14px;">
          <strong>ผลการโยงเส้น: ถูก ${correct} / ${stage.leftItems.length} คู่ (${pct}%)</strong> — เส้นสีเขียวคือถูกต้อง เส้นสีแดงคือยังผิด
        </div>
      `;
    }

    return `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">🔗 เกมโยงเส้นจับคู่ (Interactive Line Connect)</h3>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            ${ExercisesData.lineConnectStages.map((st, idx) => `
              <button class="btn btn-sm ${ui.connectStageIdx === idx ? 'btn-primary' : 'btn-secondary'}" data-cstage="${idx}">ด่าน ${idx + 1}</button>
            `).join('')}
          </div>
        </div>

        <p style="color:var(--text-muted); margin-bottom:12px;">
          <strong>${escapeHtml(stage.title)}</strong> — คลิกหัวข้อฝั่งซ้าย 1 จุด แล้วคลิกฝั่งขวาเพื่อลากเส้นโยงจับคู่ (${connectedCount}/${stage.leftItems.length} เส้น)
        </p>

        ${scoreBanner}

        <div class="connect-container" id="connectBoard">
          <svg class="connect-svg" id="connectSvg"></svg>

          <div class="connect-col">
            ${stage.leftItems.map(l => {
              const isAct = ui.connectActiveLeft === l.id;
              const chosenR = ui.connectPairs[l.id];
              let cls = '';
              if (ui.connectChecked && chosenR) {
                const rObj = stage.rightItems.find(r => r.id === chosenR);
                cls = (rObj && rObj.matchLeft === l.id) ? 'correct-node' : 'wrong-node';
              } else if (isAct) cls = 'active-node';
              else if (chosenR) cls = 'connected-node';

              return `
                <button class="connect-node ${cls}" data-cleft="${l.id}">
                  <span><strong>${escapeHtml(l.text)}</strong></span>
                  <span class="connect-dot" data-ldot="${l.id}"></span>
                </button>
              `;
            }).join('')}
          </div>

          <div></div>

          <div class="connect-col">
            ${stage.rightItems.map(r => {
              const matchedLeft = Object.keys(ui.connectPairs).find(k => ui.connectPairs[k] === r.id);
              let cls = '';
              if (ui.connectChecked && matchedLeft) {
                cls = (r.matchLeft === matchedLeft) ? 'correct-node' : 'wrong-node';
              } else if (matchedLeft) cls = 'connected-node';

              return `
                <button class="connect-node ${cls}" data-cright="${r.id}">
                  <span class="connect-dot" data-rdot="${r.id}"></span>
                  <span style="flex:1; text-align:left;">${escapeHtml(r.text)}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-top:18px;">
          <button class="btn btn-secondary" id="connectResetBtn">↺ ล้างเส้นทั้งหมด</button>
          <button class="btn btn-primary" id="connectCheckBtn" ${connectedCount < stage.leftItems.length ? 'disabled' : ''}>
            ✓ ตรวจคำตอบโยงเส้น
          </button>
        </div>
      </div>
    `;
  }

  function drawConnectLines() {
    const board = document.getElementById('connectBoard');
    const svg = document.getElementById('connectSvg');
    if (!board || !svg) return;

    const stage = ExercisesData.lineConnectStages[ui.connectStageIdx];
    const bRect = board.getBoundingClientRect();
    let paths = '';

    Object.keys(ui.connectPairs).forEach(lId => {
      const rId = ui.connectPairs[lId];
      const lDot = board.querySelector(`[data-ldot="${lId}"]`);
      const rDot = board.querySelector(`[data-rdot="${rId}"]`);
      if (!lDot || !rDot) return;

      const lRect = lDot.getBoundingClientRect();
      const rRect = rDot.getBoundingClientRect();
      const x1 = lRect.left + lRect.width / 2 - bRect.left;
      const y1 = lRect.top + lRect.height / 2 - bRect.top;
      const x2 = rRect.left + rRect.width / 2 - bRect.left;
      const y2 = rRect.top + rRect.height / 2 - bRect.top;
      const cx = (x1 + x2) / 2;

      let stroke = '#4f46e5';
      if (ui.connectChecked) {
        const rObj = stage.rightItems.find(r => r.id === rId);
        stroke = (rObj && rObj.matchLeft === lId) ? '#10b981' : '#ef4444';
      }

      paths += `<path d="M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}" fill="none" stroke="${stroke}" stroke-width="3.5" stroke-linecap="round" />`;
    });

    svg.innerHTML = paths;
  }

  function bindLineConnectEvents() {
    const stage = ExercisesData.lineConnectStages[ui.connectStageIdx];

    mainEl.querySelectorAll('[data-cstage]').forEach(btn => {
      btn.onclick = () => {
        ui.connectStageIdx = Number(btn.dataset.cstage);
        ui.connectActiveLeft = null;
        ui.connectPairs = {};
        ui.connectChecked = false;
        render();
      };
    });

    mainEl.querySelectorAll('[data-cleft]').forEach(btn => {
      btn.onclick = () => {
        if (ui.connectChecked) return;
        ui.connectActiveLeft = btn.dataset.cleft;
        render();
      };
    });

    mainEl.querySelectorAll('[data-cright]').forEach(btn => {
      btn.onclick = () => {
        if (ui.connectChecked) return;
        if (!ui.connectActiveLeft) {
          showToast('👆 คลิกเลือกหัวข้อฝั่งซ้ายก่อน แล้วค่อยคลิกฝั่งขวาเพื่อโยงเส้น');
          return;
        }
        const rId = btn.dataset.cright;
        // Remove previous left connected to this right node so 1-to-1
        Object.keys(ui.connectPairs).forEach(k => {
          if (ui.connectPairs[k] === rId) delete ui.connectPairs[k];
        });
        ui.connectPairs[ui.connectActiveLeft] = rId;
        ui.connectActiveLeft = null;
        render();
      };
    });

    document.getElementById('connectResetBtn').onclick = () => {
      ui.connectActiveLeft = null;
      ui.connectPairs = {};
      ui.connectChecked = false;
      render();
    };

    document.getElementById('connectCheckBtn').onclick = () => {
      ui.connectChecked = true;
      let correct = 0;
      stage.leftItems.forEach(l => {
        const chosenR = ui.connectPairs[l.id];
        const rObj = stage.rightItems.find(r => r.id === chosenR);
        if (rObj && rObj.matchLeft === l.id) correct++;
      });
      const entry = Store.recordAttempt({
        category: 'exercise',
        subType: 'โยงเส้นจับคู่',
        itemId: stage.id,
        title: stage.title,
        score: correct,
        total: stage.leftItems.length,
        topicResults: { [stage.topic]: { correct, total: stage.leftItems.length } }
      });
      showToast(`🔗 ตรวจโยงเส้นแล้ว! ได้ ${entry.percent}% (+${entry.xpEarned} XP)`);
      render();
    };

    requestAnimationFrame(drawConnectLines);
  }

  /* --- 3.5 Interactive Anatomy Pin Labeling --- */
  function buildAnatomyLabelingHtml() {
    const targets = ExercisesData.anatomyQuizTargets;
    const answeredCount = Object.keys(ui.labelAnswers).filter(k => ui.labelAnswers[k]).length;

    let resultBanner = '';
    if (ui.labelChecked) {
      let correct = 0;
      targets.forEach(t => {
        if (ui.labelAnswers[t.pinNum] === t.correctId) correct++;
      });
      const pct = Math.round((correct / targets.length) * 100);
      resultBanner = `
        <div class="explanation-box ${pct >= 80 ? '' : 'is-wrong'}" style="margin-bottom:14px;">
          <strong>ผลการชี้ตำแหน่งอวัยวะบนภาพ: ถูก ${correct} / ${targets.length} จุด (${pct}%)</strong> — หมุดสีเขียวคือตอบถูก หมุดสีแดงคือตอบผิด
        </div>
      `;
    }

    return `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">📍 แบบฝึกจับคู่ภาพกับตำแหน่งอวัยวะ (Anatomy Labeling)</h3>
          <span class="badge badge-teal">เลือกแล้ว ${answeredCount} / ${targets.length} ตำแหน่ง</span>
        </div>
        <p style="color:var(--text-muted); margin-bottom:14px;">
          ดูหมายเลข 1–10 บนภาพระบบย่อยอาหารด้านซ้าย แล้วเลือกชื่ออวัยวะให้ตรงกับแต่ละหมายเลขทางด้านขวา
        </p>

        ${resultBanner}

        <div class="anatomy-explorer">
          <div class="anatomy-stage">
            <img src="assets/images/digestive-overview.jpg" alt="แบบฝึกชี้ตำแหน่งอวัยวะ" />
            ${LessonsData.anatomyHotspots.map(h => {
              let pinCls = ui.labelActivePin === h.num ? 'active' : '';
              if (ui.labelChecked) {
                pinCls = ui.labelAnswers[h.num] === h.id ? 'correct' : 'wrong';
              }
              return `
                <button class="hotspot-pin ${pinCls}" style="left:${h.x}%; top:${h.y}%;" data-lpin="${h.num}">${h.num}</button>
              `;
            }).join('')}
          </div>

          <div style="display:flex; flex-direction:column; gap:10px;">
            ${targets.map(t => {
              const val = ui.labelAnswers[t.pinNum] || '';
              let selCls = '';
              if (ui.labelChecked) {
                selCls = val === t.correctId ? 'correct' : 'wrong';
              }
              return `
                <div style="display:grid; grid-template-columns:80px 1fr; gap:10px; align-items:center;">
                  <span class="badge ${ui.labelActivePin === t.pinNum ? 'badge-orange' : 'badge-teal'}" style="justify-content:center;">จุดที่ ${t.pinNum}</span>
                  <div>
                    <select class="ws-select ${selCls}" data-lselect="${t.pinNum}" ${ui.labelChecked ? 'disabled' : ''}>
                      <option value="">-- เลือกชื่ออวัยวะสำหรับจุดที่ ${t.pinNum} --</option>
                      ${targets.map(opt => `<option value="${opt.correctId}" ${val === opt.correctId ? 'selected' : ''}>${escapeHtml(opt.label)}</option>`).join('')}
                    </select>
                    ${ui.labelChecked && val !== t.correctId ? `<div style="font-size:0.8rem; color:var(--danger); margin-top:2px;">เฉลย: ${escapeHtml(t.label)}</div>` : ''}
                  </div>
                </div>
              `;
            }).join('')}

            <div style="display:flex; justify-content:space-between; gap:10px; margin-top:12px;">
              <button class="btn btn-secondary" id="labelResetBtn">↺ ทำใหม่</button>
              <button class="btn btn-primary" id="labelCheckBtn" ${ui.labelChecked ? 'disabled' : ''}>✓ ตรวจคำตอบทั้ง 10 จุด</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function bindAnatomyLabelingEvents() {
    const targets = ExercisesData.anatomyQuizTargets;

    mainEl.querySelectorAll('[data-lpin]').forEach(btn => {
      btn.onclick = () => {
        ui.labelActivePin = Number(btn.dataset.lpin);
        render();
      };
    });

    mainEl.querySelectorAll('[data-lselect]').forEach(sel => {
      sel.onchange = () => {
        const pinNum = Number(sel.dataset.lselect);
        ui.labelAnswers[pinNum] = sel.value;
        ui.labelActivePin = pinNum;
        render();
      };
    });

    document.getElementById('labelResetBtn').onclick = () => {
      ui.labelAnswers = {};
      ui.labelChecked = false;
      ui.labelActivePin = 1;
      render();
    };

    document.getElementById('labelCheckBtn').onclick = () => {
      ui.labelChecked = true;
      let correct = 0;
      targets.forEach(t => {
        if (ui.labelAnswers[t.pinNum] === t.correctId) correct++;
      });
      const entry = Store.recordAttempt({
        category: 'exercise',
        subType: 'ชี้ตำแหน่งอวัยวะ',
        itemId: 'ex_anatomy_labeling',
        title: 'จับคู่ภาพกับตำแหน่งอวัยวะ (10 จุด)',
        score: correct,
        total: targets.length,
        topicResults: { overview: { correct, total: targets.length } }
      });
      showToast(`📍 ตรวจตำแหน่งอวัยวะแล้ว! ได้ ${entry.percent}% (+${entry.xpEarned} XP)`);
      render();
    };
  }

  /* ==================== 4. ONLINE WORKSHEETS VIEW ==================== */
  function renderWorksheets() {
    const s = Store.getState();
    const ws = WorksheetsData.find(w => w.id === ui.activeWsId) || WorksheetsData[0];
    const ansMap = ui.wsAnswers[ws.id] || {};
    const isChecked = !!ui.wsChecked[ws.id];

    let scoreSummary = '';
    if (isChecked) {
      let correct = 0;
      ws.items.forEach(it => {
        if (ansMap[it.id] === it.answer) correct++;
      });
      const pct = Math.round((correct / ws.items.length) * 100);
      scoreSummary = `
        <div class="explanation-box ${pct >= 70 ? '' : 'is-wrong'}" style="margin-bottom:16px;">
          <strong>ผลการตรวจ${escapeHtml(ws.title)}: ได้ ${correct} / ${ws.items.length} คะแนน (${pct}%)</strong> — บันทึกลงประวัติพัฒนาการแล้ว
        </div>
      `;
    }

    mainEl.innerHTML = `
      <div class="subtabs no-print">
        ${WorksheetsData.map(w => {
          const best = s.completedWorksheets[w.id];
          return `
            <button class="subtab-btn ${w.id === ws.id ? 'active' : ''}" data-wsid="${w.id}">
              📝 ใบงานที่ ${w.number} ${best !== undefined ? `(${best}%)` : ''}
            </button>
          `;
        }).join('')}
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <span class="badge badge-orange">ใบงานออนไลน์ชุดที่ ${ws.number}</span>
            <h3 style="font-size:1.25rem; margin-top:6px;">${escapeHtml(ws.title)}</h3>
            <p style="color:var(--text-light); font-size:0.9rem;">${escapeHtml(ws.subtitle)}</p>
          </div>
          <button class="btn btn-secondary btn-sm no-print" id="printWsBtn">🖨️ พิมพ์ใบงาน</button>
        </div>

        <div class="lesson-hero-img-wrap" style="padding:10px; margin-bottom:16px;">
          <img src="${ws.image}" alt="${escapeHtml(ws.title)}" style="max-height:220px;" />
        </div>

        ${scoreSummary}

        <div style="display:flex; flex-direction:column; gap:14px;">
          ${ws.items.map(it => {
            const val = ansMap[it.id] || '';
            let cls = '';
            if (isChecked) cls = val === it.answer ? 'correct' : 'wrong';
            return `
              <div style="padding:14px 16px; border:1px solid var(--border); border-radius:14px; background:var(--surface-alt);">
                <label class="form-label">${escapeHtml(it.prompt)}</label>
                <select class="ws-select ${cls}" data-wsitem="${it.id}" ${isChecked ? 'disabled' : ''}>
                  <option value="">-- เลือกคำตอบที่ถูกต้อง --</option>
                  ${it.options.map(opt => `<option value="${escapeHtml(opt)}" ${val === opt ? 'selected' : ''}>${escapeHtml(opt)}</option>`).join('')}
                </select>
                ${isChecked && val !== it.answer ? `<div style="font-size:0.86rem; color:var(--danger); margin-top:6px;"><strong>เฉลย:</strong> ${escapeHtml(it.answer)}</div>` : ''}
              </div>
            `;
          }).join('')}
        </div>

        <div class="no-print" style="display:flex; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-top:20px;">
          <button class="btn btn-secondary" id="wsResetBtn">↺ ล้างคำตอบทำใหม่</button>
          <button class="btn btn-primary" id="wsSubmitBtn" ${isChecked ? 'disabled' : ''}>✓ ส่งตรวจใบงานและบันทึกคะแนน</button>
        </div>
      </div>
    `;

    mainEl.querySelectorAll('[data-wsid]').forEach(btn => {
      btn.onclick = () => {
        ui.activeWsId = btn.dataset.wsid;
        render();
      };
    });

    mainEl.querySelectorAll('[data-wsitem]').forEach(sel => {
      sel.onchange = () => {
        if (!ui.wsAnswers[ws.id]) ui.wsAnswers[ws.id] = {};
        ui.wsAnswers[ws.id][sel.dataset.wsitem] = sel.value;
      };
    });

    document.getElementById('printWsBtn').onclick = () => window.print();

    document.getElementById('wsResetBtn').onclick = () => {
      ui.wsAnswers[ws.id] = {};
      ui.wsChecked[ws.id] = false;
      render();
    };

    document.getElementById('wsSubmitBtn').onclick = () => {
      const curAns = ui.wsAnswers[ws.id] || {};
      const unanswered = ws.items.filter(it => !curAns[it.id]).length;
      if (unanswered > 0) {
        showToast(`⚠️ ยังเหลืออีก ${unanswered} ข้อที่ยังไม่ได้เลือกคำตอบ`);
        return;
      }
      ui.wsChecked[ws.id] = true;
      let correct = 0;
      ws.items.forEach(it => {
        if (curAns[it.id] === it.answer) correct++;
      });
      const entry = Store.recordAttempt({
        category: 'worksheet',
        subType: 'ใบงานออนไลน์',
        itemId: ws.id,
        title: ws.title,
        score: correct,
        total: ws.items.length,
        topicResults: { [ws.topic]: { correct, total: ws.items.length } }
      });
      showToast(`📝 ส่งใบงานสำเร็จ! ได้ ${entry.percent}% (+${entry.xpEarned} XP)`);
      render();
    };
  }

  /* ==================== 5. TIERED EXAMS VIEW (48 QUESTIONS) ==================== */
  function startExam(examId) {
    stopExamTimer();
    const exam = ExamsData.find(e => e.id === examId);
    if (!exam) return;
    ui.activeExamId = examId;
    ui.examQIdx = 0;
    ui.examAnswers = {};
    ui.examSubmitted = false;
    ui.examLastEntry = null;
    ui.examTimerSec = exam.timeMinutes * 60;

    ui.examTimerHandle = setInterval(() => {
      if (ui.examTimerSec > 0) {
        ui.examTimerSec -= 1;
        const el = document.getElementById('examTimerLabel');
        if (el) {
          const m = Math.floor(ui.examTimerSec / 60);
          const sec = String(ui.examTimerSec % 60).padStart(2, '0');
          el.textContent = `⏱ ${m}:${sec}`;
        }
      } else {
        stopExamTimer();
        submitActiveExam();
      }
    }, 1000);

    render();
  }

  function submitActiveExam() {
    stopExamTimer();
    const exam = ExamsData.find(e => e.id === ui.activeExamId);
    if (!exam || ui.examSubmitted) return;

    let correct = 0;
    const topicResults = {};
    exam.questions.forEach(q => {
      if (!topicResults[q.topic]) topicResults[q.topic] = { correct: 0, total: 0 };
      topicResults[q.topic].total += 1;
      if (ui.examAnswers[q.id] === q.answer) {
        correct += 1;
        topicResults[q.topic].correct += 1;
      }
    });

    ui.examSubmitted = true;
    ui.examLastEntry = Store.recordAttempt({
      category: 'exam',
      subType: `ข้อสอบระดับ ${exam.level}`,
      itemId: exam.id,
      title: exam.title,
      score: correct,
      total: exam.questions.length,
      topicResults
    });
    showToast(`🎯 ส่งข้อสอบแล้ว! ได้ ${ui.examLastEntry.percent}% (+${ui.examLastEntry.xpEarned} XP)`);
    render();
  }

  function renderExams() {
    const s = Store.getState();

    // Exam Lobby
    if (!ui.activeExamId) {
      mainEl.innerHTML = `
        <div class="concept-box" style="margin-bottom:20px;">
          <strong>เส้นทางพัฒนาสู่คะแนนเต็ม:</strong> แนะนำให้ทำเรียงจาก <strong>ระดับ 1 → ระดับ 2 → ระดับ 3 → ระดับ 4 (A-Level)</strong> เพื่อสร้างความมั่นใจจากง่ายไปยาก ทุกครั้งที่สอบซ้ำระบบจะเปรียบเทียบพัฒนาการให้เห็นทันที!
        </div>

        <div class="grid-2">
          ${ExamsData.map(ex => {
            const best = s.examBestScores[ex.id];
            const tries = s.attempts.filter(a => a.category === 'exam' && a.itemId === ex.id).length;
            return `
              <div class="card" style="display:flex; flex-direction:column; justify-content:space-between; gap:14px;">
                <div>
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
                    <span class="badge ${ex.badgeClass}">${escapeHtml(ex.badge)}</span>
                    ${best !== undefined ? `<span class="badge badge-green">สูงสุด: ${best}% (${tries} ครั้ง)</span>` : '<span class="badge" style="background:#f1f5f9; color:#64748b;">ยังไม่เคยสอบ</span>'}
                  </div>
                  <h3 style="font-size:1.12rem; margin-bottom:6px;">${escapeHtml(ex.title)}</h3>
                  <p style="font-size:0.9rem; color:var(--text-muted);">${escapeHtml(ex.desc)}</p>
                </div>
                <div style="display:flex; justify-content:space-between; align-items:center; padding-top:12px; border-top:1px solid var(--border);">
                  <span style="font-size:0.84rem; color:var(--text-light);">📋 ${ex.questions.length} ข้อ • ⏱ ${ex.timeMinutes} นาที</span>
                  <button class="btn btn-primary btn-sm" data-startexam="${ex.id}">
                    ${best !== undefined ? 'สอบอีกครั้งเพื่อทำลายสถิติ →' : 'เริ่มทำข้อสอบ →'}
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;

      mainEl.querySelectorAll('[data-startexam]').forEach(btn => {
        btn.onclick = () => startExam(btn.dataset.startexam);
      });
      return;
    }

    const exam = ExamsData.find(e => e.id === ui.activeExamId);
    const letters = ['ก', 'ข', 'ค', 'ง'];

    // Exam Result & Review Screen
    if (ui.examSubmitted && ui.examLastEntry) {
      const e = ui.examLastEntry;
      const deltaBadge = e.delta !== null
        ? (e.delta > 0
            ? `<span class="badge badge-green">▲ ดีขึ้น +${e.delta}% จากครั้งก่อน!</span>`
            : e.delta < 0
              ? `<span class="badge badge-red">▼ ลดลง ${e.delta}% จากครั้งก่อน</span>`
              : `<span class="badge badge-teal">= เท่ากับครั้งก่อน</span>`)
        : '<span class="badge badge-indigo">การสอบครั้งแรกในชุดนี้</span>';

      mainEl.innerHTML = `
        <div class="card" style="text-align:center; margin-bottom:20px;">
          <div style="font-size:3rem;">${e.percent >= 80 ? '🏆' : e.percent >= 60 ? '🎯' : '📚'}</div>
          <h3 style="font-size:1.4rem; margin:6px 0;">${escapeHtml(exam.title)}</h3>
          <div style="font-size:2rem; font-weight:700; color:var(--primary); font-family:var(--font-heading);">
            ${e.score} / ${e.total} คะแนน (${e.percent}%)
          </div>
          <div style="margin:10px 0 18px; display:flex; justify-content:center; gap:8px; flex-wrap:wrap;">
            ${deltaBadge}
            <span class="badge badge-orange">ได้รับ +${e.xpEarned} XP</span>
          </div>
          <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
            <button class="btn btn-primary" id="examRetryBtn">🔁 สอบชุดนี้อีกครั้ง</button>
            <button class="btn btn-secondary" id="examBackLobbyBtn">← กลับหน้าคลังข้อสอบ</button>
            <button class="btn btn-outline" id="examToAnalyticsBtn">📈 ดูกราฟพัฒนาการ</button>
          </div>
        </div>

        <div class="card">
          <h3 class="card-title" style="margin-bottom:16px;">📋 เฉลยละเอียดทุกข้อ (${exam.questions.length} ข้อ)</h3>
          <div style="display:flex; flex-direction:column; gap:16px;">
            ${exam.questions.map((q, idx) => {
              const picked = ui.examAnswers[q.id];
              const ok = picked === q.answer;
              return `
                <div style="padding:16px; border-radius:14px; border:1.5px solid ${ok ? '#bbf7d0' : '#fecaca'}; background:${ok ? '#f0fdf4' : '#fef2f2'};">
                  <div style="font-weight:700; margin-bottom:8px; white-space:pre-line;">
                    ข้อ ${idx + 1}. ${escapeHtml(q.q)}
                  </div>
                  <div style="font-size:0.92rem; margin-bottom:6px;">
                    คำตอบของคุณ: <strong>${picked !== undefined ? `${letters[picked]}. ${escapeHtml(q.options[picked])}` : 'ไม่ได้ตอบ'}</strong>
                    ${ok ? ' ✅' : ` ❌ | เฉลยที่ถูก: <strong style="color:#047857;">${letters[q.answer]}. ${escapeHtml(q.options[q.answer])}</strong>`}
                  </div>
                  <div style="font-size:0.88rem; color:var(--text-muted); background:#fff; padding:10px 12px; border-radius:10px; border:1px solid var(--border);">
                    <strong>คำอธิบาย:</strong> ${escapeHtml(q.explain)}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;

      document.getElementById('examRetryBtn').onclick = () => startExam(exam.id);
      document.getElementById('examBackLobbyBtn').onclick = () => { ui.activeExamId = null; render(); };
      document.getElementById('examToAnalyticsBtn').onclick = () => { ui.activeExamId = null; navigate('analytics'); };
      return;
    }

    // Active Exam Runner
    const q = exam.questions[ui.examQIdx];
    const m = Math.floor(ui.examTimerSec / 60);
    const sec = String(ui.examTimerSec % 60).padStart(2, '0');
    const answeredCount = Object.keys(ui.examAnswers).length;

    mainEl.innerHTML = `
      <div class="card">
        <div class="card-header">
          <div>
            <span class="badge ${exam.badgeClass}">${escapeHtml(exam.badge)}</span>
            <h3 style="font-size:1.15rem; margin-top:4px;">${escapeHtml(exam.title)}</h3>
          </div>
          <div style="display:flex; gap:8px; align-items:center;">
            <span class="badge badge-orange" id="examTimerLabel">⏱ ${m}:${sec}</span>
            <button class="btn btn-secondary btn-sm" id="examExitBtn">ออกจากข้อสอบ</button>
          </div>
        </div>

        <div class="q-nav-grid">
          ${exam.questions.map((item, idx) => `
            <button class="q-nav-dot ${idx === ui.examQIdx ? 'current' : ui.examAnswers[item.id] !== undefined ? 'answered' : ''}" data-qjump="${idx}">
              ${idx + 1}
            </button>
          `).join('')}
        </div>

        <div style="padding:18px; background:var(--surface-alt); border-radius:14px; border:1px solid var(--border);">
          <div style="font-size:0.84rem; color:var(--text-light); margin-bottom:6px;">ข้อที่ ${ui.examQIdx + 1} จาก ${exam.questions.length}</div>
          <h4 style="font-size:1.08rem; line-height:1.65; white-space:pre-line;">${escapeHtml(q.q)}</h4>
        </div>

        <div class="option-list">
          ${q.options.map((opt, idx) => `
            <button class="option-btn ${ui.examAnswers[q.id] === idx ? 'selected' : ''}" data-exopt="${idx}">
              <span class="option-letter">${letters[idx]}</span>
              <span>${escapeHtml(opt)}</span>
            </button>
          `).join('')}
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-top:18px;">
          <button class="btn btn-secondary" id="examPrevBtn" ${ui.examQIdx === 0 ? 'disabled' : ''}>← ข้อก่อนหน้า</button>
          <span style="font-size:0.86rem; color:var(--text-light);">ตอบแล้ว ${answeredCount} / ${exam.questions.length} ข้อ</span>
          <div style="display:flex; gap:8px;">
            ${ui.examQIdx + 1 < exam.questions.length
              ? `<button class="btn btn-primary" id="examNextBtn">ข้อถัดไป →</button>`
              : ''}
            <button class="btn btn-accent" id="examSubmitBtn">✓ ส่งข้อสอบและดูเฉลย</button>
          </div>
        </div>
      </div>
    `;

    mainEl.querySelectorAll('[data-qjump]').forEach(btn => {
      btn.onclick = () => {
        ui.examQIdx = Number(btn.dataset.qjump);
        render();
      };
    });
    mainEl.querySelectorAll('[data-exopt]').forEach(btn => {
      btn.onclick = () => {
        ui.examAnswers[q.id] = Number(btn.dataset.exopt);
        render();
      };
    });
    document.getElementById('examPrevBtn').onclick = () => {
      if (ui.examQIdx > 0) { ui.examQIdx--; render(); }
    };
    const nextBtn = document.getElementById('examNextBtn');
    if (nextBtn) nextBtn.onclick = () => { ui.examQIdx++; render(); };
    document.getElementById('examSubmitBtn').onclick = () => submitActiveExam();
    document.getElementById('examExitBtn').onclick = () => {
      stopExamTimer();
      ui.activeExamId = null;
      render();
    };
  }

  /* ==================== 6. PROGRESS & ANALYTICS VIEW ==================== */
  function renderAnalytics() {
    const s = Store.getState();
    const reversed = [...s.attempts].reverse();

    const exCount = s.attempts.filter(a => a.category === 'exercise').length;
    const wsCount = s.attempts.filter(a => a.category === 'worksheet').length;
    const examCount = s.attempts.filter(a => a.category === 'exam').length;

    // Calculate E1 (Process Efficiency: exercises + worksheets) & E2 (Product Efficiency: exams)
    const formative = s.attempts.filter(a => a.category === 'exercise' || a.category === 'worksheet');
    const summative = s.attempts.filter(a => a.category === 'exam');
    const sumX = formative.reduce((acc, a) => acc + (a.score || 0), 0);
    const sumA = formative.reduce((acc, a) => acc + (a.total || 0), 0);
    const sumF = summative.reduce((acc, a) => acc + (a.score || 0), 0);
    const sumB = summative.reduce((acc, a) => acc + (a.total || 0), 0);
    const e1Val = sumA > 0 ? Number(((sumX / sumA) * 100).toFixed(2)) : null;
    const e2Val = sumB > 0 ? Number(((sumF / sumB) * 100).toFixed(2)) : null;
    const eDiff = (e1Val !== null && e2Val !== null) ? Number(Math.abs(e1Val - e2Val).toFixed(2)) : null;
    const ePass = (e1Val !== null && e2Val !== null && e1Val >= 80 && e2Val >= 80);

    mainEl.innerHTML = `
      <div class="grid-3" style="margin-bottom:20px;">
        <div class="kpi-card">
          <div class="kpi-icon" style="background:var(--primary-soft); color:var(--primary);">🧩</div>
          <div>
            <div class="kpi-value">${exCount} ครั้ง</div>
            <div class="kpi-label">ทำแบบฝึกหัดสะสม</div>
          </div>
        </div>
        <div class="kpi-card">
          <div class="kpi-icon" style="background:var(--accent-soft); color:#c2410c;">📝</div>
          <div>
            <div class="kpi-value">${wsCount} ครั้ง</div>
            <div class="kpi-label">ส่งใบงานออนไลน์สะสม</div>
          </div>
        </div>
        <div class="kpi-card">
          <div class="kpi-icon" style="background:var(--indigo-soft); color:var(--indigo);">🎯</div>
          <div>
            <div class="kpi-value">${examCount} ครั้ง</div>
            <div class="kpi-label">ทำข้อสอบวัดระดับสะสม</div>
          </div>
        </div>
      </div>

      <!-- E1 / E2 Educational Innovation Efficiency Card -->
      <div class="card" style="margin-bottom:20px; border-color:var(--indigo-soft);">
        <div class="card-header">
          <div>
            <span class="badge badge-indigo">📊 วิเคราะห์ประสิทธิภาพนวัตกรรมทางการศึกษา (เกณฑ์ 80/80)</span>
            <h3 class="card-title" style="margin-top:6px;">ค่าประสิทธิภาพกระบวนการ (E1) และผลลัพธ์ (E2)</h3>
          </div>
          <span class="badge ${ePass ? 'badge-green' : (e1Val === null && e2Val === null ? 'badge-teal' : 'badge-amber')}">
            ${e1Val === null && e2Val === null ? 'รอข้อมูลแบบฝึกและข้อสอบ' : ePass ? '✅ ผ่านเกณฑ์ 80/80!' : '⏳ กำลังพัฒนาสู่เกณฑ์ 80/80'}
          </span>
        </div>
        <div class="grid-3" style="margin-bottom:12px;">
          <div style="padding:14px; border-radius:14px; background:var(--surface-alt); border:1px solid var(--border); text-align:center;">
            <div style="font-size:0.82rem; color:var(--text-light);">ประสิทธิภาพกระบวนการ (E1)</div>
            <div style="font-size:1.75rem; font-weight:700; color:var(--primary); font-family:var(--font-heading);">
              ${e1Val !== null ? e1Val + '%' : '—'}
            </div>
            <div style="font-size:0.78rem; color:var(--text-muted);">จากแบบฝึกหัด + ใบงาน (${formative.length} ครั้ง • ${sumX}/${sumA} คะแนน)</div>
          </div>
          <div style="padding:14px; border-radius:14px; background:var(--surface-alt); border:1px solid var(--border); text-align:center;">
            <div style="font-size:0.82rem; color:var(--text-light);">ประสิทธิภาพผลลัพธ์ (E2)</div>
            <div style="font-size:1.75rem; font-weight:700; color:var(--indigo); font-family:var(--font-heading);">
              ${e2Val !== null ? e2Val + '%' : '—'}
            </div>
            <div style="font-size:0.78rem; color:var(--text-muted);">จากข้อสอบวัดระดับ (${summative.length} ครั้ง • ${sumF}/${sumB} คะแนน)</div>
          </div>
          <div style="padding:14px; border-radius:14px; background:var(--surface-alt); border:1px solid var(--border); text-align:center;">
            <div style="font-size:0.82rem; color:var(--text-light);">ผลต่าง |E1 - E2| (เกณฑ์ ≤ 5)</div>
            <div style="font-size:1.75rem; font-weight:700; color:${eDiff !== null && eDiff <= 5 ? 'var(--success)' : 'var(--accent)'}; font-family:var(--font-heading);">
              ${eDiff !== null ? eDiff : '—'}
            </div>
            <div style="font-size:0.78rem; color:var(--text-muted);">E1/E2 = ${e1Val !== null ? e1Val : '0'} / ${e2Val !== null ? e2Val : '0'}</div>
          </div>
        </div>
        <div style="font-size:0.84rem; color:var(--text-muted);">
          สูตรชัยยงค์ พรหมวงศ์: <strong>E1 = (ΣX / ΣA) × 100</strong> (คะแนนระหว่างเรียน) และ <strong>E2 = (ΣF / ΣB) × 100</strong> (คะแนนสอบหลังเรียน) — ข้อมูลถูกส่งไปคำนวณอัตโนมัติในแท็บ <strong>"วิเคราะห์ประสิทธิภาพ E1-E2"</strong> ของ Google Sheet ด้วยครับ
        </div>
      </div>

      ${window.BioSheetsSync ? window.BioSheetsSync.renderPanelHtml() : ''}

      <div class="card" style="margin-bottom:20px;">
        <div class="card-header">
          <h3 class="card-title">📈 แนวโน้มคะแนนพัฒนาการ (12 ครั้งล่าสุด)</h3>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn btn-secondary btn-sm" id="exportDataBtn">⬇️ สำรองข้อมูล (JSON)</button>
            <button class="btn btn-secondary btn-sm" id="importDataBtn">⬆️ นำเข้าข้อมูล</button>
            <input type="file" id="importFileInput" accept=".json" style="display:none;" />
            <button class="btn btn-outline btn-sm" style="color:var(--danger); border-color:var(--danger);" id="resetDataBtn">🗑️ ล้างประวัติทั้งหมด</button>
          </div>
        </div>
        ${buildProgressLineChartSVG(s.attempts, 230)}
      </div>

      <div class="card" style="margin-bottom:20px;">
        <div class="card-header">
          <h3 class="card-title">🗂️ ประวัติการทำแบบฝึก ใบงาน และข้อสอบทุกครั้ง (${reversed.length} รายการ)</h3>
        </div>
        ${reversed.length === 0 ? `
          <div style="text-align:center; padding:30px; color:var(--text-light);">
            ยังไม่มีบันทึกประวัติ เริ่มทำแบบฝึกหัด ใบงาน หรือข้อสอบ แล้วทุกครั้งจะถูกบันทึกที่นี่อัตโนมัติ!
          </div>
        ` : `
          <div class="bio-table-wrap">
            <table class="bio-table">
              <thead>
                <tr>
                  <th>วัน-เวลา</th>
                  <th>ประเภท</th>
                  <th>กิจกรรม / ชุดข้อสอบ</th>
                  <th>คะแนน</th>
                  <th>ร้อยละ</th>
                  <th>พัฒนาการเทียบครั้งก่อน</th>
                  <th>XP</th>
                </tr>
              </thead>
              <tbody>
                ${reversed.map(a => {
                  const catBadge = a.category === 'exam'
                    ? 'badge-indigo'
                    : a.category === 'worksheet'
                      ? 'badge-orange'
                      : 'badge-teal';
                  const deltaHtml = a.delta === null
                    ? '<span style="color:var(--text-light);">ครั้งแรก</span>'
                    : a.delta > 0
                      ? `<span class="badge badge-green">▲ +${a.delta}%</span>`
                      : a.delta < 0
                        ? `<span class="badge badge-red">▼ ${a.delta}%</span>`
                        : '<span class="badge badge-teal">= คงที่</span>';
                  return `
                    <tr>
                      <td style="white-space:nowrap;">${formatDateTime(a.timestamp)}</td>
                      <td><span class="badge ${catBadge}">${escapeHtml(a.subType)}</span></td>
                      <td><strong>${escapeHtml(a.title)}</strong></td>
                      <td>${a.score} / ${a.total}</td>
                      <td><strong style="color:${a.percent >= 70 ? 'var(--success)' : 'var(--accent)'};">${a.percent}%</strong></td>
                      <td>${deltaHtml}</td>
                      <td>+${a.xpEarned} XP</td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        `}
      </div>

      ${(() => {
        const chatLogs = (window.BioChatbot && window.BioChatbot.getLogs) ? [...window.BioChatbot.getLogs()].reverse() : [];
        return `
          <div class="card" style="margin-bottom:20px;">
            <div class="card-header">
              <h3 class="card-title">🤖 ประวัติการถาม-ตอบกับแชทบอท (${chatLogs.length} รายการ)</h3>
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <button class="btn btn-secondary btn-sm" id="exportChatCsvBtn" ${chatLogs.length === 0 ? 'disabled' : ''}>⬇️ ส่งออกประวัติแชท (CSV)</button>
                <button class="btn btn-outline btn-sm" id="syncChatLogsBtn" ${chatLogs.length === 0 ? 'disabled' : ''}>☁️ ซิงก์แชทขึ้น Google Sheet</button>
              </div>
            </div>
            ${chatLogs.length === 0 ? `
              <div style="text-align:center; padding:24px; color:var(--text-light);">
                ยังไม่มีประวัติการถาม-ตอบกับแชทบอท ลองคลิกปุ่ม <strong>🤖 ถามพี่ติวเตอร์ชีวะ</strong> มุมขวาล่าง แล้วทุกคำถามและคำตอบจะถูกบันทึกไว้ที่นี่และส่งเข้า Google Sheet อัตโนมัติ!
              </div>
            ` : `
              <div class="bio-table-wrap">
                <table class="bio-table">
                  <thead>
                    <tr>
                      <th>วัน-เวลา</th>
                      <th>นักเรียน</th>
                      <th>คำถามของนักเรียน</th>
                      <th>คำตอบของแชทบอท</th>
                      <th>โหมด</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${chatLogs.map(c => `
                      <tr>
                        <td style="white-space:nowrap;">${formatDateTime(c.timestamp)}</td>
                        <td style="white-space:nowrap;">${escapeHtml(c.studentName)}</td>
                        <td><strong>${escapeHtml(c.question)}</strong></td>
                        <td style="max-width:420px; white-space:pre-line; font-size:0.86rem;">${escapeHtml(c.answer)}</td>
                        <td><span class="badge ${c.mode === 'ai' ? 'badge-indigo' : 'badge-teal'}">${c.mode === 'ai' ? 'AI Tutor' : 'คลังความรู้'}</span></td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            `}
          </div>
        `;
      })()}

      ${(() => {
        const actLogs = (window.BioLogger && window.BioLogger.getLogs) ? [...window.BioLogger.getLogs()].reverse() : [];
        const shown = actLogs.slice(0, 50);
        return `
          <div class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title">📜 Logfile กิจกรรมทั้งหมดในเว็บไซต์ (${actLogs.length} เหตุการณ์)</h3>
                <p style="font-size:0.84rem; color:var(--text-light); margin-top:2px;">บันทึกทุกคลิก ทุกเมนู และทุกรายการที่เลือกอัตโนมัติ (แสดง 50 รายการล่าสุด • ส่งออกได้ทั้งหมด)</p>
              </div>
              <div style="display:flex; gap:6px; flex-wrap:wrap;">
                <button class="btn btn-primary btn-sm" id="logExportLogBtn" ${actLogs.length === 0 ? 'disabled' : ''}>⬇️ ดาวน์โหลด .log</button>
                <button class="btn btn-secondary btn-sm" id="logExportCsvBtn" ${actLogs.length === 0 ? 'disabled' : ''}>⬇️ ส่งออก .csv</button>
                <button class="btn btn-secondary btn-sm" id="logExportJsonBtn" ${actLogs.length === 0 ? 'disabled' : ''}>⬇️ .json</button>
                <button class="btn btn-outline btn-sm" id="logClearBtn" style="color:var(--danger); border-color:var(--danger);" ${actLogs.length === 0 ? 'disabled' : ''}>🗑️ ล้าง Log</button>
              </div>
            </div>
            ${shown.length === 0 ? `
              <div style="text-align:center; padding:20px; color:var(--text-light);">ยังไม่มีบันทึก Logfile</div>
            ` : `
              <div class="bio-table-wrap" style="max-height:360px; overflow-y:auto;">
                <table class="bio-table">
                  <thead>
                    <tr>
                      <th>วัน-เวลา</th>
                      <th>นักเรียน</th>
                      <th>หน้าเมนู</th>
                      <th>เหตุการณ์</th>
                      <th>รายการที่เลือก</th>
                      <th>รายละเอียด</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${shown.map(l => `
                      <tr>
                        <td style="white-space:nowrap; font-size:0.82rem;">${formatDateTime(l.timestamp)}</td>
                        <td style="white-space:nowrap; font-size:0.82rem;">${escapeHtml(l.studentName)}</td>
                        <td><span class="badge badge-teal" style="font-size:0.74rem;">${escapeHtml(l.view)}</span></td>
                        <td><span class="badge badge-indigo" style="font-size:0.74rem;">${escapeHtml(l.eventType)}</span></td>
                        <td style="font-size:0.84rem;"><strong>${escapeHtml(l.target)}</strong></td>
                        <td style="font-size:0.8rem; color:var(--text-light);">${escapeHtml(l.detail)}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            `}
          </div>
        `;
      })()}
    `;

    if (window.BioSheetsSync) {
      window.BioSheetsSync.bindPanelEvents(mainEl, showToast, render);
    }

    document.getElementById('exportDataBtn').onclick = () => {
      const blob = new Blob([Store.exportJSON()], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `biodigest-progress-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('⬇️ ดาวน์โหลดไฟล์สำรองพัฒนาการแล้ว');
    };

    const fileInput = document.getElementById('importFileInput');
    document.getElementById('importDataBtn').onclick = () => fileInput.click();
    fileInput.onchange = () => {
      const f = fileInput.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          Store.importJSON(reader.result);
          showToast('✅ นำเข้าข้อมูลพัฒนาการสำเร็จ!');
          render();
        } catch (err) {
          showToast('❌ ไม่สามารถอ่านไฟล์ได้: ' + err.message);
        }
      };
      reader.readAsText(f);
    };

    document.getElementById('resetDataBtn').onclick = () => {
      if (confirm('ต้องการล้างประวัติการเรียนและคะแนนทั้งหมดเพื่อเริ่มต้นใหม่หรือไม่?')) {
        Store.resetAll();
        showToast('🗑️ รีเซ็ตข้อมูลทั้งหมดเรียบร้อย');
        render();
      }
    };

    const expChatBtn = document.getElementById('exportChatCsvBtn');
    if (expChatBtn && window.BioChatbot && window.BioChatbot.exportCsv) {
      expChatBtn.onclick = () => {
        window.BioChatbot.exportCsv();
        showToast('⬇️ ดาวน์โหลดไฟล์ประวัติแชท (CSV) แล้ว');
      };
    }

    const syncChatBtn = document.getElementById('syncChatLogsBtn');
    if (syncChatBtn && window.BioChatbot && window.BioSheetsSync) {
      syncChatBtn.onclick = async () => {
        const logs = window.BioChatbot.getLogs();
        for (const entry of logs) {
          await window.BioSheetsSync.syncChatLog(entry);
        }
        showToast(`☁️ ซิงก์ประวัติแชทบอท ${logs.length} รายการขึ้น Google Sheet แล้ว!`);
      };
    }

    const logBtn = document.getElementById('logExportLogBtn');
    if (logBtn && window.BioLogger) logBtn.onclick = () => { window.BioLogger.exportLogFile(); showToast('⬇️ ดาวน์โหลดไฟล์ .log เรียบร้อย'); };
    const logCsvBtn = document.getElementById('logExportCsvBtn');
    if (logCsvBtn && window.BioLogger) logCsvBtn.onclick = () => { window.BioLogger.exportCsvFile(); showToast('⬇️ ดาวน์โหลดไฟล์ .csv เรียบร้อย'); };
    const logJsonBtn = document.getElementById('logExportJsonBtn');
    if (logJsonBtn && window.BioLogger) logJsonBtn.onclick = () => { window.BioLogger.exportJsonFile(); showToast('⬇️ ดาวน์โหลดไฟล์ .json เรียบร้อย'); };
    const logClearBtn = document.getElementById('logClearBtn');
    if (logClearBtn && window.BioLogger) {
      logClearBtn.onclick = () => {
        if (confirm('ต้องการล้าง Logfile กิจกรรมทั้งหมดในเครื่องหรือไม่?')) {
          window.BioLogger.clearLogs();
          showToast('🗑️ ล้าง Logfile เรียบร้อย');
          render();
        }
      };
    }
  }

  /* ==================== MAIN RENDER & SHELL BINDINGS ==================== */
  function render() {
    updateChrome();
    if (ui.view === 'dashboard') renderDashboard();
    else if (ui.view === 'howto' && window.BioHowtoGuide) window.BioHowtoGuide.renderInto(mainEl, navigate, openProfileModal);
    else if (ui.view === 'guide' && window.BioExamGuide) window.BioExamGuide.renderInto(mainEl, navigate);
    else if (ui.view === 'lessons') renderLessons();
    else if (ui.view === 'simulator' && window.BioSimulator) window.BioSimulator.renderInto(mainEl);
    else if (ui.view === 'exercises') renderExercises();
    else if (ui.view === 'worksheets') renderWorksheets();
    else if (ui.view === 'exams') renderExams();
    else if (ui.view === 'tutor' && window.BioTutorPage) window.BioTutorPage.renderInto(mainEl, showToast);
    else if (ui.view === 'analytics') renderAnalytics();

    // Prepend thematic 3D menu banner on non-dashboard views
    if (ui.view !== 'dashboard' && VIEW_BANNERS[ui.view]) {
      const meta = (window.BioSettings && window.BioSettings.getViewMeta(ui.view)) || VIEW_META[ui.view];
      const bannerEl = document.createElement('div');
      bannerEl.className = 'menu-3d-banner no-print';
      bannerEl.style.backgroundImage = `linear-gradient(90deg, rgba(8, 38, 46, 0.78) 0%, rgba(8, 38, 46, 0.42) 56%, rgba(8, 38, 46, 0.08) 100%), url('${VIEW_BANNERS[ui.view]}')`;
      bannerEl.innerHTML = `<h3>${escapeHtml(meta.title)}</h3><p>${escapeHtml(meta.subtitle)}</p>`;
      mainEl.prepend(bannerEl);
    }

    if (window.BioPronunciation) {
      window.BioPronunciation.annotateDOM(mainEl);
      const pLbl = document.getElementById('pronToggleLabel');
      if (pLbl) pLbl.textContent = window.BioPronunciation.isEnabled() ? 'คำอ่านไทย: เปิด' : 'คำอ่านไทย: ปิด';
    }
  }

  // Pronunciation toggle button
  const pronBtn = document.getElementById('pronToggleBtn');
  if (pronBtn && window.BioPronunciation) {
    pronBtn.onclick = () => {
      window.BioPronunciation.setEnabled(!window.BioPronunciation.isEnabled());
      showToast(window.BioPronunciation.isEnabled() ? '🔤 เปิดแสดงคำอ่านภาษาไทยแล้ว' : '🔤 ปิดแสดงคำอ่านภาษาไทยแล้ว');
      render();
    };
  }

  // Sidebar navigation
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.onclick = () => navigate(btn.dataset.view);
  });

  // Mobile drawer
  document.getElementById('menuToggleBtn').onclick = () => {
    sidebarEl.classList.toggle('open');
    sidebarOverlayEl.classList.toggle('open');
  };
  sidebarOverlayEl.onclick = closeMobileSidebar;

  // Student Profile Modal
  const profileModal = document.getElementById('profileModal');
  const nameInput = document.getElementById('studentNameInput');
  let selectedAvatar = Store.getState().avatar;

  function openProfileModal() {
    const s = Store.getState();
    nameInput.value = s.studentName;
    selectedAvatar = s.avatar;
    document.querySelectorAll('.avatar-opt').forEach(btn => {
      btn.classList.toggle('selected', btn.dataset.avatar === selectedAvatar);
    });
    profileModal.classList.remove('hidden');
  }

  document.getElementById('studentProfileCard').onclick = openProfileModal;
  document.getElementById('closeProfileModal').onclick = () => profileModal.classList.add('hidden');
  document.getElementById('cancelProfileModal').onclick = () => profileModal.classList.add('hidden');

  document.querySelectorAll('.avatar-opt').forEach(btn => {
    btn.onclick = () => {
      selectedAvatar = btn.dataset.avatar;
      document.querySelectorAll('.avatar-opt').forEach(b => b.classList.toggle('selected', b === btn));
    };
  });

  document.getElementById('saveProfileBtn').onclick = () => {
    Store.setProfile(nameInput.value, selectedAvatar);
    profileModal.classList.add('hidden');
    showToast('✅ บันทึกข้อมูลผู้เรียนเรียบร้อย');
    render();
  };

  // Redraw SVG connect lines on window resize
  window.addEventListener('resize', () => {
    if (ui.view === 'exercises' && ui.exerciseMode === 'connect') {
      drawConnectLines();
    }
  });

  // Live-refresh Analytics page immediately whenever a chatbot Q&A is logged
  window.addEventListener('biodigest:chat-logged', () => {
    if (ui.view === 'analytics') {
      render();
    }
  });

  // Initial render
  if (window.BioSettings) window.BioSettings.init(() => updateChrome());
  render();
  if (window.BioChatbot) window.BioChatbot.init();
  if (window.BioLogger) window.BioLogger.init();
})();
