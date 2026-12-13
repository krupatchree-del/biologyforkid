/* =========================================================
   logger.js — Site-Wide Activity Logfile Recorder
   Captures every menu navigation, button click, dropdown/checkbox selection,
   flashcard flip, simulator stage, exam/worksheet action, and settings change.
   Stores locally (localStorage), exports .log / .csv / .json,
   and syncs to Google Sheet tab "Logfile กิจกรรม".
   ========================================================= */

window.BioLogger = (function () {
  const LOG_KEY = 'biodigest_activity_logfile_v1';
  const MAX_LOGS = 2000;
  let initialized = false;

  function loadLogs() {
    try {
      const raw = localStorage.getItem(LOG_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function saveLogs(logs) {
    try {
      const trimmed = logs.length > MAX_LOGS ? logs.slice(-MAX_LOGS) : logs;
      localStorage.setItem(LOG_KEY, JSON.stringify(trimmed));
    } catch (e) {}
  }

  function getCurrentView() {
    const mw = document.querySelector('.main-wrapper');
    return (mw && mw.dataset && mw.dataset.view) || 'dashboard';
  }

  function getStudentName() {
    return (window.BioStore && window.BioStore.getState().studentName) || 'นักเรียน ม.ปลาย';
  }

  function formatTimestamp(iso) {
    const d = new Date(iso);
    return d.toLocaleString('th-TH', {
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit'
    });
  }

  function log(eventType, target, detail, syncToSheet = true) {
    const entry = {
      id: 'log_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      timestamp: new Date().toISOString(),
      studentName: getStudentName(),
      view: getCurrentView(),
      eventType: eventType || 'CLICK',
      target: String(target || '').replace(/\s+/g, ' ').trim().slice(0, 140),
      detail: String(detail || '').replace(/\s+/g, ' ').trim().slice(0, 240)
    };

    const logs = loadLogs();
    logs.push(entry);
    saveLogs(logs);

    if (syncToSheet && window.BioSheetsSync && window.BioSheetsSync.syncActivityLog) {
      window.BioSheetsSync.syncActivityLog(entry);
    }

    try {
      window.dispatchEvent(new CustomEvent('biodigest:activity-logged', { detail: entry }));
    } catch (e) {}

    return entry;
  }

  function describeElement(el) {
    if (!el) return { eventType: 'CLICK', target: '', detail: '' };

    // Sidebar menu navigation
    if (el.classList.contains('nav-item') && el.dataset.view) {
      const lbl = el.querySelector('.nav-label');
      return { eventType: 'NAV_MENU', target: lbl ? lbl.textContent.trim() : el.dataset.view, detail: `เปิดเมนู ${el.dataset.view}` };
    }
    // Lesson chapter selection
    if (el.dataset.lid) {
      return { eventType: 'LESSON_SELECT', target: el.textContent.trim(), detail: `lessonId=${el.dataset.lid}` };
    }
    // Lesson subtabs
    if (el.dataset.ltab) {
      return { eventType: 'LESSON_TAB', target: el.textContent.trim(), detail: `tab=${el.dataset.ltab}` };
    }
    // Anatomy hotspot click
    if (el.dataset.hid) {
      return { eventType: 'ANATOMY_PIN', target: el.getAttribute('title') || el.textContent.trim(), detail: `hotspot=${el.dataset.hid}` };
    }
    // Simulator stage click
    if (el.dataset.simstep !== undefined) {
      return { eventType: 'SIMULATOR_STAGE', target: el.textContent.trim(), detail: `stage=${Number(el.dataset.simstep) + 1}` };
    }
    // Exercise mode tab
    if (el.dataset.emode) {
      return { eventType: 'EXERCISE_MODE', target: el.textContent.trim(), detail: `mode=${el.dataset.emode}` };
    }
    // Worksheet tab
    if (el.dataset.wsid) {
      return { eventType: 'WORKSHEET_SELECT', target: el.textContent.trim(), detail: `wsId=${el.dataset.wsid}` };
    }
    // Start exam
    if (el.dataset.startexam) {
      return { eventType: 'EXAM_START', target: el.textContent.trim(), detail: `examId=${el.dataset.startexam}` };
    }
    // Exam option
    if (el.dataset.exopt !== undefined) {
      return { eventType: 'EXAM_OPTION', target: el.textContent.trim(), detail: `optionIndex=${el.dataset.exopt}` };
    }
    // Quick MCQ option
    if (el.dataset.mcqopt !== undefined) {
      return { eventType: 'MCQ_OPTION', target: el.textContent.trim(), detail: `optionIndex=${el.dataset.mcqopt}` };
    }
    // Theme / Mode / Font / Lang
    if (el.dataset.settheme) return { eventType: 'THEME_CHANGE', target: el.dataset.settheme, detail: 'เปลี่ยนธีมสี' };
    if (el.dataset.setmode) return { eventType: 'MODE_CHANGE', target: el.dataset.setmode, detail: 'เปลี่ยนโหมดกลางวัน/กลางคืน' };
    if (el.dataset.setfont) return { eventType: 'FONT_CHANGE', target: el.dataset.setfont, detail: 'ปรับขนาดตัวอักษร' };
    if (el.dataset.setlang) return { eventType: 'LANG_CHANGE', target: el.dataset.setlang, detail: 'เปลี่ยนภาษา' };

    const label = (el.getAttribute('aria-label') || el.getAttribute('title') || el.textContent || el.id || el.tagName).trim();
    return { eventType: 'BUTTON_CLICK', target: label, detail: el.id ? `#${el.id}` : '' };
  }

  function init() {
    if (initialized) return;
    initialized = true;

    // Log initial session start
    log('SESSION_START', 'เปิดใช้งานแดชบอร์ด BioDigest', window.location.href, true);

    // Delegated click listener across the entire site
    document.addEventListener('click', (e) => {
      const targetEl = e.target && e.target.closest ? e.target.closest('button, a, .flashcard, .student-card') : null;
      if (!targetEl) return;
      // Avoid logging logfile export/clear buttons recursively while viewing analytics
      if (targetEl.id && /^log(Export|Clear|Sync)/.test(targetEl.id)) return;
      const info = describeElement(targetEl);
      if (info.target) {
        log(info.eventType, info.target, info.detail, true);
      }
    }, true);

    // Delegated change listener for dropdowns (<select>) and checkboxes (<input type="checkbox">)
    document.addEventListener('change', (e) => {
      const el = e.target;
      if (!el) return;
      if (el.tagName === 'SELECT') {
        const chosenText = el.options && el.selectedIndex >= 0 ? el.options[el.selectedIndex].text : el.value;
        const ctx = el.dataset.wsitem || el.dataset.lselect || el.id || 'dropdown';
        log('SELECT_CHANGE', chosenText, `field=${ctx}`, true);
      } else if (el.type === 'checkbox') {
        const ctx = el.dataset.pday !== undefined ? `แผนอ่านหนังสือ วันที่ ${Number(el.dataset.pday) + 1}` : (el.id || 'checkbox');
        log('CHECKBOX_TOGGLE', ctx, el.checked ? 'ติ๊กเสร็จสิ้น' : 'ยกเลิกติ๊ก', true);
      }
    }, true);
  }

  function exportLogFile() {
    const logs = loadLogs();
    const lines = [
      '# BioDigest ม.ปลาย — Activity Logfile',
      `# Exported: ${new Date().toLocaleString('th-TH')}`,
      `# Total Events: ${logs.length}`,
      '--------------------------------------------------------------------------------',
      ...logs.map(l => `[${formatTimestamp(l.timestamp)}] [${l.studentName}] [VIEW:${l.view}] [${l.eventType}] ${l.target}${l.detail ? ' | ' + l.detail : ''}`)
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `biodigest-activity-${new Date().toISOString().slice(0, 10)}.log`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function exportCsvFile() {
    const logs = loadLogs();
    const esc = v => `"${String(v || '').replace(/"/g, '""').replace(/\r?\n/g, ' ')}"`;
    const rows = [['วัน-เวลา', 'ชื่อนักเรียน', 'หน้าเมนู', 'ประเภทเหตุการณ์', 'รายการที่เลือก', 'รายละเอียด'].map(esc).join(',')];
    logs.forEach(l => {
      rows.push([formatTimestamp(l.timestamp), l.studentName, l.view, l.eventType, l.target, l.detail].map(esc).join(','));
    });
    const blob = new Blob(['\uFEFF' + rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `biodigest-activity-logfile-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function exportJsonFile() {
    const logs = loadLogs();
    const blob = new Blob([JSON.stringify(logs, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `biodigest-activity-logfile-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function clearLogs() {
    try {
      localStorage.removeItem(LOG_KEY);
    } catch (e) {}
  }

  return {
    init,
    log,
    getLogs: loadLogs,
    exportLogFile,
    exportCsvFile,
    exportJsonFile,
    clearLogs
  };
})();
