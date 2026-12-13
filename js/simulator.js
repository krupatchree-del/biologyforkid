/* =========================================================
   simulator.js — Interactive Animated Digestive Journey Simulator
   7 Detailed Stages (Mouth -> Anus) with Animated SVG Visuals,
   Live pH/Enzyme/Molecular HUD, Auto-Play & Thai Voice Narration
   ========================================================= */

window.BioSimulator = (function () {
  const STAGES = [
    {
      id: 'mouth',
      step: 1,
      title: '1. ช่องปากและต่อมน้ำลาย (Oral Cavity)',
      timeLabel: '0 – 30 วินาที',
      ph: 6.8,
      phText: 'pH 6.5 – 7.0 (เกือบเป็นกลาง)',
      enzymes: 'Salivary amylase (อะไมเลสในน้ำลาย)',
      carbState: 'แป้งสายยาว → มอลโทส + เดกซ์ทริน (เริ่มย่อย!)',
      protState: 'ยังไม่ถูกย่อยเชิงเคมี',
      fatState: 'ยังไม่ถูกย่อยเชิงเคมี',
      narration: 'ด่านที่ 1 ช่องปาก ฟันบดเคี้ยวอาหารเป็นการย่อยเชิงกล ลิ้นคลุกเคล้าอาหารกับน้ำลายจากต่อมน้ำลาย 3 คู่ เอนไซม์อะไมเลสในน้ำลายที่ค่าพีเอช 6.8 เริ่มย่อยแป้งให้กลายเป็นน้ำตาลมอลโทสและเดกซ์ทริน เกิดเป็นก้อนอาหารเรียกว่า โบลัส',
      details: 'ฟันบดเคี้ยวอาหารให้มีพื้นที่ผิวเพิ่มขึ้น (การย่อยเชิงกล) ต่อมน้ำลายข้างกกหู ใต้ขากรรไกรล่าง และใต้ลิ้นหลั่งน้ำลายที่มีเมือกและเอนไซม์ <strong>Salivary amylase</strong> เริ่มย่อยแป้งเป็นมอลโทส แล้วปั้นเป็นก้อน <strong>Bolus</strong>',
      renderSvg: () => `
        <svg viewBox="0 0 640 320" class="sim-svg">
          <defs>
            <linearGradient id="bgMouth" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#fff1f2"/><stop offset="100%" stop-color="#ffe4e6"/>
            </linearGradient>
          </defs>
          <rect width="640" height="320" rx="18" fill="url(#bgMouth)"/>
          <!-- Oral cavity outline -->
          <path d="M 60 80 Q 220 35 420 85 Q 520 115 560 220 L 560 320 L 420 320 Q 410 225 320 225 L 60 225 Z" fill="#fda4af" opacity="0.35" stroke="#e11d48" stroke-width="3"/>
          <!-- Upper Teeth (animated chewing) -->
          <g class="sim-chew-top">
            <rect x="110" y="74" width="28" height="34" rx="6" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>
            <rect x="142" y="72" width="28" height="36" rx="6" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>
            <rect x="174" y="72" width="28" height="36" rx="6" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>
            <rect x="206" y="74" width="28" height="34" rx="6" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>
          </g>
          <!-- Lower Teeth -->
          <g class="sim-chew-bot">
            <rect x="110" y="184" width="28" height="34" rx="6" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>
            <rect x="142" y="182" width="28" height="36" rx="6" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>
            <rect x="174" y="182" width="28" height="36" rx="6" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>
            <rect x="206" y="184" width="28" height="34" rx="6" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>
          </g>
          <!-- Salivary gland & droplets -->
          <ellipse cx="320" cy="64" rx="46" ry="22" fill="#38bdf8" opacity="0.25" stroke="#0284c7" stroke-width="2"/>
          <text x="320" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">ต่อมน้ำลาย</text>
          <circle cx="305" cy="98" r="6" fill="#0ea5e9" class="sim-drop1"/>
          <circle cx="325" cy="112" r="5" fill="#38bdf8" class="sim-drop2"/>
          <circle cx="340" cy="100" r="6" fill="#0284c7" class="sim-drop3"/>
          <!-- Starch chain breaking into maltose -->
          <g class="sim-bolus-move">
            <circle cx="155" cy="146" r="14" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
            <circle cx="182" cy="146" r="14" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
            <circle cx="215" cy="146" r="14" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
            <circle cx="242" cy="146" r="14" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
            <text x="198" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">แป้ง → มอลโทส</text>
          </g>
          <!-- Bolus label -->
          <g transform="translate(425, 165)">
            <circle cx="0" cy="0" r="24" fill="#f97316" opacity="0.88" class="sim-pulse"/>
            <text x="0" y="4" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">Bolus</text>
          </g>
          <text x="24" y="34" font-size="14" font-weight="700" fill="#be123c">🦷 การบดเคี้ยว + Salivary Amylase</text>
        </svg>
      `
    },
    {
      id: 'esophagus',
      step: 2,
      title: '2. คอหอยและหลอดอาหาร (Pharynx & Esophagus)',
      timeLabel: '5 – 10 วินาที',
      ph: 7.0,
      phText: 'pH ~7.0 (เป็นกลาง)',
      enzymes: 'ไม่มีการสร้างเอนไซม์ (Amylase จากปากยังทำงานต่อชั่วคราว)',
      carbState: 'ลำเลียงก้อนอาหาร (Bolus)',
      protState: 'ยังไม่ถูกย่อย',
      fatState: 'ยังไม่ถูกย่อย',
      narration: 'ด่านที่ 2 คอหอยและหลอดอาหาร ขณะกลืน ฝาปิดกล่องเสียงจะพับปิดหลอดลมเพื่อป้องกันการสำลัก จากนั้นกล้ามเนื้อเรียบของหลอดอาหารจะบีบตัวและคลายตัวเป็นคลื่นที่เรียกว่า เพอริสตัลซิส ดันก้อนอาหารผ่านหูรูดหลอดอาหารส่วนล่างลงสู่กระเพาะอาหาร',
      details: '<strong>ฝาปิดกล่องเสียง (Epiglottis)</strong> พับปิดหลอดลมป้องกันการสำลัก จากนั้นกล้ามเนื้อเรียบของหลอดอาหารบีบตัวเป็นคลื่น <strong>Peristalsis</strong> ลำเลียงอาหารผ่านหูรูดหลอดอาหารส่วนล่าง (LES) เข้าสู่กระเพาะอาหาร',
      renderSvg: () => `
        <svg viewBox="0 0 640 320" class="sim-svg">
          <rect width="640" height="320" rx="18" fill="#f0f9ff"/>
          <!-- Trachea (left branch, closed by epiglottis) -->
          <rect x="190" y="95" width="46" height="190" rx="14" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2.5"/>
          <text x="213" y="210" text-anchor="middle" font-size="12" font-weight="700" fill="#475569" transform="rotate(-90 213 210)">หลอดลม (ปิด)</text>
          <!-- Epiglottis flap -->
          <path d="M 188 92 Q 213 78 242 96" fill="none" stroke="#ef4444" stroke-width="8" stroke-linecap="round"/>
          <text x="115" y="88" font-size="12" font-weight="700" fill="#dc2626">ฝาปิดกล่องเสียง</text>
          <line x1="175" y1="86" x2="195" y2="90" stroke="#dc2626" stroke-width="2"/>

          <!-- Esophagus tube -->
          <path d="M 285 45 C 285 110, 295 140, 295 160 C 295 180, 285 210, 285 280 L 355 280 C 355 210, 345 180, 345 160 C 345 140, 355 110, 355 45 Z" fill="#fecdd3" stroke="#e11d48" stroke-width="3"/>
          <!-- Peristalsis arrows -->
          <text x="405" y="135" font-size="13" font-weight="700" fill="#0f766e">⬅ กล้ามเนื้อบีบตัว (Peristalsis)</text>
          <text x="405" y="160" font-size="12" fill="#475569">บีบเหนืออาหาร + คลายใต้อาหาร</text>
          <!-- Animated Bolus moving down -->
          <g class="sim-slide-down">
            <ellipse cx="320" cy="85" rx="22" ry="18" fill="#f97316" stroke="#c2410c" stroke-width="2.5"/>
            <text x="320" y="89" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">Bolus</text>
          </g>
          <!-- LES Sphincter -->
          <rect x="275" y="268" width="90" height="14" rx="7" fill="#be123c" opacity="0.8"/>
          <text x="405" y="280" font-size="12" font-weight="700" fill="#be123c">หูรูดหลอดอาหารส่วนล่าง (LES)</text>
          <text x="24" y="34" font-size="14" font-weight="700" fill="#0369a1">🌊 การกลืนและคลื่น Peristalsis</text>
        </svg>
      `
    },
    {
      id: 'stomach',
      step: 3,
      title: '3. กระเพาะอาหาร (Stomach)',
      timeLabel: '2 – 4 ชั่วโมง',
      ph: 2.0,
      phText: 'pH 1.5 – 2.5 (กรดสูงมาก!)',
      enzymes: 'Pepsin (จาก Pepsinogen + HCl)',
      carbState: 'Salivary amylase เสียสภาพ หยุดทำงาน',
      protState: 'โปรตีนสายยาว → พอลิเพปไทด์สายสั้น (เริ่มย่อย!)',
      fatState: 'ยังไม่ย่อยเป็นหลัก',
      narration: 'ด่านที่ 3 กระเพาะอาหาร เซลล์พาริเอทัลหลั่งกรดไฮโดรคลอริกทำให้ค่าพีเอชลดลงเหลือประมาณ 2 เพื่อฆ่าเชื้อโรคและกระตุ้นเปปซิโนเจนจากชีฟเซลล์ให้กลายเป็นเอนไซม์เปปซิน เริ่มย่อยโปรตีนให้เป็นพอลิเพปไทด์สายสั้น และคลุกเคล้าจนเป็นไคม์',
      details: '<strong>Parietal cells</strong> หลั่งกรด HCl (pH ~2) ฆ่าเชื้อโรคและกระตุ้น <strong>Pepsinogen</strong> (จาก Chief cells) → <strong>Pepsin</strong> ย่อยโปรตีนเป็นพอลิเพปไทด์สายสั้น โดยมีเมือกเคลือบผนังป้องกันการย่อยตัวเอง อาหารเหลวที่ได้เรียกว่า <strong>ไคม์ (Chyme)</strong>',
      renderSvg: () => `
        <svg viewBox="0 0 640 320" class="sim-svg">
          <rect width="640" height="320" rx="18" fill="#fff7ed"/>
          <!-- J-shaped Stomach -->
          <path d="M 245 35 L 245 85 C 160 85, 140 185, 200 245 C 255 298, 375 280, 420 220 C 445 188, 470 190, 510 195 L 510 155 C 455 150, 415 155, 385 185 C 350 220, 275 215, 285 135 L 285 35 Z" fill="#fdba74" opacity="0.45" stroke="#ea580c" stroke-width="4" class="sim-churn"/>
          <!-- Acid pool -->
          <path d="M 192 215 Q 290 200 390 218 C 355 270, 240 278, 192 215 Z" fill="#facc15" opacity="0.65"/>
          <text x="295" y="246" text-anchor="middle" font-size="13" font-weight="700" fill="#854d0e">HCl (pH 2.0) + Pepsin</text>
          <!-- Protein breaking -->
          <g class="sim-float">
            <rect x="218" y="148" width="38" height="20" rx="10" fill="#dc2626"/>
            <rect x="266" y="156" width="38" height="20" rx="10" fill="#ef4444"/>
            <rect x="315" y="146" width="38" height="20" rx="10" fill="#dc2626"/>
            <text x="285" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">โปรตีน → พอลิเพปไทด์สายสั้น</text>
          </g>
          <!-- Labels -->
          <text x="435" y="105" font-size="12" font-weight="700" fill="#c2410c">• Parietal cells → HCl</text>
          <text x="435" y="126" font-size="12" font-weight="700" fill="#c2410c">• Chief cells → Pepsinogen</text>
          <text x="435" y="147" font-size="12" font-weight="700" fill="#0f766e">• Mucous cells → เมือกป้องกัน</text>
          <text x="520" y="180" font-size="12" font-weight="700" fill="#ea580c">→ Chyme</text>
          <text x="24" y="34" font-size="14" font-weight="700" fill="#c2410c">🧪 กระเพาะอาหาร: ย่อยโปรตีนในสภาวะกรดสูง</text>
        </svg>
      `
    },
    {
      id: 'duodenum',
      step: 4,
      title: '4. ลำไส้เล็กส่วนต้น ตับ ถุงน้ำดี และตับอ่อน (Duodenum)',
      timeLabel: '1 – 2 ชั่วโมง',
      ph: 7.8,
      phText: 'pH 7.5 – 8.0 (เบสอ่อนจาก NaHCO₃)',
      enzymes: 'Amylase, Trypsin, Lipase, Enterokinase + น้ำดี',
      carbState: 'แป้ง/มอลโทส → กลูโคส, ฟรักโทส, กาแล็กโทส',
      protState: 'พอลิเพปไทด์ → กรดอะมิโนอิสระ',
      fatState: 'ไขมัน → (น้ำดีตีแตก) → กรดไขมัน + กลีเซอรอล',
      narration: 'ด่านที่ 4 ลำไส้เล็กส่วนต้น หรือ ดูโอดีนัม เป็นจุดย่อยอาหารที่สำคัญที่สุด ตับอ่อนหลั่งโซเดียมไบคาร์บอเนตมาสะเทินกรดให้เป็นเบสอ่อน ถุงน้ำดีปล่อยน้ำดีสีเขียวมาตีไขมันให้แตกเป็นหยดเล็กๆ และเอนไซม์จากตับอ่อนกับผนังลำไส้เล็กจะย่อยสารอาหารครบทุกหมู่จนสมบูรณ์',
      details: 'ฮอร์โมน <strong>Secretin</strong> สั่งตับอ่อนปล่อย NaHCO₃ ปรับ pH เป็น 7.8 และ <strong>CCK</strong> สั่งถุงน้ำดีปล่อยน้ำดีตีไขมัน (Emulsification) + ตับอ่อนปล่อยเอนไซม์ครบทุกหมู่ พร้อม <strong>Enterokinase</strong> จากผนังลำไส้กระตุ้น Trypsinogen → Trypsin',
      renderSvg: () => `
        <svg viewBox="0 0 640 320" class="sim-svg">
          <rect width="640" height="320" rx="18" fill="#f5f3ff"/>
          <!-- Liver & Gallbladder -->
          <path d="M 55 75 Q 140 40 225 75 Q 205 135 80 135 Z" fill="#9a3412" opacity="0.85"/>
          <text x="135" y="102" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">ตับ (สร้างน้ำดี)</text>
          <ellipse cx="185" cy="148" rx="28" ry="16" fill="#10b981" stroke="#047857" stroke-width="2.5"/>
          <text x="115" y="165" font-size="11.5" font-weight="700" fill="#047857">ถุงน้ำดี</text>
          <!-- Pancreas -->
          <path d="M 385 185 Q 485 145 585 175 Q 570 225 460 225 Q 395 220 385 185 Z" fill="#facc15" stroke="#ca8a04" stroke-width="2.5"/>
          <text x="488" y="198" text-anchor="middle" font-size="12.5" font-weight="700" fill="#713f12">ตับอ่อน (NaHCO₃ + เอนไซม์)</text>
          <!-- C-shaped Duodenum -->
          <path d="M 270 70 C 370 70, 375 265, 270 265" fill="none" stroke="#fb7185" stroke-width="58" stroke-linecap="round" opacity="0.35"/>
          <path d="M 270 70 C 370 70, 375 265, 270 265" fill="none" stroke="#e11d48" stroke-width="3" stroke-dasharray="6 4"/>
          <!-- Bile duct & Pancreatic duct -->
          <path d="M 213 150 L 312 165" stroke="#10b981" stroke-width="6" stroke-linecap="round"/>
          <path d="M 385 185 L 330 175" stroke="#eab308" stroke-width="6" stroke-linecap="round"/>
          <!-- Emulsified fat droplets -->
          <g class="sim-pulse">
            <circle cx="315" cy="145" r="10" fill="#10b981"/>
            <circle cx="332" cy="168" r="7" fill="#f59e0b"/>
            <circle cx="318" cy="186" r="7" fill="#f59e0b"/>
            <circle cx="336" cy="196" r="7" fill="#f59e0b"/>
            <circle cx="308" cy="212" r="7" fill="#6366f1"/>
          </g>
          <text x="415" y="102" font-size="12" font-weight="700" fill="#4f46e5">Duodenum (pH 7.8)</text>
          <text x="415" y="122" font-size="11.5" fill="#334155">ย่อยครบทุกหมู่จนเป็นโมเลกุลเดี่ยว!</text>
          <text x="24" y="34" font-size="14" font-weight="700" fill="#6d28d9">🔬 จุดย่อยหลัก: น้ำดีตีไขมัน + น้ำย่อยตับอ่อน</text>
        </svg>
      `
    },
    {
      id: 'villi',
      step: 5,
      title: '5. การดูดซึมที่วิลลัสในลำไส้เล็ก (Jejunum & Villus)',
      timeLabel: '2 – 4 ชั่วโมง',
      ph: 7.8,
      phText: 'pH 7.5 – 8.0',
      enzymes: 'Brush border enzymes (ย่อยขั้นสุดท้าย)',
      carbState: 'กลูโคส → เข้าหลอดเลือดฝอย → ตับ',
      protState: 'กรดอะมิโน → เข้าหลอดเลือดฝอย → ตับ',
      fatState: 'Chylomicron + วิตามิน A,D,E,K → เข้า Lacteal',
      narration: 'ด่านที่ 5 การดูดซึมที่วิลลัส ผนังลำไส้เล็กมีส่วนยื่นคล้ายนิ้วมือเรียกว่า วิลลัส ช่วยเพิ่มพื้นที่ผิว กลูโคส กรดอะมิโน และวิตามินบีซี จะถูกดูดซึมเข้าหลอดเลือดฝอยส่งตรงไปตับ ส่วนกรดไขมันในรูปไคโลไมครอนและวิตามินเอดีอีเคจะเข้าสู่ท่อน้ำเหลืองฝอยหรือแล็กเทียลตรงกลาง',
      details: 'สารอาหารแยกเป็น <strong>2 เส้นทาง</strong>: (1) น้ำตาลโมเลกุลเดี่ยว กรดอะมิโน วิตามิน B, C → <strong>หลอดเลือดฝอย</strong> → Hepatic portal vein → ตับ | (2) ไขมัน (<strong>Chylomicron</strong>) + วิตามิน A, D, E, K → <strong>ท่อน้ำเหลืองฝอย (Lacteal)</strong>',
      renderSvg: () => `
        <svg viewBox="0 0 640 320" class="sim-svg">
          <rect width="640" height="320" rx="18" fill="#ecfdf5"/>
          <!-- Villus Finger Shape -->
          <path d="M 220 295 L 220 120 C 220 45, 360 45, 360 120 L 360 295 Z" fill="#fef3c7" stroke="#d97706" stroke-width="5"/>
          <!-- Capillary loop (Red/Blue) -->
          <path d="M 255 295 L 255 125 C 255 82, 325 82, 325 125 L 325 295" fill="none" stroke="#ef4444" stroke-width="9" opacity="0.85"/>
          <path d="M 255 200 L 325 180 M 255 150 L 325 140" stroke="#3b82f6" stroke-width="5" opacity="0.8"/>
          <!-- Central Lacteal (Green) -->
          <path d="M 290 295 L 290 112" stroke="#10b981" stroke-width="14" stroke-linecap="round"/>
          <!-- Animated Nutrient Particles moving IN -->
          <g class="sim-pulse">
            <circle cx="170" cy="120" r="9" fill="#ef4444"/>
            <text x="115" y="124" font-size="11.5" font-weight="700" fill="#b91c1c">กลูโคส / กรดอะมิโน →</text>
            <circle cx="410" cy="145" r="9" fill="#10b981"/>
            <text x="428" y="149" font-size="11.5" font-weight="700" fill="#047857">← Chylomicron + A,D,E,K</text>
          </g>
          <!-- Labels -->
          <text x="415" y="220" font-size="12" font-weight="700" fill="#047857">🟢 ท่อน้ำเหลืองฝอย (Lacteal)</text>
          <text x="415" y="244" font-size="12" font-weight="700" fill="#dc2626">🔴 หลอดเลือดฝอย → ตับ</text>
          <text x="24" y="34" font-size="14" font-weight="700" fill="#065f46">🩸 ซูมระดับจุลภาค: การดูดซึมที่วิลลัส (Villus)</text>
        </svg>
      `
    },
    {
      id: 'large_intestine',
      step: 6,
      title: '6. ลำไส้ใหญ่ (Large Intestine / Colon)',
      timeLabel: '12 – 24 ชั่วโมง',
      ph: 7.2,
      phText: 'pH 7.0 – 7.5',
      enzymes: 'ไม่มีการย่อยอาหาร',
      carbState: 'กากใยเซลลูโลส (ไม่ถูกย่อย)',
      protState: 'เหลือเพียงกากอาหาร',
      fatState: 'ดูดซึมน้ำ แร่ธาตุ และวิตามิน K, B12',
      narration: 'ด่านที่ 6 ลำไส้ใหญ่ ที่นี่ไม่มีการย่อยอาหารแล้ว แต่จะทำหน้าที่สำคัญในการดูดซึมน้ำและแร่ธาตุกลับเข้าสู่ร่างกาย ทำให้กากอาหารเริ่มแข็งตัว โดยมีแบคทีเรียอีโคไลช่วยสังเคราะห์วิตามินเคและบีสิบสองให้ร่างกายด้วย',
      details: 'ลำไส้ใหญ่ทำหน้าที่ <strong>ดูดซึมน้ำและแร่ธาตุกลับสู่ร่างกาย</strong> เพื่อป้องกันภาวะขาดน้ำ แบคทีเรีย <em>E. coli</em> อาศัยแบบพึ่งพาอาศัยกันช่วยสร้าง <strong>วิตามิน K</strong> (ช่วยแข็งตัวของเลือด) และ <strong>วิตามิน B12</strong>',
      renderSvg: () => `
        <svg viewBox="0 0 640 320" class="sim-svg">
          <rect width="640" height="320" rx="18" fill="#f0fdfa"/>
          <!-- Colon arch -->
          <path d="M 130 270 L 130 110 Q 130 75 170 75 L 470 75 Q 510 75 510 110 L 510 270" fill="none" stroke="#14b8a6" stroke-width="54" stroke-linecap="round" opacity="0.35"/>
          <path d="M 130 270 L 130 110 Q 130 75 170 75 L 470 75 Q 510 75 510 110 L 510 270" fill="none" stroke="#0f766e" stroke-width="3" stroke-dasharray="10 8"/>
          <!-- Water reabsorption droplets going outward -->
          <g class="sim-pulse">
            <text x="235" y="135" font-size="12.5" font-weight="700" fill="#0284c7">💧 ดูดซึมน้ำ (H₂O) กลับสู่ร่างกาย</text>
            <circle cx="260" cy="45" r="7" fill="#38bdf8"/>
            <circle cx="320" cy="40" r="7" fill="#0ea5e9"/>
            <circle cx="380" cy="45" r="7" fill="#38bdf8"/>
          </g>
          <!-- E. coli bacteria -->
          <g transform="translate(220, 195)">
            <rect x="0" y="0" width="200" height="58" rx="14" fill="#fff" stroke="#10b981" stroke-width="2"/>
            <text x="100" y="24" text-anchor="middle" font-size="12.5" font-weight="700" fill="#047857">🦠 แบคทีเรีย E. coli</text>
            <text x="100" y="44" text-anchor="middle" font-size="11.5" fill="#334155">สร้างวิตามิน K และ B12</text>
          </g>
          <text x="24" y="34" font-size="14" font-weight="700" fill="#0f766e">💧 ลำไส้ใหญ่: ดูดซึมน้ำ + แบคทีเรียสร้างวิตามิน</text>
        </svg>
      `
    },
    {
      id: 'rectum',
      step: 7,
      title: '7. ไส้ตรงและทวารหนัก (Rectum & Anus)',
      timeLabel: 'สิ้นสุดเส้นทาง (24 – 36 ชม.)',
      ph: 7.0,
      phText: 'pH ~7.0',
      enzymes: 'ไม่มี',
      carbState: 'กากใยขับถ่ายเป็นอุจจาระ',
      protState: 'ขับถ่ายกากอาหาร',
      fatState: 'เสร็จสิ้นกระบวนการย่อยอาหาร 100%',
      narration: 'ด่านสุดท้าย ด่านที่ 7 ไส้ตรงและทวารหนัก กากอาหารที่ถูกดูดซึมน้ำออกไปแล้วจะมารอพักอยู่ที่ไส้ตรง เมื่อมีปริมาณมากพอจะกระตุ้นให้กล้ามเนื้อหูรูดทวารหนักคลายตัวและขับถ่ายออกจากร่างกาย เป็นอันสิ้นสุดการเดินทางของอาหารครับ',
      details: 'กากอาหาร (Feces) เคลื่อนมาสะสมที่ <strong>ไส้ตรง (Rectum)</strong> เมื่อผนังไส้ตรงยืดขยายจะส่งสัญญาณประสาทให้กล้ามเนื้อหูรูด <strong>ทวารหนัก (Anus)</strong> คลายตัวเพื่อขับถ่ายออกจากร่างกายอย่างสมบูรณ์',
      renderSvg: () => `
        <svg viewBox="0 0 640 320" class="sim-svg">
          <rect width="640" height="320" rx="18" fill="#f8fafc"/>
          <!-- Rectum & Anal canal -->
          <path d="M 270 50 C 260 130, 250 180, 285 230 L 285 285 L 355 285 L 355 230 C 390 180, 380 130, 370 50 Z" fill="#cbd5e1" opacity="0.55" stroke="#475569" stroke-width="3"/>
          <!-- Waste bolus -->
          <ellipse cx="320" cy="155" rx="34" ry="44" fill="#92400e" opacity="0.85" class="sim-pulse"/>
          <text x="320" y="159" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">กากอาหาร</text>
          <!-- Anal sphincter -->
          <rect x="275" y="255" width="90" height="16" rx="8" fill="#0f766e"/>
          <text x="395" y="160" font-size="13" font-weight="700" fill="#334155">ไส้ตรง (Rectum)</text>
          <text x="395" y="268" font-size="13" font-weight="700" fill="#0f766e">หูรูดทวารหนัก (Anus)</text>
          <text x="24" y="34" font-size="14" font-weight="700" fill="#0f172a">🏁 สิ้นสุดเส้นทาง: ไส้ตรงและทวารหนัก</text>
        </svg>
      `
    }
  ];

  let idx = 0;
  let playing = false;
  let voiceOn = true;
  let musicOn = true;
  let musicVol = 0.34;
  let timer = null;
  let currentAudio = null;

  // Upbeat, Bright Science-Adventure Background Music (118 BPM Web Audio Groove)
  let bgCtx = null;
  let bgMaster = null;
  let bgInterval = null;
  let bgBeat = 0;
  let animFrameId = null;

  function stopParticles() {
    if (animFrameId) {
      cancelAnimationFrame(animFrameId);
      animFrameId = null;
    }
  }

  function startStageParticles(canvas, stepNum) {
    stopParticles();
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 640;
    const H = 360;
    canvas.width = W;
    canvas.height = H;

    const particles = [];
    const count = stepNum === 5 || stepNum === 6 ? 48 : 36;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 2.5 + Math.random() * 4.5,
        speed: 0.6 + Math.random() * 1.6,
        angle: Math.random() * Math.PI * 2,
        orbitR: 25 + Math.random() * 90,
        phase: Math.random() * Math.PI * 2,
        kind: i % 3
      });
    }

    let t = 0;
    function drawGlowDot(x, y, r, color, alpha) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.shadowBlur = r * 3.2;
      ctx.shadowColor = color;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function loop() {
      t += 0.025;
      ctx.clearRect(0, 0, W, H);

      if (stepNum === 1) {
        // Stage 1: Saliva droplets falling + golden starch sparkles
        particles.forEach(p => {
          if (p.kind !== 0) {
            p.y += p.speed * 1.5;
            p.x += Math.sin(t + p.phase) * 0.6;
            if (p.y > H) { p.y = -10; p.x = 120 + Math.random() * 400; }
            drawGlowDot(p.x, p.y, p.r, '#38bdf8', 0.85);
          } else {
            const x = 320 + Math.cos(t * 1.4 + p.phase) * 95;
            const y = 210 + Math.sin(t * 2 + p.phase) * 35;
            drawGlowDot(x, y, p.r * 0.9, '#fbbf24', 0.75);
          }
        });
      } else if (stepNum === 2) {
        // Stage 2: Downward Peristalsis wave rings + bolus flow
        for (let k = 0; k < 3; k++) {
          const wy = ((t * 55 + k * 120) % (H + 60)) - 30;
          ctx.save();
          ctx.strokeStyle = 'rgba(251, 146, 60, 0.55)';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.ellipse(W * 0.5, wy, 56 + Math.sin(t * 3 + k) * 8, 14, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
        particles.forEach(p => {
          p.y += p.speed * 1.8;
          if (p.y > H) { p.y = -10; p.x = W * 0.5 + (Math.random() - 0.5) * 90; }
          drawGlowDot(p.x, p.y, p.r * 0.95, p.kind === 0 ? '#fb923c' : '#fde047', 0.82);
        });
      } else if (stepNum === 3) {
        // Stage 3: Churning gastric acid HCl (amber) + Pepsin (violet) vortex
        particles.forEach(p => {
          p.angle += 0.018 * p.speed;
          const x = W * 0.5 + Math.cos(p.angle) * (p.orbitR * 1.25);
          const y = H * 0.54 + Math.sin(p.angle) * (p.orbitR * 0.78);
          const col = p.kind === 0 ? '#c084fc' : '#facc15';
          drawGlowDot(x, y, p.r, col, 0.82);
        });
      } else if (stepNum === 4) {
        // Stage 4: Green bile stream from left + yellow pancreatic enzymes from right meeting in duodenum
        particles.forEach(p => {
          if (p.kind === 0) {
            p.x += p.speed * 1.6;
            p.y += Math.sin(t + p.phase) * 0.7 + 0.35;
            if (p.x > W * 0.65 || p.y > H) { p.x = 120 + Math.random() * 80; p.y = 90 + Math.random() * 120; }
            drawGlowDot(p.x, p.y, p.r, '#10b981', 0.88);
          } else if (p.kind === 1) {
            p.x -= p.speed * 1.4;
            p.y += Math.cos(t + p.phase) * 0.6;
            if (p.x < W * 0.35) { p.x = W - 90; p.y = 140 + Math.random() * 130; }
            drawGlowDot(p.x, p.y, p.r * 0.9, '#fde047', 0.85);
          } else {
            const x = W * 0.52 + Math.cos(t * 2 + p.phase) * 55;
            const y = H * 0.55 + Math.sin(t * 2.2 + p.phase) * 55;
            drawGlowDot(x, y, p.r * 0.85, '#f97316', 0.82);
          }
        });
      } else if (stepNum === 5) {
        // Stage 5: Villi absorption — blue glucose inward + golden lipid up the central green lacteal
        particles.forEach(p => {
          if (p.kind === 0) {
            // Golden lipid rising inside central lacteal
            p.y -= p.speed * 1.4;
            if (p.y < 60) { p.y = H - 10; p.x = W * 0.5 + (Math.random() - 0.5) * 34; }
            drawGlowDot(p.x, p.y, p.r * 1.05, '#fbbf24', 0.9);
          } else {
            // Sparkling blue glucose & purple amino acids streaming into villus walls
            const targetX = W * 0.5;
            p.x += (targetX - p.x) * 0.015 * p.speed;
            p.y += Math.sin(t * 2 + p.phase) * 0.6;
            if (Math.abs(targetX - p.x) < 18) {
              p.x = Math.random() < 0.5 ? 20 + Math.random() * 140 : W - 20 - Math.random() * 140;
              p.y = 50 + Math.random() * 250;
            }
            drawGlowDot(p.x, p.y, p.r * 0.9, p.kind === 1 ? '#38bdf8' : '#c084fc', 0.86);
          }
        });
      } else if (stepNum === 6) {
        // Stage 6: Crystal-blue water droplets absorbing outward + glowing green E. coli shimmer
        particles.forEach(p => {
          if (p.kind !== 0) {
            const dx = p.x - W * 0.5;
            const dy = p.y - H * 0.5;
            const dist = Math.hypot(dx, dy) || 1;
            p.x += (dx / dist) * p.speed * 1.1;
            p.y += (dy / dist) * p.speed * 1.1;
            if (p.x < 0 || p.x > W || p.y < 0 || p.y > H) {
              p.x = W * 0.5 + (Math.random() - 0.5) * 220;
              p.y = H * 0.5 + (Math.random() - 0.5) * 140;
            }
            drawGlowDot(p.x, p.y, p.r * 0.95, '#38bdf8', 0.85);
          } else {
            const alpha = 0.4 + 0.5 * Math.abs(Math.sin(t * 2 + p.phase));
            drawGlowDot(p.x, p.y, p.r * 0.85, '#34d399', alpha);
          }
        });
      } else {
        // Stage 7: Smooth downward rhythmic completion wave
        particles.forEach(p => {
          p.y += p.speed * 1.3;
          if (p.y > H) { p.y = 20; p.x = W * 0.5 + (Math.random() - 0.5) * 120; }
          drawGlowDot(p.x, p.y, p.r * 0.9, p.kind === 0 ? '#2dd4bf' : '#fde047', 0.78);
        });
      }

      animFrameId = requestAnimationFrame(loop);
    }

    loop();
  }

  const PROG = [
    { bass: 130.81, arp: [523.25, 659.25, 783.99, 987.77, 783.99, 659.25, 1046.50, 783.99] }, // Cmaj7
    { bass: 110.00, arp: [440.00, 523.25, 659.25, 783.99, 659.25, 523.25, 880.00, 659.25] },  // Am7
    { bass: 87.31,  arp: [349.23, 440.00, 523.25, 659.25, 523.25, 440.00, 698.46, 523.25] },  // Fmaj7
    { bass: 98.00,  arp: [392.00, 493.88, 587.33, 783.99, 587.33, 493.88, 783.99, 987.77] }   // G6
  ];

  function playSynthPluck(freq, startTime, duration, vol, type = 'triangle') {
    if (!bgCtx || !bgMaster) return;
    const osc = bgCtx.createOscillator();
    const gain = bgCtx.createGain();
    const filter = bgCtx.createBiquadFilter();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2800, startTime);
    filter.frequency.exponentialRampToValueAtTime(900, startTime + duration);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(vol, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(bgMaster);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.04);
  }

  function playSoftKick(startTime) {
    if (!bgCtx || !bgMaster) return;
    const osc = bgCtx.createOscillator();
    const gain = bgCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, startTime);
    osc.frequency.exponentialRampToValueAtTime(48, startTime + 0.12);
    gain.gain.setValueAtTime(0.45, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.14);
    osc.connect(gain);
    gain.connect(bgMaster);
    osc.start(startTime);
    osc.stop(startTime + 0.16);
  }

  function playStageChime() {
    if (!musicOn) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!bgCtx) {
      bgCtx = new AudioCtx();
      bgMaster = bgCtx.createGain();
      bgMaster.gain.value = musicVol;
      bgMaster.connect(bgCtx.destination);
    }
    if (bgCtx.state === 'suspended') bgCtx.resume().catch(() => {});
    const t = bgCtx.currentTime;
    [523.25, 659.25, 783.99, 1046.50].forEach((f, i) => {
      playSynthPluck(f, t + i * 0.06, 0.35, 0.32, 'sine');
    });
  }

  function startBgMusic() {
    if (!musicOn) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!bgCtx) {
      bgCtx = new AudioCtx();
      bgMaster = bgCtx.createGain();
      bgMaster.gain.value = 0.0001;
      bgMaster.connect(bgCtx.destination);
    }
    if (bgCtx.state === 'suspended') {
      bgCtx.resume().catch(() => {});
    }
    const now = bgCtx.currentTime;
    bgMaster.gain.cancelScheduledValues(now);
    bgMaster.gain.setTargetAtTime(musicVol, now, 0.2);

    if (bgInterval) return;
    // 118 BPM eighth-note step (~254ms)
    const stepMs = 254;
    const tick = () => {
      if (!bgCtx || !musicOn) return;
      const t = bgCtx.currentTime;
      const barIdx = Math.floor(bgBeat / 8) % PROG.length;
      const stepInBar = bgBeat % 8;
      const cur = PROG[barIdx];

      // Upbeat kick on beats 1 and 3 (steps 0 and 4)
      if (stepInBar === 0 || stepInBar === 4) {
        playSoftKick(t);
      }
      // Bouncy bassline on steps 0, 3, 4, 6
      if (stepInBar === 0 || stepInBar === 3 || stepInBar === 4 || stepInBar === 6) {
        playSynthPluck(cur.bass, t, 0.24, 0.36, 'triangle');
      }
      // Bright sparkling melody arpeggio every eighth note
      const noteFreq = cur.arp[stepInBar];
      playSynthPluck(noteFreq, t, 0.22, 0.24, 'triangle');
      // Soft chord shimmer on beat 1
      if (stepInBar === 0) {
        playSynthPluck(cur.arp[0] / 2, t, 1.4, 0.18, 'sine');
        playSynthPluck(cur.arp[1] / 2, t, 1.4, 0.16, 'sine');
      }
      bgBeat++;
    };
    tick();
    bgInterval = setInterval(tick, stepMs);
  }

  function stopBgMusic() {
    if (bgInterval) {
      clearInterval(bgInterval);
      bgInterval = null;
    }
    if (bgCtx && bgMaster) {
      const now = bgCtx.currentTime;
      bgMaster.gain.cancelScheduledValues(now);
      bgMaster.gain.setTargetAtTime(0.0001, now, 0.2);
    }
  }

  function stopVoice() {
    if (currentAudio) {
      try {
        currentAudio.pause();
        currentAudio.currentTime = 0;
        currentAudio.onended = null;
        currentAudio.onerror = null;
      } catch (e) {}
      currentAudio = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (!playing) {
      stopBgMusic();
    }
  }

  function pickBestThaiVoice() {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    const thaiVoices = voices.filter(v => (v.lang || '').toLowerCase().startsWith('th'));
    if (!thaiVoices.length) return null;
    return (
      thaiVoices.find(v => /premwadee|google|natural|neural/i.test(v.name)) ||
      thaiVoices[0]
    );
  }

  function speakThaiFallback(text, onEnd) {
    if (!('speechSynthesis' in window)) {
      if (onEnd) onEnd();
      return;
    }
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'th-TH';
    const bestVoice = pickBestThaiVoice();
    if (bestVoice) u.voice = bestVoice;
    u.rate = 1.1;
    u.pitch = 1.08;
    u.onend = () => { if (onEnd) onEnd(); };
    u.onerror = () => { if (onEnd) onEnd(); };
    window.speechSynthesis.speak(u);
  }

  function speakThai(stageObj, onEnd) {
    if (!voiceOn) {
      if (onEnd) onEnd();
      return;
    }
    stopVoice();
    if (musicOn) {
      playStageChime();
      startBgMusic();
    }
    const audioPath = `assets/audio/stage${stageObj.step}.mp3?v=3`;
    const audio = new Audio(audioPath);
    audio.playbackRate = 1.22;
    audio.preservesPitch = true;
    audio.volume = 1.0;
    currentAudio = audio;
    audio.onended = () => {
      if (currentAudio === audio) currentAudio = null;
      if (!playing) stopBgMusic();
      if (onEnd) onEnd();
    };
    audio.onerror = () => {
      if (currentAudio === audio) currentAudio = null;
      speakThaiFallback(stageObj.narration, () => {
        if (!playing) stopBgMusic();
        if (onEnd) onEnd();
      });
    };
    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        if (currentAudio === audio) currentAudio = null;
        speakThaiFallback(stageObj.narration, () => {
          if (!playing) stopBgMusic();
          if (onEnd) onEnd();
        });
      });
    }
  }

  function stopAutoPlay() {
    playing = false;
    if (timer) { clearTimeout(timer); timer = null; }
    stopVoice();
    stopBgMusic();
    stopParticles();
  }

  function renderInto(containerEl) {
    const st = STAGES[idx];
    const phPosPct = Math.min(96, Math.max(4, ((st.ph - 1) / 8) * 100));

    containerEl.innerHTML = `
      <div class="card" style="margin-bottom:18px;">
        <div class="card-header">
          <div>
            <span class="badge badge-teal">Interactive 3D-Style Simulator • ครบ 7 ด่านตั้งแต่ปากจนถึงทวารหนัก</span>
            <h3 style="font-size:1.25rem; margin-top:6px;">🎬 จำลองการเดินทางของอาหารแบบโต้ตอบพร้อมเสียงบรรยายไทย</h3>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn btn-sm btn-outline" id="simReplayVoiceBtn" title="ฟังเสียงบรรยายด่านนี้อีกครั้ง">
              🎧 ฟังเสียงด่านนี้
            </button>
            <button class="btn btn-sm ${voiceOn ? 'btn-primary' : 'btn-secondary'}" id="simVoiceBtn">
              ${voiceOn ? '🔊 เสียงบรรยายไทย: เปิด' : '🔇 เสียงบรรยายไทย: ปิด'}
            </button>
            <button class="btn btn-sm ${musicOn ? 'btn-primary' : 'btn-secondary'}" id="simMusicBtn">
              ${musicOn ? '🎵 ดนตรีคลอ: เปิด' : '🎵 ดนตรีคลอ: ปิด'}
            </button>
            <label style="display:inline-flex; align-items:center; gap:5px; font-size:0.8rem; color:var(--text-muted); background:var(--surface-alt); padding:4px 10px; border-radius:9px; border:1px solid var(--border);">
              <span>🔊</span>
              <input type="range" id="simMusicVol" min="0.1" max="0.7" step="0.05" value="${musicVol}" style="width:68px; accent-color:var(--primary); cursor:pointer;" title="ปรับความดังเสียงดนตรีคลอ" />
            </label>
            <button class="btn btn-sm ${playing ? 'btn-accent' : 'btn-indigo'}" id="simPlayBtn">
              ${playing ? '⏸ หยุดชั่วคราว' : '▶ เล่นอัตโนมัติตั้งแต่ด่านนี้'}
            </button>
          </div>
        </div>

        <!-- 7-Stage Stepper -->
        <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:16px;">
          ${STAGES.map((s, i) => `
            <button class="btn btn-sm ${i === idx ? 'btn-primary' : 'btn-secondary'}" data-simstep="${i}">
              ${s.step}. ${s.title.split(' (')[0].replace(/^\d+\.\s*/, '')}
            </button>
          `).join('')}
        </div>

        <div class="grid-2" style="align-items:start;">
          <div>
            <div class="sim-visual-frame">
              <img src="assets/images/sim-stage${st.step}.jpg" alt="${st.title}" class="sim-visual-img" />
              <canvas id="simParticleCanvas" class="sim-canvas-overlay"></canvas>
              <div class="sim-visual-overlay"></div>
              <div class="sim-visual-top-badge">🎬 3D Live Motion • ด่านที่ ${st.step} / ${STAGES.length}</div>
              <div class="sim-visual-bottom-caption">
                <span>${st.title}</span>
                <span style="background:rgba(20,184,166,0.9); padding:2px 10px; border-radius:999px; font-size:0.78rem;">${st.phText}</span>
              </div>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:12px;">
              <button class="btn btn-secondary btn-sm" id="simPrevBtn" ${idx === 0 ? 'disabled' : ''}>← ด่านก่อนหน้า</button>
              <span style="font-size:0.88rem; color:var(--text-light); font-weight:600;">ด่าน ${st.step} / ${STAGES.length} • ⏱ ${st.timeLabel}</span>
              <button class="btn btn-primary btn-sm" id="simNextBtn" ${idx === STAGES.length - 1 ? 'disabled' : ''}>ด่านถัดไป →</button>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:12px;">
            <div class="card" style="background:var(--primary-bg); border-color:var(--primary-soft); padding:16px;">
              <h4 style="color:var(--primary); font-size:1.08rem; margin-bottom:6px;">${st.title}</h4>
              <p style="font-size:0.94rem;">${st.details}</p>
            </div>

            <!-- Live pH Meter -->
            <div style="padding:14px 16px; border:1px solid var(--border); border-radius:14px; background:#fff;">
              <div style="display:flex; justify-content:space-between; font-size:0.88rem; margin-bottom:6px;">
                <strong>🌡️ มาตรวัดความเป็นกรด-เบส (pH)</strong>
                <span class="badge badge-indigo">${st.phText}</span>
              </div>
              <div style="position:relative; height:14px; border-radius:999px; background:linear-gradient(90deg, #ef4444 0%, #f59e0b 30%, #10b981 65%, #3b82f6 100%);">
                <div style="position:absolute; top:-4px; left:${phPosPct}%; transform:translateX(-50%); width:22px; height:22px; border-radius:50%; background:#0f172a; border:3px solid #fff; box-shadow:0 2px 6px rgba(0,0,0,0.3); transition:left 0.4s ease;"></div>
              </div>
              <div style="display:flex; justify-content:space-between; font-size:0.74rem; color:var(--text-light); margin-top:4px;">
                <span>pH 1 (กรดจัด)</span><span>pH 7 (กลาง)</span><span>pH 9 (เบส)</span>
              </div>
            </div>

            <!-- Live Nutrient & Enzyme HUD -->
            <div style="padding:14px 16px; border:1px solid var(--border); border-radius:14px; background:#fff; display:flex; flex-direction:column; gap:8px; font-size:0.9rem;">
              <div><strong>🧪 เอนไซม์/สารสำคัญ:</strong> ${st.enzymes}</div>
              <div><strong>🍞 คาร์โบไฮเดรต:</strong> ${st.carbState}</div>
              <div><strong>🥩 โปรตีน:</strong> ${st.protState}</div>
              <div><strong>🧈 ไขมัน:</strong> ${st.fatState}</div>
            </div>
          </div>
        </div>
      </div>
    `;

    // Bind events
    containerEl.querySelectorAll('[data-simstep]').forEach(btn => {
      btn.onclick = () => {
        stopAutoPlay();
        idx = Number(btn.dataset.simstep);
        renderInto(containerEl);
        if (voiceOn) speakThai(STAGES[idx]);
      };
    });

    containerEl.querySelector('#simPrevBtn').onclick = () => {
      if (idx > 0) {
        stopAutoPlay();
        idx--;
        renderInto(containerEl);
        if (voiceOn) speakThai(STAGES[idx]);
      }
    };

    containerEl.querySelector('#simNextBtn').onclick = () => {
      if (idx < STAGES.length - 1) {
        stopAutoPlay();
        idx++;
        renderInto(containerEl);
        if (voiceOn) speakThai(STAGES[idx]);
      }
    };

    containerEl.querySelector('#simReplayVoiceBtn').onclick = () => {
      voiceOn = true;
      speakThai(STAGES[idx]);
    };

    containerEl.querySelector('#simVoiceBtn').onclick = () => {
      voiceOn = !voiceOn;
      if (!voiceOn) stopVoice();
      renderInto(containerEl);
    };

    containerEl.querySelector('#simMusicBtn').onclick = () => {
      musicOn = !musicOn;
      if (!musicOn) stopBgMusic();
      else if (playing || currentAudio) startBgMusic();
      renderInto(containerEl);
    };

    const volSlider = containerEl.querySelector('#simMusicVol');
    if (volSlider) {
      volSlider.oninput = () => {
        musicVol = Number(volSlider.value);
        if (bgCtx && bgMaster && musicOn && (playing || currentAudio)) {
          bgMaster.gain.setTargetAtTime(musicVol, bgCtx.currentTime, 0.1);
        }
      };
    }

    containerEl.querySelector('#simPlayBtn').onclick = () => {
      if (playing) {
        stopAutoPlay();
        renderInto(containerEl);
        return;
      }
      playing = true;
      if (idx === STAGES.length - 1) idx = 0;

      const advance = () => {
        if (!playing) return;
        renderInto(containerEl);
        const onStepDone = () => {
          if (!playing) return;
          if (idx < STAGES.length - 1) {
            timer = setTimeout(() => {
              idx++;
              advance();
            }, voiceOn ? 900 : 4500);
          } else {
            playing = false;
            renderInto(containerEl);
          }
        };
        if (voiceOn) {
          speakThai(STAGES[idx], onStepDone);
        } else {
          onStepDone();
        }
      };
      advance();
    };

    if (window.BioPronunciation) {
      window.BioPronunciation.annotateDOM(containerEl);
    }

    // Start 60fps stage-specific biological particle animation overlay
    const pCanvas = containerEl.querySelector('#simParticleCanvas');
    startStageParticles(pCanvas, st.step);
  }

  return { renderInto, stopAutoPlay };
})();
