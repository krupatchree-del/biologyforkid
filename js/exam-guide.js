/* =========================================================
   exam-guide.js — Complete High-School Biology Exam Prep Handbook
   Page 1: 7-Day Study Plan (Interactive Checklist)
   Part 1: Illustrated Core Summaries (4 Custom Diagrams + Master Tables)
   Part 2: Top 10 High-Yield Exam Hotspots & Common Traps
   Part 3: Complete 48-Question Exam Bank (Tiers 1–4) with Toggleable Answer Key
   ========================================================= */

window.BioExamGuide = (function () {
  const PLAN_KEY = 'biodigest_study_plan_v1';

  const STUDY_PLAN = [
    {
      day: 'วันที่ 1',
      title: 'วางโครงสร้างใหญ่: ทางเดินอาหาร vs อวัยวะช่วยย่อย',
      duration: '25 นาที',
      tasks: 'อ่านบทที่ 1 + คลิกสำรวจแผนภาพโต้ตอบทั้ง 10 จุด + ดูแอนิเมชันจำลอง 7 ด่าน 1 รอบ',
      goal: 'จำลำดับอวัยวะจากปากถึงทวารหนักได้แม่น และแยกการย่อยเชิงกล vs เชิงเคมีได้ 100%',
      targetView: 'lessons'
    },
    {
      day: 'วันที่ 2',
      title: 'เจาะลึกปาก หลอดอาหาร และกระเพาะอาหาร',
      duration: '30 นาที',
      tasks: 'อ่านบทที่ 2–3 + จำเซลล์กระเพาะ 4 ชนิด (Parietal, Chief, Mucous, G-cell) + ทำแฟลชการ์ดหมวดอวัยวะ',
      goal: 'เข้าใจกลไกการกลืน (Epiglottis, Peristalsis) และทำไมกระเพาะไม่ย่อยตัวเอง',
      targetView: 'exercises'
    },
    {
      day: 'วันที่ 3',
      title: 'หัวใจของบทนี้: ลำไส้เล็ก ตับ ถุงน้ำดี ตับอ่อน & เอนไซม์',
      duration: '35 นาที',
      tasks: 'อ่านบทที่ 4 + ท่องตารางเอนไซม์ Master Sheet + ทำเกมจับคู่เอนไซม์และใบงานที่ 2',
      goal: 'แม่นแหล่งสร้าง สารตั้งต้น ผลิตภัณฑ์ และค่า pH ของเอนไซม์ทุกตัว + กลไก Enterokinase',
      targetView: 'worksheets'
    },
    {
      day: 'วันที่ 4',
      title: 'การดูดซึมที่วิลลัส ลำไส้ใหญ่ ฮอร์โมน & โรคระบบย่อย',
      duration: '30 นาที',
      tasks: 'อ่านบทที่ 5–6 + ทำใบงานที่ 3–4 + เล่นเกมโยงเส้นจับคู่ครบ 4 ด่าน',
      goal: 'แยกเส้นทางหลอดเลือดฝอย vs Lacteal ได้ทันที และจำฮอร์โมน Gastrin / Secretin / CCK ได้',
      targetView: 'exercises'
    },
    {
      day: 'วันที่ 5',
      title: 'ฝึกทำข้อสอบระดับพื้นฐานและปานกลาง (24 ข้อ)',
      duration: '30 นาที',
      tasks: 'ทำคลังข้อสอบชุดที่ 1 (ง่าย) และชุดที่ 2 (ปานกลาง) แบบจับเวลา + อ่านเฉลยทุกข้อที่ผิด',
      goal: 'ทำคะแนนชุดที่ 1 และ 2 ให้ได้อย่างน้อย 80% ขึ้นไป',
      targetView: 'exams'
    },
    {
      day: 'วันที่ 6',
      title: 'อัปเลเวลสู่โจทย์วิเคราะห์ & แนวข้อสอบ A-Level (24 ข้อ)',
      duration: '35 นาที',
      tasks: 'ทำคลังข้อสอบชุดที่ 3 (ยาก) และชุดที่ 4 (A-Level โจทย์หลอดทดลอง) + ทบทวน 10 จุดหลอกในคู่มือนี้',
      goal: 'วิเคราะห์โจทย์หลอดทดลองเรื่องค่า pH อุณหภูมิ น้ำดี และผลจากการผ่าตัดอวัยวะได้',
      targetView: 'exams'
    },
    {
      day: 'วันที่ 7',
      title: 'โค้งสุดท้ายก่อนสอบ: ปิดจุดอ่อน & ซ้อมเสมือนจริง',
      duration: '25 นาที',
      tasks: 'เช็กหน้า "พัฒนาการและสถิติ" เพื่อดูบทที่คะแนนต่ำสุด + ทบทวนเฉพาะจุดนั้น + ทำข้อสอบชุดที่ยังไม่เต็มซ้ำ',
      goal: 'ความเชี่ยวชาญรวม ≥ 85% พร้อมเข้าห้องสอบอย่างมั่นใจเต็มร้อย!',
      targetView: 'analytics'
    }
  ];

  const HIGH_YIELD_TRAPS = [
    {
      num: 1,
      badge: 'ออกสอบบ่อยอันดับ 1',
      title: 'น้ำดี (Bile) ไม่ใช่เอนไซม์ และจัดเป็น "การย่อยเชิงกล"',
      detail: 'ตับเป็นผู้สร้างน้ำดี ถุงน้ำดีแค่เก็บและทำให้เข้มข้น น้ำดีไม่มีเอนไซม์ใด ๆ แต่มี <strong>เกลือน้ำดี (Bile salts)</strong> ช่วยตีไขมันก้อนใหญ่ให้แตกเป็นหยดเล็ก ๆ (<em>Emulsification</em>) เพื่อเพิ่มพื้นที่ผิวให้ Lipase ย่อยเร็วขึ้น'
    },
    {
      num: 2,
      badge: 'จุดหลอกยอดฮิต',
      title: 'Enterokinase สร้างจาก "ผนังลำไส้เล็ก" ไม่ใช่ตับอ่อน!',
      detail: 'ตับอ่อนส่งเอนไซม์โปรตีนในรูปยังไม่ทำงาน (Trypsinogen, Chymotrypsinogen, Procarboxypeptidase) เข้า Duodenum โดยตัวแรกที่จุดชนวนคือ <strong>Enterokinase จากผนังลำไส้เล็ก</strong> เปลี่ยน Trypsinogen → Trypsin จากนั้น Trypsin จึงไปกระตุ้นตัวที่เหลือต่อ'
    },
    {
      num: 3,
      badge: 'ออกสอบทุกปี',
      title: 'จำเส้นทางดูดซึมที่วิลลัส 2 สายห้ามสลับกัน',
      detail: '<strong>สายหลอดเลือดฝอย (Capillaries) → Hepatic portal vein → ตับ:</strong> กลูโคส, กาแล็กโทส, ฟรักโทส, กรดอะมิโน, วิตามินละลายน้ำ (B, C) | <strong>สายท่อน้ำเหลืองฝอย (Lacteal):</strong> ไขมันในรูป Chylomicron และวิตามินละลายในไขมัน (A, D, E, K)'
    },
    {
      num: 4,
      badge: 'ห้ามพลาด',
      title: 'Salivary amylase หยุดทำงานทันทีเมื่อถึงกระเพาะอาหาร',
      detail: 'อะไมเลสในน้ำลายทำงานดีที่ pH 6.5–7.0 เมื่อกลืนลงกระเพาะอาหารที่มีกรด HCl เข้มข้น (pH 1.5–2.5) เอนไซม์จะเสียสภาพธรรมชาติ (Denature) ทันที และแป้งในปากย่อยได้แค่ระดับมอลโทส/เดกซ์ทริน ยังไม่ถึงกลูโคส'
    },
    {
      num: 5,
      badge: 'สูตรจำเซลล์กระเพาะ',
      title: 'แยกเซลล์ 4 ชนิดในต่อมกระเพาะอาหารให้ขาด',
      detail: '<strong>Parietal</strong> = กรด HCl + Intrinsic factor (ช่วยดูดซึมวิตามิน B12) | <strong>Chief</strong> = Pepsinogen (เจอ HCl → Pepsin) | <strong>Mucous neck</strong> = เมือกเบสอ่อนป้องกันกระเพาะย่อยตัวเอง | <strong>G-cell</strong> = ฮอร์โมน Gastrin'
    },
    {
      num: 6,
      badge: 'สูตรจำฮอร์โมน 3 ตัว',
      title: 'Gastrin vs Secretin vs CCK',
      detail: '<strong>Gastrin</strong> (กระเพาะสร้าง) → กระตุ้นกระเพาะหลั่ง HCl | <strong>Secretin</strong> (Duodenum สร้างเมื่อเจอกรด) → สั่งตับอ่อนปล่อยเบส NaHCO₃ | <strong>CCK</strong> (Duodenum สร้างเมื่อเจอไขมัน/โปรตีน) → สั่งถุงน้ำดีบีบปล่อยน้ำดี + ตับอ่อนปล่อยเอนไซม์'
    },
    {
      num: 7,
      badge: 'ข้อสอบ A-Level ชอบถาม',
      title: 'ตัดถุงน้ำดีแล้วยังย่อยไขมันได้ไหม?',
      detail: '<strong>ยังย่อยได้บ้าง!</strong> เพราะตับยังสร้างน้ำดีและไหลลง Duodenum ทีละน้อยต่อเนื่อง แต่ไม่มีถุงน้ำดีเก็บน้ำดีเข้มข้นไว้ปล่อยทีเดียว จึงควรเลี่ยงอาหารมันจัดและของทอด'
    },
    {
      num: 8,
      badge: 'ข้อสอบหลอดทดลอง',
      title: 'หลักวิเคราะห์โจทย์หลอดทดลองเอนไซม์',
      detail: 'เช็ก 3 อย่างเสมอ: (1) <strong>ความจำเพาะ</strong> (Amylase-แป้ง, Pepsin/Trypsin-โปรตีน, Lipase-ไขมัน) (2) <strong>pH</strong> (Pepsin ~2, Amylase ~7, Trypsin/Lipase ~8) (3) <strong>อุณหภูมิ</strong> (~37°C ดีที่สุด; ถ้าต้มเดือด = Denature ย่อยไม่ได้เลย)'
    },
    {
      num: 9,
      badge: 'ลำไส้เล็ก 3 ส่วน',
      title: 'Duodenum — Jejunum — Ileum หน้าที่ต่างกัน',
      detail: '<strong>Duodenum</strong> = จุดย่อยอาหารมากที่สุด (รับน้ำดี+น้ำย่อยตับอ่อน) | <strong>Jejunum</strong> = ดูดซึมสารอาหารมากที่สุด | <strong>Ileum</strong> = ดูดซึมวิตามิน B12 และเกลือน้ำดีกลับ'
    },
    {
      num: 10,
      badge: 'ลำไส้ใหญ่ & แบคทีเรีย',
      title: 'ลำไส้ใหญ่ไม่มีการย่อย แต่มี E. coli สร้างวิตามิน',
      detail: 'ลำไส้ใหญ่ดูดซึมน้ำและแร่ธาตุกลับ แบคทีเรีย <em>E. coli</em> ช่วยสังเคราะห์ <strong>วิตามิน K</strong> (ช่วยการแข็งตัวของเลือด) และ <strong>วิตามิน B12</strong> หากกินยาปฏิชีวนะนาน ๆ อาจทำให้ขาดวิตามิน K ได้'
    }
  ];

  let showAnswerSection = true;
  let activeTierFilter = 'all';

  function loadPlanState() {
    try {
      return JSON.parse(localStorage.getItem(PLAN_KEY) || '{}');
    } catch (e) {
      return {};
    }
  }

  function savePlanState(map) {
    try {
      localStorage.setItem(PLAN_KEY, JSON.stringify(map));
    } catch (e) {}
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderInto(containerEl, onNavigate) {
    const planState = loadPlanState();
    const doneDays = STUDY_PLAN.filter((_, i) => planState['d' + i]).length;
    const exams = window.BioExamsData || [];
    const enzymes = (window.BioLessonsData && window.BioLessonsData.enzymes) || [];
    const letters = ['ก', 'ข', 'ค', 'ง'];

    const filteredExams = activeTierFilter === 'all'
      ? exams
      : exams.filter(ex => ex.id === activeTierFilter);

    containerEl.innerHTML = `
      <!-- Top Action Bar (Hidden on Print) -->
      <div class="card no-print" style="margin-bottom:20px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; background:linear-gradient(135deg, #f0fdfa 0%, #eef2ff 100%); border-color:var(--primary-soft);">
        <div>
          <span class="badge badge-indigo">📘 คู่มือเตรียมสอบฉบับสมบูรณ์ (BioDigest Handbook)</span>
          <h3 style="font-size:1.2rem; margin-top:4px;">สรุปเนื้อหา + แผนอ่านหนังสือ 7 วัน + 10 ประเด็นออกสอบบ่อย + ข้อสอบครบ 48 ข้อ</h3>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn btn-secondary btn-sm" id="guideJumpPlan">📅 แผน 7 วัน</button>
          <button class="btn btn-secondary btn-sm" id="guideJumpSummary">🖼️ สรุปเนื้อหา</button>
          <button class="btn btn-secondary btn-sm" id="guideJumpTraps">🔥 จุดออกสอบบ่อย</button>
          <button class="btn btn-secondary btn-sm" id="guideJumpBank">📋 ข้อสอบ 48 ข้อ</button>
          <button class="btn btn-secondary btn-sm" id="guideJumpKey">✅ เฉลยท้ายเล่ม</button>
          <button class="btn btn-primary btn-sm" id="guidePrintBtn">🖨️ พิมพ์ / บันทึกเป็น PDF</button>
        </div>
      </div>

      <!-- ==================== PAGE 1: COVER & 7-DAY STUDY PLAN ==================== -->
      <section id="secGuidePlan" class="card guide-section" style="margin-bottom:22px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px; padding-bottom:18px; border-bottom:2px solid var(--primary-soft); margin-bottom:18px;">
          <div style="flex:1; min-width:260px;">
            <span class="badge badge-teal" style="margin-bottom:8px;">หน้าแรกคู่มือเตรียมสอบ • ชีววิทยา ม.ปลาย (สสวท. / A-Level)</span>
            <h2 style="font-size:1.55rem; color:var(--primary); line-height:1.3;">คู่มือพิชิตข้อสอบ: ระบบย่อยอาหารของมนุษย์</h2>
            <p style="color:var(--text-muted); margin-top:6px;">
              วางแผนอ่านหนังสือแบบเป็นระบบวันละ 25–35 นาที ครบ 7 วัน เปลี่ยนจากไม่เข้าใจให้ทำข้อสอบได้คะแนนระดับท็อป
            </p>
            <div style="margin-top:12px; display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
              <span class="badge badge-green">ความคืบหน้าแผนอ่านหนังสือ: ${doneDays} / ${STUDY_PLAN.length} วัน (${Math.round((doneDays / STUDY_PLAN.length) * 100)}%)</span>
            </div>
          </div>
          <div style="width:155px; height:155px; border-radius:16px; border:1px solid var(--border); background:#fff; padding:8px; flex-shrink:0;">
            <img src="assets/images/digestive-overview.jpg" alt="แผนภาพระบบย่อยอาหาร" style="width:100%; height:100%; object-fit:contain;" />
          </div>
        </div>

        <h3 style="font-size:1.15rem; color:var(--text); margin-bottom:12px;">📅 แผนการอ่านหนังสือเตรียมสอบ 7 วัน (ติ๊กเมื่อทำเสร็จในแต่ละวัน)</h3>
        <div style="display:flex; flex-direction:column; gap:10px;">
          ${STUDY_PLAN.map((p, i) => {
            const checked = !!planState['d' + i];
            return `
              <div class="plan-day-card ${checked ? 'plan-done' : ''}" style="display:flex; gap:14px; align-items:flex-start; padding:14px 16px; border-radius:14px; border:1.5px solid ${checked ? 'var(--success)' : 'var(--border)'}; background:${checked ? '#f0fdf4' : 'var(--surface-alt)'};">
                <input type="checkbox" class="plan-checkbox" data-pday="${i}" ${checked ? 'checked' : ''} style="width:20px; height:20px; margin-top:3px; accent-color:var(--primary); cursor:pointer; flex-shrink:0;" />
                <div style="flex:1;">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                    <div>
                      <span class="badge ${checked ? 'badge-green' : 'badge-teal'}">${p.day}</span>
                      <strong style="margin-left:6px; font-size:0.98rem;">${escapeHtml(p.title)}</strong>
                    </div>
                    <span style="font-size:0.82rem; color:var(--text-light);">⏱ ${p.duration}</span>
                  </div>
                  <div style="font-size:0.9rem; color:var(--text); margin-top:6px;"><strong>สิ่งที่ต้องทำ:</strong> ${escapeHtml(p.tasks)}</div>
                  <div style="font-size:0.86rem; color:var(--primary); margin-top:3px;"><strong>🎯 เป้าหมายวันนี้:</strong> ${escapeHtml(p.goal)}</div>
                </div>
                <button class="btn btn-outline btn-sm no-print" data-pnav="${p.targetView}" style="flex-shrink:0;">ไปฝึก →</button>
              </div>
            `;
          }).join('')}
        </div>

        <div class="concept-box tip-box" style="margin-top:16px;">
          <strong>🏆 เทคนิคอ่านให้จำแม่นใน 7 วัน:</strong> อย่าอ่านอย่างเดียว! ทุกครั้งที่อ่านจบ 1 บท ให้ลอง <strong>ปิดเนื้อหาแล้วชี้ตำแหน่งอวัยวะบนภาพ + เล่นเกมโยงเส้น</strong> จากนั้นทวนเฉพาะข้อที่ตอบผิดซ้ำอีกครั้งในวันรุ่งขึ้น (Active Recall) จะช่วยให้จำได้ยาวนานกว่าการอ่านซ้ำ 3 เท่า
        </div>
      </section>

      <!-- ==================== PART 1: ILLUSTRATED CORE CONTENT ==================== -->
      <section id="secGuideSummary" class="card guide-section page-break" style="margin-bottom:22px;">
        <div class="card-header">
          <h3 class="card-title">🖼️ ส่วนที่ 1: สรุปเนื้อหาสำคัญพร้อมภาพประกอบเข้าใจง่าย</h3>
          <span class="badge badge-teal">ครอบคลุมครบ 6 บทเรียน</span>
        </div>

        <div class="grid-2" style="margin-bottom:18px;">
          <div style="border:1px solid var(--border); border-radius:16px; padding:14px; background:#fff;">
            <img src="assets/images/digestive-overview.jpg" alt="ภาพรวมระบบย่อยอาหาร" style="width:100%; height:220px; object-fit:contain; border-radius:10px;" />
            <h4 style="color:var(--primary); margin:10px 0 4px;">1. ภาพรวมทางเดินอาหาร &amp; ช่องปาก–หลอดอาหาร</h4>
            <p style="font-size:0.9rem; color:var(--text-muted);">
              <strong>เส้นทางอาหาร:</strong> ปาก → คอหอย → หลอดอาหาร → กระเพาะ → ลำไส้เล็ก → ลำไส้ใหญ่ → ทวารหนัก<br/>
              <strong>ช่องปาก (pH ~6.8):</strong> ฟันบดเคี้ยว (เชิงกล) + <em>Salivary amylase</em> ย่อยแป้ง → มอลโทส/เดกซ์ทริน<br/>
              <strong>หลอดอาหาร:</strong> ฝาปิดกล่องเสียง (<em>Epiglottis</em>) ปิดหลอดลม + บีบตัวแบบ <em>Peristalsis</em> ลงกระเพาะ
            </p>
          </div>

          <div style="border:1px solid var(--border); border-radius:16px; padding:14px; background:#fff;">
            <img src="assets/images/stomach-detail.jpg" alt="กระเพาะอาหาร" style="width:100%; height:220px; object-fit:contain; border-radius:10px;" />
            <h4 style="color:#ea580c; margin:10px 0 4px;">2. กระเพาะอาหาร (pH 1.5–2.5) &amp; เซลล์ต่อมกระเพาะ</h4>
            <p style="font-size:0.9rem; color:var(--text-muted);">
              <strong>Parietal cells:</strong> หลั่งกรด HCl (ฆ่าเชื้อ + กระตุ้นเอนไซม์) และ Intrinsic factor (ช่วยดูดซึม B12)<br/>
              <strong>Chief cells:</strong> หลั่ง <em>Pepsinogen</em> → (HCl) → <strong>Pepsin</strong> ย่อยโปรตีน → พอลิเพปไทด์สายสั้น<br/>
              <strong>Mucous cells:</strong> สร้างเมือกเคลือบผนัง | <strong>G-cells:</strong> หลั่งฮอร์โมน <em>Gastrin</em>
            </p>
          </div>

          <div style="border:1px solid var(--border); border-radius:16px; padding:14px; background:#fff;">
            <img src="assets/images/accessory-organs.jpg" alt="ตับ ถุงน้ำดี ตับอ่อน และดูโอดีนัม" style="width:100%; height:220px; object-fit:contain; border-radius:10px;" />
            <h4 style="color:#7c3aed; margin:10px 0 4px;">3. ตับ ถุงน้ำดี ตับอ่อน และลำไส้เล็กส่วนต้น (pH ~7.8)</h4>
            <p style="font-size:0.9rem; color:var(--text-muted);">
              <strong>ตับสร้างน้ำดี → เก็บที่ถุงน้ำดี:</strong> ไม่มีเอนไซม์ ใช้เกลือน้ำดีตีไขมัน (<em>Emulsification</em>)<br/>
              <strong>ตับอ่อน:</strong> หลั่ง <strong>NaHCO₃</strong> สะเทินกรด + เอนไซม์ Amylase, Lipase, Trypsinogen, Chymotrypsinogen, Procarboxypeptidase<br/>
              <strong>ผนังลำไส้เล็ก:</strong> หลั่ง <em>Enterokinase</em> + เอนไซม์ย่อยขั้นสุดท้าย (Maltase, Sucrase, Lactase, Dipeptidase)
            </p>
          </div>

          <div style="border:1px solid var(--border); border-radius:16px; padding:14px; background:#fff;">
            <img src="assets/images/villi-absorption.jpg" alt="การดูดซึมที่วิลลัส" style="width:100%; height:220px; object-fit:contain; border-radius:10px;" />
            <h4 style="color:#059669; margin:10px 0 4px;">4. การดูดซึมที่วิลลัส &amp; ลำไส้ใหญ่</h4>
            <p style="font-size:0.9rem; color:var(--text-muted);">
              <strong>หลอดเลือดฝอย → Hepatic portal vein → ตับ:</strong> กลูโคส, กาแล็กโทส, ฟรักโทส, กรดอะมิโน, วิตามิน B, C<br/>
              <strong>ท่อน้ำเหลืองฝอย (Lacteal):</strong> กรดไขมัน+กลีเซอรอล (รูป <em>Chylomicron</em>) + วิตามิน A, D, E, K<br/>
              <strong>ลำไส้ใหญ่:</strong> ดูดซึมน้ำและแร่ธาตุ แบคทีเรีย <em>E. coli</em> สร้างวิตามิน K และ B12
            </p>
          </div>
        </div>

        <h4 style="margin:14px 0 10px; color:var(--primary);">🧪 ตารางสรุปเอนไซม์สำคัญทั้งหมด (แผ่นเดียวจบ!)</h4>
        <div class="bio-table-wrap">
          <table class="bio-table">
            <thead>
              <tr>
                <th>เอนไซม์</th>
                <th>แหล่งสร้าง</th>
                <th>บริเวณทำงาน</th>
                <th>สารตั้งต้น → ผลิตภัณฑ์</th>
                <th>pH</th>
              </tr>
            </thead>
            <tbody>
              ${enzymes.map(e => `
                <tr>
                  <td><strong>${escapeHtml(e.name)}</strong></td>
                  <td>${escapeHtml(e.source)}</td>
                  <td>${escapeHtml(e.site)}</td>
                  <td>${escapeHtml(e.substrate)} → <strong>${escapeHtml(e.product)}</strong></td>
                  <td>${escapeHtml(e.ph)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <!-- ==================== PART 2: TOP 10 HIGH-YIELD EXAM TRAPS ==================== -->
      <section id="secGuideTraps" class="card guide-section page-break" style="margin-bottom:22px;">
        <div class="card-header">
          <h3 class="card-title">🔥 ส่วนที่ 2: 10 ประเด็นออกสอบบ่อย &amp; จุดหลอกที่ต้องจำให้แม่น</h3>
          <span class="badge badge-orange">คัดเน้น ๆ จากแนวข้อสอบ ม.ปลาย &amp; A-Level</span>
        </div>

        <div class="grid-2">
          ${HIGH_YIELD_TRAPS.map(t => `
            <div style="padding:14px 16px; border-radius:14px; border:1px solid var(--border); background:var(--surface-alt);">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
                <span class="badge badge-orange">ประเด็นที่ ${t.num}</span>
                <span class="badge badge-teal">${escapeHtml(t.badge)}</span>
              </div>
              <h4 style="font-size:0.98rem; color:var(--text); margin-bottom:5px;">${escapeHtml(t.title)}</h4>
              <p style="font-size:0.89rem; color:var(--text-muted); line-height:1.6;">${t.detail}</p>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- ==================== PART 3: COMPLETE 48-QUESTION EXAM BANK (QUESTIONS ONLY) ==================== -->
      <section id="secGuideBank" class="card guide-section page-break" style="margin-bottom:22px;">
        <div class="card-header">
          <div>
            <h3 class="card-title">📋 ส่วนที่ 3: คลังข้อสอบทั้งหมด 48 ข้อ (ระดับ 1–4 ครบทุกชุด)</h3>
            <p style="font-size:0.88rem; color:var(--text-light); margin-top:2px;">แยกเฉพาะโจทย์และตัวเลือกสำหรับฝึกทำจริง — เฉลยและคำอธิบายละเอียดแยกไว้ที่หน้าสุดท้ายของคู่มือ</p>
          </div>
          <div class="no-print" style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
            <button class="btn btn-outline btn-sm" id="guideJumpKeyInline">✅ ข้ามไปดูเฉลยหน้าสุดท้าย →</button>
          </div>
        </div>

        <div class="no-print" style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:16px;">
          <button class="btn btn-sm ${activeTierFilter === 'all' ? 'btn-indigo' : 'btn-secondary'}" data-gtier="all">ทั้งหมด (48 ข้อ)</button>
          ${exams.map(ex => `
            <button class="btn btn-sm ${activeTierFilter === ex.id ? 'btn-indigo' : 'btn-secondary'}" data-gtier="${ex.id}">ระดับ ${ex.level} (${ex.questions.length} ข้อ)</button>
          `).join('')}
        </div>

        ${filteredExams.map(ex => `
          <div style="margin-bottom:24px;">
            <div style="padding:10px 14px; border-radius:12px; background:var(--primary-bg); border:1px solid var(--primary-soft); margin-bottom:12px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
              <strong style="color:var(--primary); font-size:1.02rem;">${escapeHtml(ex.title)}</strong>
              <span class="badge ${ex.badgeClass}">${escapeHtml(ex.badge)}</span>
            </div>

            <div style="display:flex; flex-direction:column; gap:12px;">
              ${ex.questions.map((q, qIdx) => `
                <div style="padding:13px 15px; border:1px solid var(--border); border-radius:12px; background:#fff; break-inside:avoid;">
                  <div style="font-weight:700; margin-bottom:6px; white-space:pre-line;">ข้อ ${qIdx + 1}. ${escapeHtml(q.q)}</div>
                  <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:4px 14px; font-size:0.91rem; color:var(--text-muted);">
                    ${q.options.map((opt, oi) => `
                      <div>${letters[oi]}. ${escapeHtml(opt)}</div>
                    `).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </section>

      <!-- ==================== PART 4 (FINAL PAGE): SEPARATE ANSWER KEY & EXPLANATIONS ==================== -->
      <section id="secGuideKey" class="card guide-section page-break">
        <div class="card-header">
          <div>
            <span class="badge badge-green" style="margin-bottom:4px;">หน้าสุดท้ายของคู่มือ • เฉลยแยกส่วน</span>
            <h3 class="card-title">✅ ส่วนที่ 4: เฉลยข้อสอบและคำอธิบายละเอียด (ครบ 48 ข้อ)</h3>
          </div>
          <button class="btn btn-sm ${showAnswerSection ? 'btn-secondary' : 'btn-primary'} no-print" id="guideToggleAnsBtn">
            ${showAnswerSection ? '🙈 พับซ่อนหน้าเฉลยไว้ก่อน' : '👁️ เปิดดูหน้าเฉลยทั้งหมด'}
          </button>
        </div>

        ${!showAnswerSection ? `
          <div style="text-align:center; padding:28px 16px; color:var(--text-light);">
            <p>ซ่อนหน้าเฉลยไว้เพื่อไม่ให้เผลอเห็นคำตอบขณะฝึกทำ — กดปุ่ม <strong>"👁️ เปิดดูหน้าเฉลยทั้งหมด"</strong> ด้านบนเมื่อทำเสร็จแล้วครับ</p>
          </div>
        ` : filteredExams.map(ex => `
          <div style="margin-bottom:24px;">
            <div style="padding:10px 14px; border-radius:12px; background:#f0fdf4; border:1px solid #bbf7d0; margin-bottom:12px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
              <strong style="color:#065f46; font-size:1rem;">เฉลย ${escapeHtml(ex.title)}</strong>
              <span class="badge ${ex.badgeClass}">${escapeHtml(ex.badge)}</span>
            </div>

            <!-- Quick Answer Key Grid -->
            <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(78px, 1fr)); gap:6px; margin-bottom:14px;">
              ${ex.questions.map((q, qIdx) => `
                <div style="padding:6px 8px; border-radius:8px; border:1px solid #bbf7d0; background:#f0fdf4; text-align:center; font-size:0.86rem; font-weight:700; color:#047857;">
                  ข้อ ${qIdx + 1}: ${letters[q.answer]}
                </div>
              `).join('')}
            </div>

            <!-- Detailed Explanations -->
            <div style="display:flex; flex-direction:column; gap:8px;">
              ${ex.questions.map((q, qIdx) => `
                <div style="padding:10px 13px; border:1px solid var(--border); border-radius:10px; background:var(--surface-alt); font-size:0.89rem; break-inside:avoid;">
                  <strong style="color:#047857;">ข้อ ${qIdx + 1}. เฉลยข้อ ${letters[q.answer]}</strong>
                  <span style="color:var(--text-muted);"> (${escapeHtml(q.options[q.answer])})</span><br/>
                  <span style="color:var(--text);">${escapeHtml(q.explain)}</span>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </section>
    `;

    // Bind events
    containerEl.querySelector('#guidePrintBtn').onclick = () => window.print();
    containerEl.querySelector('#guideJumpPlan').onclick = () => document.getElementById('secGuidePlan').scrollIntoView({ behavior: 'smooth' });
    containerEl.querySelector('#guideJumpSummary').onclick = () => document.getElementById('secGuideSummary').scrollIntoView({ behavior: 'smooth' });
    containerEl.querySelector('#guideJumpTraps').onclick = () => document.getElementById('secGuideTraps').scrollIntoView({ behavior: 'smooth' });
    containerEl.querySelector('#guideJumpBank').onclick = () => document.getElementById('secGuideBank').scrollIntoView({ behavior: 'smooth' });
    containerEl.querySelector('#guideJumpKey').onclick = () => document.getElementById('secGuideKey').scrollIntoView({ behavior: 'smooth' });
    containerEl.querySelector('#guideJumpKeyInline').onclick = () => document.getElementById('secGuideKey').scrollIntoView({ behavior: 'smooth' });

    containerEl.querySelector('#guideToggleAnsBtn').onclick = () => {
      showAnswerSection = !showAnswerSection;
      renderInto(containerEl, onNavigate);
    };

    containerEl.querySelectorAll('[data-gtier]').forEach(btn => {
      btn.onclick = () => {
        activeTierFilter = btn.dataset.gtier;
        renderInto(containerEl, onNavigate);
      };
    });

    containerEl.querySelectorAll('[data-pday]').forEach(cb => {
      cb.onchange = () => {
        const cur = loadPlanState();
        cur['d' + cb.dataset.pday] = cb.checked;
        savePlanState(cur);
        renderInto(containerEl, onNavigate);
      };
    });

    containerEl.querySelectorAll('[data-pnav]').forEach(btn => {
      btn.onclick = () => {
        if (onNavigate) onNavigate(btn.dataset.pnav);
      };
    });

    if (window.BioPronunciation) {
      window.BioPronunciation.annotateDOM(containerEl);
    }
  }

  return { renderInto, STUDY_PLAN, loadPlanState };
})();
