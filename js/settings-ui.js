/* =========================================================
   settings-ui.js — QR Code Modal, Color Themes, Day/Night Mode,
   Font Size Adjuster (A-/A/A+/A++) & TH/EN Language Switcher
   ========================================================= */

window.BioSettings = (function () {
  const KEY = 'biodigest_ui_settings_v1';
  const DEFAULT_SHARE_URL = 'https://krupatchree-del.github.io/biologyforkid/';

  const THEMES = [
    { id: 'emerald', nameTh: 'เขียวมรกต (ชีวะ)', nameEn: 'Emerald Bio', color: '#0f766e' },
    { id: 'ocean', nameTh: 'ฟ้ามหาสมุทร', nameEn: 'Ocean Blue', color: '#0369a1' },
    { id: 'indigo', nameTh: 'ม่วงคราม', nameEn: 'Royal Indigo', color: '#4338ca' },
    { id: 'rose', nameTh: 'ชมพูกุหลาบ', nameEn: 'Rose Blossom', color: '#be123c' },
    { id: 'amber', nameTh: 'ส้มอำพัน', nameEn: 'Warm Amber', color: '#b45309' }
  ];

  const FONT_SIZES = [
    { id: 'sm', px: '14px', label: 'A-' },
    { id: 'md', px: '16px', label: 'A' },
    { id: 'lg', px: '18px', label: 'A+' },
    { id: 'xl', px: '20px', label: 'A++' }
  ];

  const I18N = {
    th: {
      brandSub: 'ระบบย่อยอาหารของมนุษย์',
      nav: {
        dashboard: 'ภาพรวมแดชบอร์ด',
        howto: 'วิธีใช้งานแดชบอร์ด',
        guide: 'คู่มือเตรียมสอบ & แผนอ่าน',
        lessons: 'บทเรียน & แผนภาพ',
        simulator: 'จำลองการย่อย 7 ด่าน',
        exercises: 'แบบฝึกหัด 5 รูปแบบ',
        worksheets: 'ใบงานออนไลน์',
        exams: 'คลังข้อสอบ 4 ระดับ',
        tutor: 'AI Tutor (ถามทุกเรื่อง)',
        analytics: 'พัฒนาการและสถิติ'
      },
      views: {
        dashboard: { title: 'ภาพรวมแดชบอร์ดการเรียนรู้', subtitle: 'ติดตามพัฒนาการ ความเชี่ยวชาญ และแผนการฝึกฝนเรื่องระบบย่อยอาหาร' },
        howto: { title: 'วิธีเข้าใช้งานแดชบอร์ด (Start Here)', subtitle: 'แผนภาพลำดับขั้นตอน 1 → 6 และเอกสารคู่มือเริ่มต้นใช้งานสำหรับนักเรียน' },
        guide: { title: 'คู่มือเตรียมสอบ & แผนการอ่านหนังสือ 7 วัน', subtitle: 'สรุปเนื้อหาภาพประกอบ 10 ประเด็นออกสอบบ่อย และคลังข้อสอบครบ 48 ข้อ (พิมพ์เป็น PDF ได้)' },
        lessons: { title: 'บทเรียน & แผนภาพกายวิภาค', subtitle: 'เนื้อหาชีววิทยา ม.ปลาย ครบ 6 บท พร้อมแผนภาพอวัยวะแบบโต้ตอบและตารางเอนไซม์' },
        simulator: { title: 'จำลองเส้นทางเดินอาหาร 7 ด่าน (ปาก → ทวารหนัก)', subtitle: 'ภาพ 3 มิติเคลื่อนไหวพร้อมเสียงบรรยายไทยและดนตรีคลอจังหวะสนุก' },
        exercises: { title: 'ศูนย์แบบฝึกหัด 5 รูปแบบ', subtitle: 'ฝึกฝนด้วยแฟลชการ์ด เลือกตอบ จับคู่การ์ด โยงเส้น และชี้ตำแหน่งอวัยวะ' },
        worksheets: { title: 'ใบงานออนไลน์แบบตรวจอัตโนมัติ', subtitle: 'ใบงานทบทวน 4 ชุด พร้อมตรวจให้คะแนนทันทีและพิมพ์เก็บไว้อ่านได้' },
        exams: { title: 'คลังข้อสอบ 4 ระดับ (ง่าย → A-Level)', subtitle: 'วัดระดับความเข้าใจจากพื้นฐานสู่โจทย์วิเคราะห์การทดลองระดับสอบเข้ามหาวิทยาลัย' },
        tutor: { title: 'AI Tutor ส่วนตัว (Google Gemini รุ่นฟรีล่าสุด)', subtitle: 'ห้องติวอัจฉริยะถาม-ตอบได้ครบทุกวิชา ทุกเรื่อง พร้อมบันทึกประวัติลง Google Sheet อัตโนมัติ' },
        analytics: { title: 'รายงานพัฒนาการและประวัติคะแนน', subtitle: 'บันทึกผลการทำแบบฝึก ใบงาน และข้อสอบทุกครั้งเพื่อติดตามการเติบโต' }
      },
      qrTitle: 'สแกน QR Code เพื่อเปิดเรียนบนมือถือ/แท็บเล็ต',
      qrDesc: 'ใช้กล้องมือถือหรือแท็บเล็ตสแกน QR Code ด้านล่างเพื่อเข้าเรียนได้ทันที',
      copyLink: '📋 คัดลอกลิงก์',
      copied: '✅ คัดลอกลิงก์แล้ว!',
      downloadQr: '⬇️ บันทึกรูป QR Code',
      settingsTitle: 'ตั้งค่าการแสดงผล (ธีม • กลางวัน/กลางคืน • ตัวอักษร • ภาษา)',
      themeLabel: 'เลือกธีมสี (Color Theme)',
      modeLabel: 'โหมดแสงหน้าจอ (Day / Night)',
      dayBtn: '☀️ กลางวัน (สว่าง)',
      nightBtn: '🌙 กลางคืน (มืด)',
      fontLabel: 'ขนาดตัวอักษร (Font Size)',
      langLabel: 'ภาษาของเมนู (Language)',
      close: 'ปิดหน้าต่าง',
      settingsBtn: 'ตั้งค่า',
      qrBtn: 'QR Code'
    },
    en: {
      brandSub: 'Human Digestive System',
      nav: {
        dashboard: 'Dashboard Overview',
        howto: 'How to Use (Start Here)',
        guide: 'Exam Guide & 7-Day Plan',
        lessons: 'Lessons & Visual Atlas',
        simulator: '7-Stage 3D Simulator',
        exercises: '5 Interactive Exercises',
        worksheets: 'Online Worksheets',
        exams: '4-Tier Exam Center',
        tutor: 'AI Tutor (All Topics)',
        analytics: 'Progress & Analytics'
      },
      views: {
        dashboard: { title: 'Learning Dashboard Overview', subtitle: 'Track mastery, score growth, and your personalized digestive system study plan' },
        howto: { title: 'How to Use This Dashboard (Start Here)', subtitle: 'Visual 6-step learning flowchart and printable student quick-start guide' },
        guide: { title: 'Exam Prep Handbook & 7-Day Study Plan', subtitle: 'Illustrated summaries, top 10 exam traps, and full 48-question bank (PDF printable)' },
        lessons: { title: 'Lessons & Interactive Anatomy Atlas', subtitle: '6 high-school biology chapters, interactive organ explorer, and complete enzyme chart' },
        simulator: { title: '7-Stage 3D Digestive Journey (Mouth → Anus)', subtitle: 'Animated 3D medical CGI with lively narration, music, and live pH meter' },
        exercises: { title: '5 Interactive Exercise Modes', subtitle: 'Practice with 3D flashcards, quick MCQ, card matching, line-connect, and organ labeling' },
        worksheets: { title: 'Auto-Graded Online Worksheets', subtitle: '4 interactive review worksheets with instant grading and print support' },
        exams: { title: '4-Tier Exam Bank (Easy → A-Level)', subtitle: '48 progressive biology questions from fundamentals to university entrance experiments' },
        tutor: { title: 'Personal AI Tutor (Google Gemini Free Tier)', subtitle: 'Ask anything across all high-school subjects with automatic Q&A logging' },
        analytics: { title: 'Progress History & Mastery Analytics', subtitle: 'Every exercise, worksheet, and exam attempt logged automatically' }
      },
      qrTitle: 'Scan QR Code to Open on Phone / Tablet',
      qrDesc: 'Point your phone or tablet camera at the QR code below to start learning immediately',
      copyLink: '📋 Copy Link',
      copied: '✅ Link copied!',
      downloadQr: '⬇️ Download QR Image',
      settingsTitle: 'Display Settings (Theme • Day/Night • Font Size • Language)',
      themeLabel: 'Color Theme',
      modeLabel: 'Display Mode (Day / Night)',
      dayBtn: '☀️ Day (Light)',
      nightBtn: '🌙 Night (Dark)',
      fontLabel: 'Font Size',
      langLabel: 'Interface Language',
      close: 'Close',
      settingsBtn: 'Settings',
      qrBtn: 'QR Code'
    }
  };

  let prefs = loadPrefs();
  let onChangeCallback = null;

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return {
        theme: parsed.theme || 'emerald',
        mode: parsed.mode || 'light',
        fontSize: parsed.fontSize || 'md',
        lang: parsed.lang || 'th'
      };
    } catch (e) {
      return { theme: 'emerald', mode: 'light', fontSize: 'md', lang: 'th' };
    }
  }

  function savePrefs() {
    try {
      localStorage.setItem(KEY, JSON.stringify(prefs));
    } catch (e) {}
  }

  function getShareUrl() {
    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      return window.location.origin + window.location.pathname;
    }
    return DEFAULT_SHARE_URL;
  }

  function getQrImageUrl(url) {
    return `https://api.qrserver.com/v1/create-qr-code/?size=260x260&margin=8&data=${encodeURIComponent(url)}`;
  }

  function applyPrefs() {
    const html = document.documentElement;
    if (prefs.theme === 'emerald') html.removeAttribute('data-theme');
    else html.setAttribute('data-theme', prefs.theme);

    html.setAttribute('data-mode', prefs.mode);

    const fObj = FONT_SIZES.find(f => f.id === prefs.fontSize) || FONT_SIZES[1];
    html.style.setProperty('--base-font-size', fObj.px);
    html.lang = prefs.lang;

    // Update static shell labels (sidebar, topbar buttons)
    const t = I18N[prefs.lang] || I18N.th;
    const brandSub = document.querySelector('.brand-text p');
    if (brandSub) brandSub.textContent = t.brandSub;

    document.querySelectorAll('.nav-item').forEach(btn => {
      const v = btn.dataset.view;
      const lbl = btn.querySelector('.nav-label');
      if (lbl && t.nav[v]) lbl.textContent = t.nav[v];
    });

    const modeBtn = document.getElementById('quickModeBtn');
    if (modeBtn) modeBtn.textContent = prefs.mode === 'dark' ? '☀️' : '🌙';

    const langBtn = document.getElementById('quickLangBtn');
    if (langBtn) langBtn.textContent = prefs.lang === 'th' ? '🇹🇭 TH' : '🇬🇧 EN';

    const setLbl = document.getElementById('openSettingsLabel');
    if (setLbl) setLbl.textContent = t.settingsBtn;

    const qrLbl = document.getElementById('openQrLabel');
    if (qrLbl) qrLbl.textContent = t.qrBtn;

    if (onChangeCallback) onChangeCallback(prefs);
  }

  function getViewMeta(view) {
    const t = I18N[prefs.lang] || I18N.th;
    return t.views[view] || t.views.dashboard;
  }

  function openQrModal() {
    const t = I18N[prefs.lang] || I18N.th;
    const url = getShareUrl();
    const qrSrc = getQrImageUrl(url);
    const modal = document.getElementById('qrModal');
    const body = document.getElementById('qrModalBody');
    document.getElementById('qrModalTitle').textContent = t.qrTitle;

    body.innerHTML = `
      <div class="qr-box">
        <p style="font-size:0.9rem; color:var(--text-muted);">${t.qrDesc}</p>
        <div class="qr-img-frame">
          <img src="${qrSrc}" alt="QR Code for BioDigest" id="qrCodeImg" />
        </div>
        <div style="font-size:0.84rem; color:var(--primary); font-weight:600; word-break:break-all; background:var(--primary-bg); padding:7px 12px; border-radius:10px; width:100%;">
          ${url}
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center; margin-top:4px;">
          <button class="btn btn-primary btn-sm" id="qrCopyBtn">${t.copyLink}</button>
          <a class="btn btn-secondary btn-sm" href="${qrSrc}" download="biodigest-qrcode.png" target="_blank" rel="noopener">${t.downloadQr}</a>
        </div>
      </div>
    `;

    document.getElementById('qrCopyBtn').onclick = () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(() => {
          document.getElementById('qrCopyBtn').textContent = t.copied;
        });
      }
    };

    modal.classList.remove('hidden');
  }

  function openSettingsModal() {
    const t = I18N[prefs.lang] || I18N.th;
    const modal = document.getElementById('settingsModal');
    const body = document.getElementById('settingsModalBody');
    document.getElementById('settingsModalTitle').textContent = t.settingsTitle;

    body.innerHTML = `
      <div style="display:flex; flex-direction:column; gap:16px;">
        <div>
          <label class="form-label">${t.themeLabel}</label>
          <div class="theme-swatch-row">
            ${THEMES.map(th => `
              <button type="button" class="theme-swatch ${prefs.theme === th.id ? 'active' : ''}"
                style="background:${th.color};"
                data-settheme="${th.id}"
                title="${prefs.lang === 'th' ? th.nameTh : th.nameEn}"></button>
            `).join('')}
          </div>
        </div>

        <div>
          <label class="form-label">${t.modeLabel}</label>
          <div style="display:flex; gap:8px;">
            <button type="button" class="btn btn-sm ${prefs.mode === 'light' ? 'btn-primary' : 'btn-secondary'}" data-setmode="light">${t.dayBtn}</button>
            <button type="button" class="btn btn-sm ${prefs.mode === 'dark' ? 'btn-primary' : 'btn-secondary'}" data-setmode="dark">${t.nightBtn}</button>
          </div>
        </div>

        <div>
          <label class="form-label">${t.fontLabel}</label>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            ${FONT_SIZES.map(f => `
              <button type="button" class="btn btn-sm ${prefs.fontSize === f.id ? 'btn-primary' : 'btn-secondary'}" data-setfont="${f.id}">${f.label}</button>
            `).join('')}
          </div>
        </div>

        <div>
          <label class="form-label">${t.langLabel}</label>
          <div style="display:flex; gap:8px;">
            <button type="button" class="btn btn-sm ${prefs.lang === 'th' ? 'btn-primary' : 'btn-secondary'}" data-setlang="th">🇹🇭 ภาษาไทย</button>
            <button type="button" class="btn btn-sm ${prefs.lang === 'en' ? 'btn-primary' : 'btn-secondary'}" data-setlang="en">🇬🇧 English</button>
          </div>
        </div>
      </div>
    `;

    body.querySelectorAll('[data-settheme]').forEach(btn => {
      btn.onclick = () => {
        prefs.theme = btn.dataset.settheme;
        savePrefs();
        applyPrefs();
        openSettingsModal();
      };
    });
    body.querySelectorAll('[data-setmode]').forEach(btn => {
      btn.onclick = () => {
        prefs.mode = btn.dataset.setmode;
        savePrefs();
        applyPrefs();
        openSettingsModal();
      };
    });
    body.querySelectorAll('[data-setfont]').forEach(btn => {
      btn.onclick = () => {
        prefs.fontSize = btn.dataset.setfont;
        savePrefs();
        applyPrefs();
        openSettingsModal();
      };
    });
    body.querySelectorAll('[data-setlang]').forEach(btn => {
      btn.onclick = () => {
        prefs.lang = btn.dataset.setlang;
        savePrefs();
        applyPrefs();
        openSettingsModal();
      };
    });

    modal.classList.remove('hidden');
  }

  function init(onChange) {
    onChangeCallback = onChange;

    const qrBtn = document.getElementById('openQrBtn');
    if (qrBtn) qrBtn.onclick = openQrModal;

    const setBtn = document.getElementById('openSettingsBtn');
    if (setBtn) setBtn.onclick = openSettingsModal;

    const quickMode = document.getElementById('quickModeBtn');
    if (quickMode) {
      quickMode.onclick = () => {
        prefs.mode = prefs.mode === 'dark' ? 'light' : 'dark';
        savePrefs();
        applyPrefs();
      };
    }

    const quickLang = document.getElementById('quickLangBtn');
    if (quickLang) {
      quickLang.onclick = () => {
        prefs.lang = prefs.lang === 'th' ? 'en' : 'th';
        savePrefs();
        applyPrefs();
      };
    }

    const closeQr = document.getElementById('closeQrModal');
    if (closeQr) closeQr.onclick = () => document.getElementById('qrModal').classList.add('hidden');

    const closeSet = document.getElementById('closeSettingsModal');
    if (closeSet) closeSet.onclick = () => document.getElementById('settingsModal').classList.add('hidden');

    applyPrefs();
  }

  return {
    init,
    getPrefs: () => prefs,
    getViewMeta,
    openQrModal,
    openSettingsModal
  };
})();
