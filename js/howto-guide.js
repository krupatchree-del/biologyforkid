/* =========================================================
   howto-guide.js — Student Onboarding & How-To-Use Guide
   Visual Step-by-Step Flowchart Diagram (SVG) + Printable Document
   + Direct .md Guide Download
   ========================================================= */

window.BioHowtoGuide = (function () {
  const STEPS = [
    {
      num: 1,
      icon: '👤',
      color: '#0f766e',
      title: 'ขั้นที่ 1: ตั้งชื่อนักเรียนและปรับหน้าจอ',
      where: 'การ์ดมุมซ้ายล่าง & แถบเครื่องมือด้านบนขวา',
      action: 'คลิกที่ชื่อนักเรียนมุมซ้ายล่างเพื่อใส่ชื่อจริง/ชื่อเล่นของตนเอง (เพื่อให้ระบบเก็บคะแนนและส่งเข้า Google Sheet ตรงชื่อ) จากนั้นปรับขนาดตัวอักษร โหมดกลางวัน/กลางคืน หรือปุ่มคำอ่านไทยตามถนัด',
      btnLabel: '✎ เปิดตั้งค่าชื่อนักเรียน',
      target: '__profile__'
    },
    {
      num: 2,
      icon: '📘',
      color: '#0284c7',
      title: 'ขั้นที่ 2: ดูแผนการอ่านหนังสือ 7 วัน',
      where: 'เมนู "📘 คู่มือเตรียมสอบ & แผนอ่าน"',
      action: 'เริ่มต้นด้วยการดูแผนอ่านหนังสือ 7 วัน วันละ 25–35 นาที เพื่อรู้ว่าวันนี้ควรอ่านบทไหนและทำแบบฝึกชุดใด พร้อมติ๊กเช็กลิสต์เมื่อทำเสร็จในแต่ละวัน',
      btnLabel: '📘 เปิดแผนอ่าน 7 วัน →',
      target: 'guide'
    },
    {
      num: 3,
      icon: '🎬',
      color: '#ea580c',
      title: 'ขั้นที่ 3: เรียนเนื้อหา 6 บท + ดูภาพจำลอง 3 มิติ 7 ด่าน',
      where: 'เมนู "📖 บทเรียน & แผนภาพ" และ "🎬 จำลองการย่อย 7 ด่าน"',
      action: 'อ่านสรุปเนื้อหาพร้อมภาพประกอบ 6 บท คลิกสำรวจหมุดอวัยวะ 10 จุด แล้วเปิดดูแอนิเมชัน 3 มิติ 7 ด่านพร้อมฟังเสียงบรรยายไทยและดนตรีคลอ กด "เรียนจบบทนี้" เพื่อสะสม +35 XP',
      btnLabel: '🎬 ไปดูจำลอง 7 ด่าน →',
      target: 'simulator'
    },
    {
      num: 4,
      icon: '🧩',
      color: '#7c3aed',
      title: 'ขั้นที่ 4: ฝึกความแม่นด้วยแบบฝึก 5 รูปแบบ & ใบงาน 4 ชุด',
      where: 'เมนู "🧩 แบบฝึกหัด 5 รูปแบบ" และ "📝 ใบงานออนไลน์"',
      action: 'ฝึกจำศัพท์ด้วยแฟลชการ์ด 3 มิติ, ทำเลือกตอบด่วน, จับคู่การ์ด, โยงเส้นจับคู่ และชี้ตำแหน่งบนภาพอวัยวะ จากนั้นส่งใบงานออนไลน์ครบ 4 ชุด (คะแนนส่วนนี้จะถูกคิดเป็นประสิทธิภาพกระบวนการ E1)',
      btnLabel: '🧩 ไปทำแบบฝึกหัด →',
      target: 'exercises'
    },
    {
      num: 5,
      icon: '🎯',
      color: '#db2777',
      title: 'ขั้นที่ 5: ทำข้อสอบวัดระดับจากง่ายไปยาก (48 ข้อ)',
      where: 'เมนู "🎯 คลังข้อสอบ 4 ระดับ"',
      action: 'ทำข้อสอบเรียงจาก ระดับ 1 (ง่าย) → ระดับ 2 (ปานกลาง) → ระดับ 3 (ยาก) → ระดับ 4 (A-Level) หลังส่งข้อสอบให้อ่านเฉลยละเอียดทุกข้อที่ตอบผิด (คะแนนส่วนนี้ถูกคิดเป็นประสิทธิภาพผลลัพธ์ E2)',
      btnLabel: '🎯 ไปทำข้อสอบ →',
      target: 'exams'
    },
    {
      num: 6,
      icon: '📈',
      color: '#059669',
      title: 'ขั้นที่ 6: เช็กพัฒนาการ ปิดจุดอ่อน & ถามพี่ติวเตอร์',
      where: 'เมนู "📈 พัฒนาการและสถิติ" และปุ่ม "🤖 ถามพี่ติวเตอร์ชีวะ"',
      action: 'ตรวจกราฟแนวโน้มคะแนน ดูหัวข้อที่ยังอ่อนที่สุดในหน้าแรกเพื่อกลับไปทบทวนซ้ำ และหากสงสัยเนื้อหาหรือเอนไซม์ตัวไหน คลิกปุ่มแชทบอทมุมขวาล่างถามพี่ติวเตอร์ได้ตลอดเวลา!',
      btnLabel: '📈 ดูพัฒนาการและ E1/E2 →',
      target: 'analytics'
    }
  ];

  const STUDENT_MD = `# 🧭 คู่มือวิธีเข้าใช้งานแดชบอร์ด BioDigest ม.ปลาย
**วิชาชีววิทยา มัธยมศึกษาตอนปลาย — เรื่อง ระบบย่อยอาหารของมนุษย์**
เว็บไซต์ใช้งานออนไลน์: https://krupatchree-del.github.io/biologyforkid/

---

## แผนผังลำดับการเรียนรู้ (6 ขั้นตอนสู่คะแนนเต็ม)
\`\`\`
[1. ตั้งชื่อนักเรียน & ปรับหน้าจอ]
              ↓
[2. ดูแผนการอ่านหนังสือ 7 วัน (คู่มือเตรียมสอบ)]
              ↓
[3. เรียนบทเรียน 6 บท + ดูจำลอง 3 มิติ 7 ด่าน]
              ↓
[4. ทำแบบฝึกหัด 5 รูปแบบ + ส่งใบงาน 4 ชุด (เก็บคะแนน E1)]
              ↓
[5. ทำข้อสอบ 4 ระดับ จากง่าย → A-Level (เก็บคะแนน E2)]
              ↓
[6. เช็กกราฟพัฒนาการ ปิดจุดอ่อน & ถามพี่ติวเตอร์ชีวะ]
\`\`\`

## รายละเอียดทีละขั้นตอน
${STEPS.map(s => `### ${s.title}\n- **ตำแหน่งเมนู:** ${s.where}\n- **สิ่งที่ต้องทำ:** ${s.action}\n`).join('\n')}

## เครื่องมือช่วยเรียนที่แถบด้านบนและมุมขวาล่าง
- **📱 QR Code:** สแกนเปิดเรียนบนมือถือ/แท็บเล็ต
- **☀️/🌙 โหมดกลางวัน–กลางคืน:** ถนอมสายตาตอนอ่านหนังสือกลางคืน
- **🎨 ตั้งค่า:** เปลี่ยนธีมสีได้ 5 สี และปรับขนาดตัวอักษรได้ 4 ระดับ (A- ถึง A++)
- **🔤 คำอ่านไทย:** เปิด/ปิดคำอ่านภาษาไทยในวงเล็บสำหรับศัพท์ชีววิทยาภาษาอังกฤษ
- **🤖 พี่ติวเตอร์ชีวะ (มุมขวาล่าง):** พิมพ์ถาม-ตอบเนื้อหา หรือพิมพ์ "ตั้งคำถามทายฉัน 1 ข้อ" ได้ตลอดเวลา
`;

  function buildFlowchartSvg() {
    return `
      <svg viewBox="0 0 880 370" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพลำดับขั้นตอนการใช้งานแดชบอร์ด BioDigest">
        <defs>
          <marker id="flowArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e" />
          </marker>
        </defs>

        <!-- Row 1 Connectors (1 -> 2 -> 3) -->
        <line x1="258" y1="88" x2="306" y2="88" stroke="#0f766e" stroke-width="3" marker-end="url(#flowArrow)" />
        <line x1="568" y1="88" x2="616" y2="88" stroke="#0f766e" stroke-width="3" marker-end="url(#flowArrow)" />
        <!-- Turn down from Step 3 to Step 4 -->
        <path d="M 745 156 L 745 204" fill="none" stroke="#0f766e" stroke-width="3" marker-end="url(#flowArrow)" />
        <!-- Row 2 Connectors (4 -> 5 -> 6 right to left!) -->
        <line x1="622" y1="278" x2="574" y2="278" stroke="#0f766e" stroke-width="3" marker-end="url(#flowArrow)" />
        <line x1="312" y1="278" x2="264" y2="278" stroke="#0f766e" stroke-width="3" marker-end="url(#flowArrow)" />

        <!-- Step 1 -->
        <g transform="translate(16, 20)">
          <rect width="240" height="136" rx="18" fill="#f0fdfa" stroke="#0f766e" stroke-width="2.5" />
          <rect x="14" y="14" width="66" height="24" rx="12" fill="#0f766e" />
          <text x="47" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">ขั้นที่ 1</text>
          <text x="214" y="32" text-anchor="end" font-size="22">👤</text>
          <text x="16" y="66" font-size="14.5" font-weight="700" fill="#0f172a">ตั้งชื่อนักเรียน &amp; ปรับจอ</text>
          <text x="16" y="88" font-size="12" fill="#475569">คลิกการ์ดมุมซ้ายล่างเพื่อใส่ชื่อ</text>
          <text x="16" y="106" font-size="12" fill="#475569">เลือกธีมสี / ขนาดตัวอักษร / คำอ่าน</text>
          <text x="16" y="124" font-size="11.5" font-weight="600" fill="#0f766e">→ พร้อมบันทึกคะแนนเข้า Sheet</text>
        </g>

        <!-- Step 2 -->
        <g transform="translate(314, 20)">
          <rect width="252" height="136" rx="18" fill="#f0f9ff" stroke="#0284c7" stroke-width="2.5" />
          <rect x="14" y="14" width="66" height="24" rx="12" fill="#0284c7" />
          <text x="47" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">ขั้นที่ 2</text>
          <text x="228" y="32" text-anchor="end" font-size="22">📘</text>
          <text x="16" y="66" font-size="14.5" font-weight="700" fill="#0f172a">เปิดแผนอ่านหนังสือ 7 วัน</text>
          <text x="16" y="88" font-size="12" fill="#475569">ดูตารางอ่านวันละ 25–35 นาที</text>
          <text x="16" y="106" font-size="12" fill="#475569">อ่าน 10 ประเด็นที่ออกสอบบ่อย</text>
          <text x="16" y="124" font-size="11.5" font-weight="600" fill="#0284c7">→ ติ๊กเช็กลิสต์เก็บความคืบหน้า</text>
        </g>

        <!-- Step 3 -->
        <g transform="translate(624, 20)">
          <rect width="240" height="136" rx="18" fill="#fff7ed" stroke="#ea580c" stroke-width="2.5" />
          <rect x="14" y="14" width="66" height="24" rx="12" fill="#ea580c" />
          <text x="47" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">ขั้นที่ 3</text>
          <text x="216" y="32" text-anchor="end" font-size="22">🎬</text>
          <text x="16" y="66" font-size="14.5" font-weight="700" fill="#0f172a">เรียน 6 บท + ดู 3D 7 ด่าน</text>
          <text x="16" y="88" font-size="12" fill="#475569">อ่านบทเรียน คลิกแผนภาพ 10 จุด</text>
          <text x="16" y="106" font-size="12" fill="#475569">ฟังเสียงบรรยาย + ดูอนุภาค 3 มิติ</text>
          <text x="16" y="124" font-size="11.5" font-weight="600" fill="#ea580c">→ กดเรียนจบบท (+35 XP)</text>
        </g>

        <!-- Step 4 (Bottom Right) -->
        <g transform="translate(624, 210)">
          <rect width="240" height="136" rx="18" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2.5" />
          <rect x="14" y="14" width="66" height="24" rx="12" fill="#7c3aed" />
          <text x="47" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">ขั้นที่ 4</text>
          <text x="216" y="32" text-anchor="end" font-size="22">🧩</text>
          <text x="16" y="66" font-size="14.5" font-weight="700" fill="#0f172a">ฝึก 5 รูปแบบ &amp; ใบงาน 4 ชุด</text>
          <text x="16" y="88" font-size="12" fill="#475569">แฟลชการ์ด จับคู่ โยงเส้น ชี้อวัยวะ</text>
          <text x="16" y="106" font-size="12" fill="#475569">ส่งใบงานออนไลน์ตรวจคะแนนทันที</text>
          <text x="16" y="124" font-size="11.5" font-weight="600" fill="#7c3aed">→ คิดเป็นคะแนนระหว่างเรียน E1</text>
        </g>

        <!-- Step 5 (Bottom Center) -->
        <g transform="translate(314, 210)">
          <rect width="252" height="136" rx="18" fill="#fdf2f8" stroke="#db2777" stroke-width="2.5" />
          <rect x="14" y="14" width="66" height="24" rx="12" fill="#db2777" />
          <text x="47" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">ขั้นที่ 5</text>
          <text x="228" y="32" text-anchor="end" font-size="22">🎯</text>
          <text x="16" y="66" font-size="14.5" font-weight="700" fill="#0f172a">ตะลุยข้อสอบ 4 ระดับ (48 ข้อ)</text>
          <text x="16" y="88" font-size="12" fill="#475569">เริ่มจากระดับ 1 (ง่าย) → 4 (A-Level)</text>
          <text x="16" y="106" font-size="12" fill="#475569">อ่านเฉลยละเอียดทุกข้อที่ผิด</text>
          <text x="16" y="124" font-size="11.5" font-weight="600" fill="#db2777">→ คิดเป็นคะแนนหลังเรียน E2</text>
        </g>

        <!-- Step 6 (Bottom Left) -->
        <g transform="translate(16, 210)">
          <rect width="240" height="136" rx="18" fill="#ecfdf5" stroke="#059669" stroke-width="2.5" />
          <rect x="14" y="14" width="66" height="24" rx="12" fill="#059669" />
          <text x="47" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">ขั้นที่ 6</text>
          <text x="216" y="32" text-anchor="end" font-size="22">🏆</text>
          <text x="16" y="66" font-size="14.5" font-weight="700" fill="#0f172a">เช็กพัฒนาการ &amp; ถามบอท</text>
          <text x="16" y="88" font-size="12" fill="#475569">ดูกราฟคะแนน ค่า E1/E2 และจุดอ่อน</text>
          <text x="16" y="106" font-size="12" fill="#475569">สงสัยจุดไหนถามพี่ติวเตอร์มุมขวาล่าง</text>
          <text x="16" y="124" font-size="11.5" font-weight="600" fill="#059669">→ พิชิตเกณฑ์ 80/80 พร้อมสอบ!</text>
        </g>
      </svg>
    `;
  }

  function renderInto(containerEl, onNavigate, onOpenProfile) {
    containerEl.innerHTML = `
      <!-- Action Bar -->
      <div class="card no-print" style="margin-bottom:20px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
        <div>
          <span class="badge badge-teal">🧭 Start Here • คู่มือเริ่มต้นใช้งานสำหรับนักเรียน</span>
          <h3 style="font-size:1.18rem; margin-top:5px;">เริ่มต้นอย่างไร? ดูแผนภาพลำดับขั้นตอน 1 → 6 หรือดาวน์โหลดเอกสารคู่มือได้เลย</h3>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm" id="howtoPrintBtn">🖨️ พิมพ์ / บันทึก PDF คู่มือ</button>
          <button class="btn btn-secondary btn-sm" id="howtoDownloadMdBtn">⬇️ ดาวน์โหลดเอกสาร (.md)</button>
        </div>
      </div>

      <!-- Visual Flowchart Diagram Card -->
      <div class="card" style="margin-bottom:20px;">
        <div class="card-header">
          <h3 class="card-title">🗺️ แผนภาพลำดับขั้นตอนการเรียนรู้ (6 ขั้นตอนเข้าใจง่าย)</h3>
          <span class="badge badge-orange">ทำตามลูกศร 1 → 2 → 3 → 4 → 5 → 6</span>
        </div>
        <div style="background:#fff; border-radius:16px; border:1px solid var(--border); padding:12px; overflow-x:auto;">
          ${buildFlowchartSvg()}
        </div>
      </div>

      <!-- Step-by-Step Interactive Document Guide -->
      <div class="card" style="margin-bottom:20px;">
        <div class="card-header">
          <h3 class="card-title">📄 เอกสารคู่มือการใช้งานทีละขั้นตอน (คลิกปุ่มเพื่อเริ่มแต่ละขั้นได้ทันที)</h3>
        </div>
        <div style="display:flex; flex-direction:column; gap:12px;">
          ${STEPS.map(s => `
            <div style="display:flex; gap:14px; align-items:flex-start; padding:16px; border-radius:14px; border:1.5px solid var(--border); background:var(--surface-alt); flex-wrap:wrap;">
              <div style="width:46px; height:46px; border-radius:14px; background:${s.color}; color:#fff; display:flex; align-items:center; justify-content:center; font-size:22px; flex-shrink:0;">
                ${s.icon}
              </div>
              <div style="flex:1; min-width:240px;">
                <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:4px;">
                  <strong style="font-size:1.02rem; color:var(--text);">${s.title}</strong>
                  <span class="badge badge-teal">${s.where}</span>
                </div>
                <p style="font-size:0.92rem; color:var(--text-muted); line-height:1.6;">${s.action}</p>
              </div>
              <button class="btn btn-outline btn-sm no-print" data-howtonav="${s.target}" style="align-self:center; flex-shrink:0;">
                ${s.btnLabel}
              </button>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Toolbar Quick Reference Document -->
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">🛠️ คู่มือปุ่มเครื่องมือช่วยเรียน (แถบด้านบนและมุมขวาล่าง)</h3>
        </div>
        <div class="grid-3">
          <div style="padding:12px 14px; border-radius:12px; background:var(--surface-alt); border:1px solid var(--border);">
            <strong>📱 ปุ่ม QR Code</strong>
            <p style="font-size:0.86rem; color:var(--text-muted); margin-top:4px;">ใช้กล้องมือถือหรือแท็บเล็ตสแกนเพื่อเปิดเรียนต่อได้ทุกที่ทุกเวลา</p>
          </div>
          <div style="padding:12px 14px; border-radius:12px; background:var(--surface-alt); border:1px solid var(--border);">
            <strong>☀️/🌙 โหมดกลางวัน–กลางคืน &amp; 🎨 ธีมสี</strong>
            <p style="font-size:0.86rem; color:var(--text-muted); margin-top:4px;">สลับโหมดมืดถนอมสายตา เปลี่ยนสีธีม 5 สี และปรับตัวอักษรใหญ่ขึ้นได้ (A- ถึง A++)</p>
          </div>
          <div style="padding:12px 14px; border-radius:12px; background:var(--surface-alt); border:1px solid var(--border);">
            <strong>🔤 คำอ่านไทย &amp; 🤖 พี่ติวเตอร์ชีวะ</strong>
            <p style="font-size:0.86rem; color:var(--text-muted); margin-top:4px;">เปิดคำอ่านไทยในวงเล็บสำหรับศัพท์อังกฤษ และคลิกแชทบอทมุมขวาล่างเพื่อถาม-ตอบได้ตลอด</p>
          </div>
        </div>
      </div>
    `;

    containerEl.querySelector('#howtoPrintBtn').onclick = () => window.print();
    containerEl.querySelector('#howtoDownloadMdBtn').onclick = () => {
      const blob = new Blob([STUDENT_MD], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'STUDENT_GUIDE_BioDigest.md';
      a.click();
      URL.revokeObjectURL(url);
    };

    containerEl.querySelectorAll('[data-howtonav]').forEach(btn => {
      btn.onclick = () => {
        const target = btn.dataset.howtonav;
        if (target === '__profile__') {
          if (onOpenProfile) onOpenProfile();
        } else if (onNavigate) {
          onNavigate(target);
        }
      };
    });

    if (window.BioPronunciation) {
      window.BioPronunciation.annotateDOM(containerEl);
    }
  }

  return { renderInto };
})();
