/**
 * BioDigest ม.ปลาย — Google Apps Script Web App Receiver & Secure AI Tutor Proxy
 * ผูกกับ Google Sheet ID: 12ko4qBHb9P8DlNPIDng6ErUYwnSZV0W17SzIDa67BFA
 *
 * วิธีเปิดใช้งานให้ "ทุกคนใช้ AI Tutor ได้โดยไม่ต้องกรอก Key เอง":
 * 1. นำ Google Gemini API Key ของคุณมาวางแทนคำว่า ใส่_GEMINI_API_KEY_ของคุณที่นี่ ที่บรรทัดที่ 13
 * 2. กด บันทึก (Ctrl+S)
 * 3. กด ทำให้ใช้งานได้ (Deploy) → จัดการการทำให้ใช้งานได้ (Manage deployments)
 * 4. กดรูปดินสอ ✎ → เลือก เวอร์ชันใหม่ (New version) → กด Deploy (ลิงก์เดิมไม่ต้องเปลี่ยน!)
 */

const SPREADSHEET_ID = '12ko4qBHb9P8DlNPIDng6ErUYwnSZV0W17SzIDa67BFA';
const GEMINI_API_KEY = 'ใส่_GEMINI_API_KEY_ของคุณที่นี่';

const TUTOR_SYSTEM_PROMPT =
  'คุณคือ "AI Tutor ประจำแดชบอร์ด BioDigest ม.ปลาย" ติวเตอร์อัจฉริยะที่ใจดี อธิบายเก่ง ชัดเจน และแม่นยำ ' +
  'สามารถสอนและตอบคำถามได้ครบทุกวิชาและทุกเรื่องสำหรับนักเรียนมัธยมศึกษาตอนปลาย (ชีววิทยา เคมี ฟิสิกส์ คณิตศาสตร์ ภาษาอังกฤษ สังคม ภาษาไทย การวางแผนอ่านหนังสือ และ A-Level) ' +
  'ตอบเป็นภาษาไทยสุภาพ อ่านง่าย ใช้หัวข้อและตัวหนาช่วย เมื่อมีศัพท์อังกฤษสำคัญให้ใส่คำอ่านภาษาไทยในวงเล็บด้วย';

function callGeminiServerSide(message, history, preferredModel) {
  if (!GEMINI_API_KEY || GEMINI_API_KEY.indexOf('ใส่_GEMINI') !== -1) {
    throw new Error('ยังไม่ได้ใส่ GEMINI_API_KEY ในไฟล์ Google Apps Script (บรรทัดที่ 13)');
  }

  const models = [preferredModel || 'gemini-3.8-flash', 'gemini-3.8-flash', 'gemini-4-hydrogen', 'gemini-3.5-flash-lite'];
  const uniqueModels = models.filter(function (m, i) { return m && models.indexOf(m) === i; });

  const contents = [];
  if (Array.isArray(history)) {
    history.slice(-8).forEach(function (h) {
      if (h && h.text) {
        contents.push({
          role: h.role === 'user' ? 'user' : 'model',
          parts: [{ text: String(h.text).slice(0, 1200) }]
        });
      }
    });
  }
  contents.push({ role: 'user', parts: [{ text: String(message || '').slice(0, 1500) }] });

  const payload = {
    system_instruction: { parts: [{ text: TUTOR_SYSTEM_PROMPT }] },
    contents: contents,
    generationConfig: { temperature: 0.65, maxOutputTokens: 1200 }
  };

  let lastErr = '';
  for (let i = 0; i < uniqueModels.length; i++) {
    const modelId = uniqueModels[i];
    const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(modelId) + ':generateContent?key=' + encodeURIComponent(GEMINI_API_KEY);
    const resp = UrlFetchApp.fetch(url, {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify(payload),
      muteHttpExceptions: true
    });
    const code = resp.getResponseCode();
    const json = JSON.parse(resp.getContentText() || '{}');
    if (code >= 200 && code < 300) {
      const parts = json.candidates && json.candidates[0] && json.candidates[0].content && json.candidates[0].content.parts;
      const reply = Array.isArray(parts) ? parts.map(function (p) { return p.text || ''; }).join('').trim() : '';
      if (reply) return { reply: reply, model: modelId };
    } else {
      lastErr = (json.error && json.error.message) ? json.error.message : ('HTTP ' + code);
    }
  }
  throw new Error(lastErr || 'ไม่สามารถเชื่อมต่อ Gemini API ได้');
}

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(raw);
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const nowTh = Utilities.formatDate(new Date(), 'Asia/Bangkok', 'yyyy-MM-dd HH:mm:ss');

    if (data.type === 'tutor') {
      const result = callGeminiServerSide(data.message, data.history, data.model);
      const chatSheet = ss.getSheetByName('ประวัติแชทบอท') || ss.insertSheet('ประวัติแชทบอท');
      chatSheet.appendRow([
        nowTh,
        data.studentName || 'นักเรียน ม.ปลาย',
        '[AI Tutor] ' + (data.message || ''),
        result.reply,
        'AI Tutor (' + result.model + ')'
      ]);
      return ContentService
        .createTextOutput(JSON.stringify({ ok: true, reply: result.reply, model: result.model, savedAt: nowTh }))
        .setMimeType(ContentService.MimeType.JSON);
    } else if (data.type === 'lesson') {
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
    } else if (data.type === 'attempt' || data.type === 'ping') {
      const sheet = ss.getSheetByName('บันทึกคะแนน') || ss.insertSheet('บันทึกคะแนน');
      sheet.appendRow([
        data.timestamp || nowTh,
        data.studentName || 'นักเรียน ม.ปลาย',
        data.category || 'test',
        data.subType || 'ทดสอบเชื่อมต่อ',
        data.title || 'ทดสอบส่งข้อมูลจากแดชบอร์ด BioDigest',
        Number(data.score || 0),
        Number(data.total || 0),
        Number(data.percent || 0),
        data.delta === null || data.delta === undefined ? 'ครั้งแรก' : (data.delta >= 0 ? '+' + data.delta + '%' : data.delta + '%'),
        Number(data.xpEarned || 0),
        Number(data.overallMastery || 0)
      ]);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, savedAt: nowTh }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, service: 'BioDigest Sheets & AI Tutor Proxy', sheetId: SPREADSHEET_ID }))
    .setMimeType(ContentService.MimeType.JSON);
}
