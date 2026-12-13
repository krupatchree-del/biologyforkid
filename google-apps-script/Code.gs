/**
 * BioDigest ม.ปลาย — Google Apps Script Web App Receiver
 * ผูกกับ Google Sheet ID: 12ko4qBHb9P8DlNPIDng6ErUYwnSZV0W17SzIDa67BFA
 *
 * วิธีเปิดใช้งาน (ทำครั้งเดียว ~30 วินาที):
 * 1. เปิด Google Sheet ของคุณ → เมนู ส่วนขยาย (Extensions) → Apps Script
 * 2. วางโค้ดนี้ทับของเดิมแล้วกด บันทึก (Ctrl+S)
 * 3. กดปุ่ม ทำให้ใช้งานได้ (Deploy) → การทำให้ใช้งานได้รายการใหม่ (New deployment)
 * 4. เลือกประเภท "เว็บแอป" (Web app) → ผู้ที่มีสิทธิ์เข้าถึงเลือก "ทุกคน" (Anyone) → กด Deploy
 * 5. คัดลอก Web App URL (https://script.google.com/macros/s/.../exec) มาวางในหน้า "พัฒนาการและสถิติ" ของแดชบอร์ด
 */

const SPREADSHEET_ID = '12ko4qBHb9P8DlNPIDng6ErUYwnSZV0W17SzIDa67BFA';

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
    .createTextOutput(JSON.stringify({ ok: true, service: 'BioDigest Google Sheets Sync', sheetId: SPREADSHEET_ID }))
    .setMimeType(ContentService.MimeType.JSON);
}
