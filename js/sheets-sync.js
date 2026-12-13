/* =========================================================
   sheets-sync.js — Automatic Google Sheets Student Data Sync
   Target Spreadsheet ID: 12ko4qBHb9P8DlNPIDng6ErUYwnSZV0W17SzIDa67BFA
   ========================================================= */

window.BioSheetsSync = (function () {
  const SHEET_ID = '12ko4qBHb9P8DlNPIDng6ErUYwnSZV0W17SzIDa67BFA';
  const SHEET_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/edit`;
  const ENDPOINT_KEY = 'biodigest_gsheet_webapp_url_v1';
  const DEFAULT_ENDPOINT = 'https://script.google.com/macros/s/AKfycbxJ2vR_Cyha22ZIqVVM4kI50WwUwOpRbezt9kSXLR0iNgyNcAyilQ6yLkF4aWpuW5nF/exec';

  const APPS_SCRIPT_CODE = `const SPREADSHEET_ID = '${SHEET_ID}';

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(raw);
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const nowTh = Utilities.formatDate(new Date(), 'Asia/Bangkok', 'yyyy-MM-dd HH:mm:ss');

    if (data.type === 'lesson') {
      const sheet = ss.getSheetByName('ความคืบหน้าบทเรียน') || ss.insertSheet('ความคืบหน้าบทเรียน');
      sheet.appendRow([
        data.timestamp || nowTh,
        data.studentName || 'นักเรียน ม.ปลาย',
        data.lessonId || '',
        data.lessonTitle || '',
        'เรียนจบแล้ว',
        Number(data.xpEarned || 35)
      ]);
    } else if (data.type === 'chat') {
      const sheet = ss.getSheetByName('ประวัติแชทบอท') || ss.insertSheet('ประวัติแชทบอท');
      sheet.appendRow([
        data.timestamp || nowTh,
        data.studentName || 'นักเรียน ม.ปลาย',
        data.question || '',
        data.answer || '',
        data.mode || 'คลังความรู้'
      ]);
    } else if (data.type === 'log') {
      const sheet = ss.getSheetByName('Logfile กิจกรรม') || ss.insertSheet('Logfile กิจกรรม');
      sheet.appendRow([
        data.timestamp || nowTh,
        data.studentName || 'นักเรียน ม.ปลาย',
        data.view || '',
        data.eventType || 'CLICK',
        data.target || '',
        data.detail || ''
      ]);
    } else {
      const sheet = ss.getSheetByName('บันทึกคะแนน') || ss.insertSheet('บันทึกคะแนน');
      sheet.appendRow([
        data.timestamp || nowTh,
        data.studentName || 'นักเรียน ม.ปลาย',
        data.category || 'test',
        data.subType || 'ทดสอบเชื่อมต่อ',
        data.title || 'ทดสอบส่งข้อมูลจากแดชบอร์ด',
        Number(data.score || 0),
        Number(data.total || 0),
        Number(data.percent || 0),
        data.delta === null || data.delta === undefined ? 'ครั้งแรก' : (data.delta >= 0 ? '+' + data.delta + '%' : data.delta + '%'),
        Number(data.xpEarned || 0),
        Number(data.overallMastery || 0)
      ]);
    }
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  }
}`;

  // Auto-read ?sheetUrl=... from shared link/QR code so child's phone auto-connects!
  function checkUrlParam() {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromUrl = params.get('sheetUrl');
      if (fromUrl && fromUrl.startsWith('https://script.google.com/')) {
        localStorage.setItem(ENDPOINT_KEY, fromUrl.trim());
      }
    } catch (e) {}
  }
  checkUrlParam();

  function getEndpoint() {
    try {
      return (localStorage.getItem(ENDPOINT_KEY) || DEFAULT_ENDPOINT).trim();
    } catch (e) {
      return DEFAULT_ENDPOINT;
    }
  }

  function setEndpoint(url) {
    try {
      const clean = (url || '').trim();
      if (clean) localStorage.setItem(ENDPOINT_KEY, clean);
      else localStorage.removeItem(ENDPOINT_KEY);
    } catch (e) {}
  }

  function formatNowTh(iso) {
    const d = iso ? new Date(iso) : new Date();
    return d.toLocaleString('th-TH', {
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit'
    });
  }

  async function sendPayload(payload) {
    const url = getEndpoint();
    if (!url) return false;
    try {
      await fetch(url, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
      return true;
    } catch (e) {
      console.warn('Google Sheets sync error:', e);
      return false;
    }
  }

  function syncAttempt(entry, studentName, overallMastery) {
    return sendPayload({
      type: 'attempt',
      timestamp: formatNowTh(entry.timestamp),
      studentName: studentName || 'นักเรียน ม.ปลาย',
      category: entry.category,
      subType: entry.subType,
      title: entry.title,
      score: entry.score,
      total: entry.total,
      percent: entry.percent,
      delta: entry.delta,
      xpEarned: entry.xpEarned,
      overallMastery: overallMastery || 0
    });
  }

  function syncLesson(lessonId, lessonTitle, studentName) {
    return sendPayload({
      type: 'lesson',
      timestamp: formatNowTh(),
      studentName: studentName || 'นักเรียน ม.ปลาย',
      lessonId,
      lessonTitle: lessonTitle || lessonId,
      xpEarned: 35
    });
  }

  function syncChatLog(chatEntry) {
    return sendPayload({
      type: 'chat',
      timestamp: formatNowTh(chatEntry.timestamp),
      studentName: chatEntry.studentName || 'นักเรียน ม.ปลาย',
      question: chatEntry.question || '',
      answer: chatEntry.answer || '',
      mode: chatEntry.mode === 'ai' ? 'AI Tutor' : 'คลังความรู้ในตัว'
    });
  }

  function syncActivityLog(logEntry) {
    return sendPayload({
      type: 'log',
      timestamp: formatNowTh(logEntry.timestamp),
      studentName: logEntry.studentName || 'นักเรียน ม.ปลาย',
      view: logEntry.view || '',
      eventType: logEntry.eventType || 'CLICK',
      target: logEntry.target || '',
      detail: logEntry.detail || ''
    });
  }

  function sendPing(studentName, overallMastery) {
    return sendPayload({
      type: 'ping',
      timestamp: formatNowTh(),
      studentName: studentName || 'นักเรียน ม.ปลาย',
      category: 'system',
      subType: 'ทดสอบเชื่อมต่อ',
      title: 'เชื่อมต่อแดชบอร์ด BioDigest สำเร็จ!',
      score: 1,
      total: 1,
      percent: 100,
      delta: null,
      xpEarned: 0,
      overallMastery: overallMastery || 0
    });
  }

  function getAutoConnectShareUrl() {
    const base = (window.location.protocol === 'http:' || window.location.protocol === 'https:')
      ? (window.location.origin + window.location.pathname)
      : 'https://krupatchree-del.github.io/biologyforkid/';
    const ep = getEndpoint();
    return ep ? `${base}?sheetUrl=${encodeURIComponent(ep)}` : base;
  }

  function renderPanelHtml() {
    const ep = getEndpoint();
    const isConnected = ep.startsWith('https://script.google.com/');
    return `
      <div class="card" style="margin-bottom:20px; border-color:${isConnected ? 'var(--success)' : 'var(--primary-soft)'};">
        <div class="card-header">
          <div>
            <span class="badge ${isConnected ? 'badge-green' : 'badge-orange'}">
              ${isConnected ? '✅ เชื่อมต่อ Google Sheets อัตโนมัติแล้ว' : '☁️ พร้อมเชื่อมต่อ Google Sheets อัตโนมัติ'}
            </span>
            <h3 class="card-title" style="margin-top:6px;">📊 ระบบเก็บข้อมูลนักเรียนลง Google Sheet อัตโนมัติ</h3>
          </div>
          <a class="btn btn-outline btn-sm" href="${SHEET_URL}" target="_blank" rel="noopener">📂 เปิดดู Google Sheet →</a>
        </div>

        <p style="font-size:0.88rem; color:var(--text-muted); margin-bottom:12px;">
          Sheet ID: <code>${SHEET_ID}</code> — ออกแบบครบ 3 แท็บอัตโนมัติแล้ว (<strong>ภาพรวมนักเรียน</strong>, <strong>บันทึกคะแนน</strong>, <strong>ความคืบหน้าบทเรียน</strong>)
          เมื่อลูกเรียนจบบท ทำแบบฝึก ใบงาน หรือข้อสอบ ระบบจะส่งคะแนนเข้า Google Sheet ให้อัตโนมัติทันที
        </p>

        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
          <input type="url" id="gsheetWebAppInput" class="text-input" style="flex:1; min-width:260px;"
            value="${ep.replace(/"/g, '&quot;')}"
            placeholder="วาง Google Apps Script Web App URL (https://script.google.com/macros/s/.../exec)" />
          <button class="btn btn-primary btn-sm" id="gsheetSaveBtn">💾 บันทึก URL</button>
          <button class="btn btn-secondary btn-sm" id="gsheetTestBtn" ${!isConnected ? 'disabled' : ''}>🧪 ทดสอบส่งข้อมูล</button>
          <button class="btn btn-secondary btn-sm" id="gsheetSyncAllBtn" ${!isConnected ? 'disabled' : ''}>☁️ ซิงก์ประวัติทั้งหมด</button>
        </div>

        <details style="font-size:0.86rem; color:var(--text-muted); background:var(--surface-alt); padding:10px 14px; border-radius:12px; border:1px solid var(--border);">
          <summary style="cursor:pointer; font-weight:600; color:var(--primary);">📖 วิธีเปิด Web App URL (ทำครั้งเดียว ~30 วินาที)</summary>
          <ol style="margin:8px 0 10px 18px; line-height:1.7;">
            <li>เปิด <a href="${SHEET_URL}" target="_blank" rel="noopener">Google Sheet ของคุณ</a> → กดเมนู <strong>ส่วนขยาย (Extensions) → Apps Script</strong></li>
            <li>กดปุ่ม <strong>📋 คัดลอกโค้ด Apps Script</strong> ด้านล่าง แล้ววางทับโค้ดเดิมทั้งหมด จากนั้นกด <strong>บันทึก (Ctrl+S)</strong></li>
            <li>กด <strong>ทำให้ใช้งานได้ (Deploy) → การทำให้ใช้งานได้รายการใหม่ (New deployment)</strong> → เลือกประเภท <strong>เว็บแอป (Web app)</strong> → ผู้ที่มีสิทธิ์เข้าถึงเลือก <strong>ทุกคน (Anyone)</strong> → กด Deploy</li>
            <li>คัดลอก <strong>Web app URL</strong> ที่ได้มาวางในช่องด้านบนแล้วกด <strong>💾 บันทึก URL</strong> (ลิงก์ QR Code หน้าแรกจะพ่วงการซิงก์นี้ให้เครื่องลูกอัตโนมัติด้วย!)</li>
          </ol>
          <button class="btn btn-outline btn-sm" id="gsheetCopyCodeBtn">📋 คัดลอกโค้ด Apps Script</button>
        </details>
      </div>
    `;
  }

  function bindPanelEvents(containerEl, showToast, onRefresh) {
    const saveBtn = containerEl.querySelector('#gsheetSaveBtn');
    const testBtn = containerEl.querySelector('#gsheetTestBtn');
    const syncAllBtn = containerEl.querySelector('#gsheetSyncAllBtn');
    const copyCodeBtn = containerEl.querySelector('#gsheetCopyCodeBtn');
    const input = containerEl.querySelector('#gsheetWebAppInput');

    if (saveBtn && input) {
      saveBtn.onclick = () => {
        setEndpoint(input.value);
        showToast(input.value.trim() ? '✅ บันทึกลิงก์ Google Sheets แล้ว พร้อมซิงก์อัตโนมัติ!' : 'ล้างลิงก์ Google Sheets แล้ว');
        if (onRefresh) onRefresh();
      };
    }

    if (testBtn) {
      testBtn.onclick = async () => {
        const s = window.BioStore.getState();
        await sendPing(s.studentName, window.BioStore.getOverallMastery());
        showToast('🧪 ส่งข้อมูลทดสอบเข้า Google Sheet แล้ว! ลองเปิดดูในแท็บ "บันทึกคะแนน" ได้เลย');
      };
    }

    if (syncAllBtn) {
      syncAllBtn.onclick = async () => {
        const s = window.BioStore.getState();
        const mastery = window.BioStore.getOverallMastery();
        for (const att of s.attempts) {
          await syncAttempt(att, s.studentName, mastery);
        }
        showToast(`☁️ ซิงก์ประวัติทั้งหมด ${s.attempts.length} รายการขึ้น Google Sheet เรียบร้อย!`);
      };
    }

    if (copyCodeBtn) {
      copyCodeBtn.onclick = () => {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(APPS_SCRIPT_CODE).then(() => {
            showToast('📋 คัดลอกโค้ด Apps Script เรียบร้อย! นำไปวางใน Extensions → Apps Script ได้เลย');
          });
        }
      };
    }
  }

  return {
    SHEET_ID,
    SHEET_URL,
    getEndpoint,
    setEndpoint,
    syncAttempt,
    syncLesson,
    syncChatLog,
    syncActivityLog,
    getAutoConnectShareUrl,
    renderPanelHtml,
    bindPanelEvents
  };
})();
