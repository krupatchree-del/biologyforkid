/* =========================================================
   data-exercises.js — 5 Interactive Exercise Modes Data
   1) 24 Flashcards
   2) 18 Quick MCQ Practice Questions
   3) 3 Visual Card-Matching Sets (Organs, Enzymes, Hormones/Absorption)
   4) 4 Line-Connecting (โยงเส้น) Stages
   5) Interactive Anatomy Pin Labeling Challenges
   ========================================================= */

window.BioExercisesData = {
  // 1. Flashcards (24 cards across 4 categories)
  flashcards: [
    { id: 'fc1', cat: 'อวัยวะ', front: 'Peristalsis', back: 'การบีบตัวและคลายตัวสลับกันเป็นคลื่นของกล้ามเนื้อเรียบในทางเดินอาหาร (เช่น หลอดอาหาร ลำไส้) เพื่อดันอาหารไปข้างหน้า' },
    { id: 'fc2', cat: 'อวัยวะ', front: 'Epiglottis (ฝาปิดกล่องเสียง)', back: 'กระดูกอ่อนที่พับปิดหลอดลมขณะกลืนอาหาร เพื่อป้องกันไม่ให้อาหารตกลงไปในทางเดินหายใจ (ป้องกันการสำลัก)' },
    { id: 'fc3', cat: 'อวัยวะ', front: 'Rugae (รูแก)', back: 'รอยพับของเยื่อบุผนังด้านในกระเพาะอาหาร ช่วยให้กระเพาะขยายตัวรับปริมาณอาหารได้มากขึ้น' },
    { id: 'fc4', cat: 'อวัยวะ', front: 'Pyloric sphincter', back: 'กล้ามเนื้อหูรูดส่วนท้ายของกระเพาะอาหาร ทำหน้าที่ควบคุมการปล่อยไคม์ (Chyme) เข้าสู่ลำไส้เล็กส่วนต้น (Duodenum) ทีละน้อย' },
    { id: 'fc5', cat: 'อวัยวะ', front: 'Duodenum / Jejunum / Ileum', back: '3 ส่วนของลำไส้เล็ก: Duodenum ย่อยอาหารมากที่สุด, Jejunum ดูดซึมสารอาหารมากที่สุด, Ileum ดูดซึมวิตามิน B12 และเกลือน้ำดี' },
    { id: 'fc6', cat: 'อวัยวะ', front: 'Villus & Microvillus', back: 'ส่วนยื่นคล้ายนิ้วมือบนผนังลำไส้เล็ก (Villus) และส่วนยื่นบนเยื่อหุ้มเซลล์บุผิว (Microvillus) ช่วยเพิ่มพื้นที่ผิวในการดูดซึมสารอาหาร' },
    { id: 'fc7', cat: 'อวัยวะ', front: 'Lacteal (ท่อน้ำเหลืองฝอย)', back: 'ท่อน้ำเหลืองอยู่ตรงกลางของวิลลัส ทำหน้าที่ดูดซึมกรดไขมัน กลีเซอรอล (ในรูป Chylomicron) และวิตามิน A, D, E, K' },
    { id: 'fc8', cat: 'อวัยวะ', front: 'ตับ (Liver) vs ถุงน้ำดี (Gallbladder)', back: 'ตับทำหน้าที่ "สร้าง" น้ำดี (Bile) ส่วนถุงน้ำดีทำหน้าที่ "เก็บสะสมและทำให้เข้มข้น" แล้วปล่อยเข้า Duodenum' },

    { id: 'fc9', cat: 'เอนไซม์', front: 'Salivary amylase', back: 'สร้างจากต่อมน้ำลาย ทำงานในช่องปาก (pH 6.5–7.0) ย่อยแป้งและไกลโคเจน → มอลโทสและเดกซ์ทริน' },
    { id: 'fc10', cat: 'เอนไซม์', front: 'Pepsinogen → Pepsin', back: 'สร้างจาก Chief cells ในกระเพาะ ถูกกระตุ้นโดยกรด HCl (pH 1.5–2.5) ย่อยโปรตีน → พอลิเพปไทด์สายสั้น' },
    { id: 'fc11', cat: 'เอนไซม์', front: 'Enterokinase', back: 'เอนไซม์จากผนังลำไส้เล็ก (Duodenum) ทำหน้าที่กระตุ้น Trypsinogen จากตับอ่อนให้กลายเป็น Trypsin' },
    { id: 'fc12', cat: 'เอนไซม์', front: 'Trypsin', back: 'เอนไซม์ย่อยโปรตีนจากตับอ่อน ทำงานในลำไส้เล็ก (pH ~8) ย่อยพอลิเพปไทด์ และกระตุ้น Chymotrypsinogen & Procarboxypeptidase' },
    { id: 'fc13', cat: 'เอนไซม์', front: 'Pancreatic lipase', back: 'สร้างจากตับอ่อน ทำงานในลำไส้เล็ก ย่อยไขมันที่แตกตัวเป็นหยดเล็กแล้ว → กรดไขมัน + กลีเซอรอล' },
    { id: 'fc14', cat: 'เอนไซม์', front: 'Maltase / Sucrase / Lactase', back: 'เอนไซม์จากผนังลำไส้เล็ก (Brush border) ย่อยน้ำตาลโมเลกุลคู่ (มอลโทส ซูโครส แล็กโทส) → น้ำตาลโมเลกุลเดี่ยว' },
    { id: 'fc15', cat: 'เอนไซม์', front: 'Dipeptidase & Aminopeptidase', back: 'เอนไซม์จากผนังลำไส้เล็ก ย่อยเพปไทด์สายสั้นและไดเพปไทด์ให้กลายเป็นกรดอะมิโนอิสระ' },
    { id: 'fc16', cat: 'เอนไซม์', front: 'เกลือน้ำดี (Bile salts)', back: 'ไม่ใช่เอนไซม์! ทำหน้าที่ตีไขมันให้แตกเป็นหยดเล็ก ๆ (Emulsification) จัดเป็นการย่อยเชิงกล เพื่อเพิ่มพื้นที่ผิวให้ Lipase' },

    { id: 'fc17', cat: 'เซลล์และฮอร์โมน', front: 'Parietal cells', back: 'เซลล์ในต่อมกระเพาะอาหาร สร้างกรด HCl (ฆ่าเชื้อโรค + กระตุ้น Pepsinogen) และสร้าง Intrinsic factor ช่วยดูดซึมวิตามิน B12' },
    { id: 'fc18', cat: 'เซลล์และฮอร์โมน', front: 'Chief cells', back: 'เซลล์ในต่อมกระเพาะอาหาร สร้างเอนไซม์ Pepsinogen (และ Prorennin ในทารก)' },
    { id: 'fc19', cat: 'เซลล์และฮอร์โมน', front: 'Gastrin (แกสทริน)', back: 'ฮอร์โมนจาก G-cells ในกระเพาะอาหาร กระตุ้นให้กระเพาะหลั่งกรด HCl และ Pepsinogen เพิ่มขึ้นเมื่อมีอาหาร' },
    { id: 'fc20', cat: 'เซลล์และฮอร์โมน', front: 'Secretin (ซีครีทิน)', back: 'ฮอร์โมนจากผนัง Duodenum หลั่งเมื่อเจอกรดจากกระเพาะ กระตุ้นตับอ่อนให้หลั่งเบส NaHCO₃ มาสะเทินกรด' },
    { id: 'fc21', cat: 'เซลล์และฮอร์โมน', front: 'CCK (Cholecystokinin)', back: 'ฮอร์โมนจากผนัง Duodenum หลั่งเมื่อเจอไขมัน/กรดอะมิโน กระตุ้นถุงน้ำดีบีบปล่อยน้ำดี และกระตุ้นตับอ่อนปล่อยเอนไซม์' },

    { id: 'fc22', cat: 'การดูดซึมและโรค', front: 'Hepatic portal vein', back: 'หลอดเลือดดำที่ลำเลียงสารอาหารที่ดูดซึมเข้าหลอดเลือดฝอย (กลูโคส กรดอะมิโน วิตามิน B, C) จากลำไส้เล็กตรงไปยังตับ' },
    { id: 'fc23', cat: 'การดูดซึมและโรค', front: 'Chylomicron (ไคโลไมครอน)', back: 'หยดไขมันไตรกลีเซอรอลที่หุ้มด้วยโปรตีน สร้างขึ้นในเซลล์บุผิววิลลัสเพื่อส่งเข้าสู่ท่อน้ำเหลืองฝอย (Lacteal)' },
    { id: 'fc24', cat: 'การดูดซึมและโรค', front: 'Helicobacter pylori', back: 'แบคทีเรียที่ทนกรดในกระเพาะอาหารได้ เป็นสาเหตุสำคัญของการเกิดโรคกระเพาะอาหารอักเสบและแผลในกระเพาะอาหาร (Peptic ulcer)' }
  ],

  // 2. Quick MCQ Practice (15 questions with instant feedback)
  quickMcq: [
    {
      id: 'qmcq1', topic: 'overview',
      q: 'กระบวนการใดต่อไปนี้จัดเป็น "การย่อยเชิงกล (Mechanical digestion)" ทั้งหมด?',
      options: ['การบดเคี้ยวของฟัน และการแตกตัวของไขมันโดยเกลือน้ำดี', 'การทำงานของ Salivary amylase และการบีบตัวแบบ Peristalsis', 'การทำงานของ Pepsin และการบีบตัวของกระเพาะอาหาร', 'การหลั่ง NaHCO₃ และการย่อยไขมันด้วย Lipase'],
      answer: 0,
      explain: 'ฟันบดเคี้ยวและเกลือน้ำดีตีไขมัน (Emulsification) ไม่ได้สลายพันธะเคมี จึงเป็นการย่อยเชิงกลทั้งคู่'
    },
    {
      id: 'qmcq2', topic: 'overview',
      q: 'อวัยวะคู่ใดต่อไปนี้เป็น "อวัยวะช่วยย่อย (Accessory organs)" ที่อาหารไม่ได้เคลื่อนผ่านเข้าไปโดยตรง?',
      options: ['หลอดอาหาร และกระเพาะอาหาร', 'ตับ และตับอ่อน', 'คอหอย และลำไส้เล็ก', 'ลำไส้ใหญ่ และถุงน้ำดี'],
      answer: 1,
      explain: 'ตับและตับอ่อนเป็นอวัยวะช่วยย่อยที่ส่งน้ำดีและน้ำย่อยผ่านท่อเข้าสู่ลำไส้เล็ก อาหารไม่ได้ผ่านเข้าไปข้างใน'
    },
    {
      id: 'qmcq3', topic: 'mouth',
      q: 'เมื่อเคี้ยวข้าวสุกนาน ๆ จะรู้สึกหวานเล็กน้อย เกิดจากการทำงานของเอนไซม์ใดและได้ผลิตภัณฑ์ใด?',
      options: ['Maltase ได้กลูโคส', 'Salivary amylase ได้มอลโทส', 'Pancreatic amylase ได้ซูโครส', 'Sucrase ได้ฟรักโทส'],
      answer: 1,
      explain: 'Salivary amylase ในน้ำลายย่อยแป้งในข้าวสุกให้กลายเป็นน้ำตาลมอลโทส (Maltose) ซึ่งมีรสหวานเล็กน้อย'
    },
    {
      id: 'qmcq4', topic: 'mouth',
      q: 'ต่อมน้ำลายคู่ใดมีขนาดใหญ่ที่สุดและผลิตเอนไซม์อะไมเลสมากที่สุด?',
      options: ['ต่อมใต้ลิ้น (Sublingual gland)', 'ต่อมใต้ขากรรไกรล่าง (Submandibular gland)', 'ต่อมข้างกกหู (Parotid gland)', 'ต่อมข้างลิ้นไก่'],
      answer: 2,
      explain: 'ต่อมน้ำลายข้างกกหู (Parotid gland) มีขนาดใหญ่ที่สุดและผลิตน้ำลายที่มี Salivary amylase มากที่สุด'
    },
    {
      id: 'qmcq5', topic: 'stomach',
      q: 'เซลล์ชนิดใดในผนังกระเพาะอาหารทำหน้าที่หลั่งกรดไฮโดรคลอริก (HCl)?',
      options: ['Chief cells', 'Parietal cells', 'Mucous neck cells', 'G-cells'],
      answer: 1,
      explain: 'Parietal cells หลั่งกรด HCl และ Intrinsic factor ส่วน Chief cells หลั่ง Pepsinogen'
    },
    {
      id: 'qmcq6', topic: 'stomach',
      q: 'สารอาหารหมู่ใดที่เริ่มเกิด "การย่อยเชิงเคมี" เป็นครั้งแรกที่กระเพาะอาหาร?',
      options: ['คาร์โบไฮเดรต', 'โปรตีน', 'ไขมัน', 'วิตามินและเกลือแร่'],
      answer: 1,
      explain: 'โปรตีนเริ่มถูกย่อยเชิงเคมีครั้งแรกในกระเพาะอาหารด้วยเอนไซม์ Pepsin (คาร์โบไฮเดรตเริ่มที่ปาก ไขมันหลัก ๆ เริ่มที่ลำไส้เล็ก)'
    },
    {
      id: 'qmcq7', topic: 'small_intestine',
      q: 'สารชนิดใดที่ทำหน้าที่เปลี่ยน Trypsinogen (รูปยังไม่ทำงาน) ให้เป็น Trypsin (รูปทำงาน)?',
      options: ['กรด HCl จากกระเพาะอาหาร', 'เกลือน้ำดีจากตับ', 'Enterokinase จากผนังลำไส้เล็ก', 'Secretin จากลำไส้เล็ก'],
      answer: 2,
      explain: 'Enterokinase ที่เยื่อบุผนังลำไส้เล็กส่วนต้น (Duodenum) กระตุ้น Trypsinogen → Trypsin'
    },
    {
      id: 'qmcq8', topic: 'small_intestine',
      q: 'สารใดที่ตับอ่อนหลั่งออกมาเพื่อปรับสภาพไคม์ที่เป็นกรดจากกระเพาะอาหารให้กลายเป็นเบสอ่อน?',
      options: ['กรดไฮโดรคลอริก (HCl)', 'โซเดียมไฮโดรเจนคาร์บอเนต (NaHCO₃)', 'เกลือน้ำดี (Bile salts)', 'ยูเรีย (Urea)'],
      answer: 1,
      explain: 'ตับอ่อนหลั่ง NaHCO₃ (โซเดียมไบคาร์บอเนต) มาสะเทินกรดจากกระเพาะ ทำให้ลำไส้เล็กมี pH ประมาณ 7.5–8.0'
    },
    {
      id: 'qmcq9', topic: 'small_intestine',
      q: 'หากนักเรียนดื่มนมแล้วท้องอืด ท้องเสีย แสดงว่าร่างกายขาดเอนไซม์ชนิดใดที่สร้างจากผนังลำไส้เล็ก?',
      options: ['Maltase', 'Sucrase', 'Lactase', 'Lipase'],
      answer: 2,
      explain: 'น้ำตาลในนมคือ แล็กโทส (Lactose) ต้องใช้เอนไซม์ Lactase ย่อยเป็นกลูโคส + กาแล็กโทส หากขาดจะเกิดภาวะ Lactose intolerance'
    },
    {
      id: 'qmcq10', topic: 'absorption',
      q: 'สารอาหารกลุ่มใดถูกดูดซึมเข้าสู่ "ท่อน้ำเหลืองฝอย (Lacteal)" ภายในวิลลัส?',
      options: ['กลูโคส และกรดอะมิโน', 'วิตามิน B และวิตามิน C', 'กรดไขมัน กลีเซอรอล และวิตามิน A, D, E, K', 'น้ำ แร่ธาตุ และฟรักโทส'],
      answer: 2,
      explain: 'ไขมัน (ในรูป Chylomicron) และวิตามินที่ละลายในไขมัน (A, D, E, K) ดูดซึมเข้าสู่ท่อน้ำเหลืองฝอย Lacteal'
    },
    {
      id: 'qmcq11', topic: 'absorption',
      q: 'สารอาหารที่ดูดซึมเข้าสู่หลอดเลือดฝอยในวิลลัส จะถูกลำเลียงไปยังอวัยวะใดเป็นอันดับแรก?',
      options: ['หัวใจห้องบนขวา', 'ปอด', 'ตับ (ผ่าน Hepatic portal vein)', 'ไต'],
      answer: 2,
      explain: 'เลือดจากหลอดเลือดฝอยของลำไส้เล็กจะรวมเข้าสู่หลอดเลือดดำ Hepatic portal vein ส่งตรงไปยังตับก่อน'
    },
    {
      id: 'qmcq12', topic: 'absorption',
      q: 'แบคทีเรีย E. coli ที่อาศัยอยู่ในลำไส้ใหญ่ของมนุษย์มีประโยชน์สำคัญข้อใด?',
      options: ['สร้างเอนไซม์ย่อยเซลลูโลสให้เป็นกลูโคส', 'ช่วยสังเคราะห์วิตามิน K และวิตามิน B12', 'สร้างกรด HCl ฆ่าเชื้อโรคในลำไส้ใหญ่', 'สร้างเกลือน้ำดีช่วยย่อยไขมัน'],
      answer: 1,
      explain: 'E. coli ในลำไส้ใหญ่ช่วยสังเคราะห์วิตามิน K (ช่วยการแข็งตัวของเลือด) และวิตามิน B12'
    },
    {
      id: 'qmcq13', topic: 'disorders',
      q: 'เมื่อรับประทานอาหารที่มีไขมันสูง ลำไส้เล็กจะหลั่งฮอร์โมนใดเพื่อกระตุ้นถุงน้ำดีให้บีบตัวปล่อยน้ำดี?',
      options: ['Gastrin', 'Secretin', 'CCK (Cholecystokinin)', 'Insulin'],
      answer: 2,
      explain: 'CCK หลั่งจากผนัง Duodenum เมื่อมีไขมันและกรดอะมิโนสูง ทำหน้าที่กระตุ้นถุงน้ำดีบีบตัวและกระตุ้นตับอ่อนปล่อยเอนไซม์'
    },
    {
      id: 'qmcq14', topic: 'disorders',
      q: 'ฮอร์โมน Secretin มีหน้าที่สำคัญที่สุดคือข้อใด?',
      options: ['กระตุ้นกระเพาะอาหารให้หลั่งกรด HCl', 'กระตุ้นตับอ่อนให้หลั่ง NaHCO₃ เพื่อสะเทินกรด', 'กระตุ้นต่อมน้ำลายให้หลั่งอะไมเลส', 'กระตุ้นลำไส้ใหญ่ให้ดูดซึมน้ำ'],
      answer: 1,
      explain: 'Secretin หลั่งเมื่อไคม์ที่เป็นกรดเข้าสู่ Duodenum เพื่อสั่งตับอ่อนหลั่ง NaHCO₃ มาปรับสภาพให้เป็นเบสอ่อน'
    },
    {
      id: 'qmcq15', topic: 'disorders',
      q: 'ผู้ป่วยที่มีอาการแสบร้อนกลางอกหลังรับประทานอาหารและนอนราบทันที เกิดจากความผิดปกติของโครงสร้างใด?',
      options: ['Pyloric sphincter', 'Lower esophageal sphincter (หูรูดหลอดอาหารส่วนล่าง)', 'Epiglottis', 'Ileocecal valve'],
      answer: 1,
      explain: 'โรคกรดไหลย้อน (GERD) เกิดจากหูรูดหลอดอาหารส่วนล่าง (LES / Cardiac sphincter) คลายตัวผิดปกติ ทำให้กรดไหลย้อนขึ้นหลอดอาหาร'
    }
  ],

  // 3. Visual Card Matching Sets (3 themed sets — Organ Icon/Visual ↔ Description)
  matchingSets: [
    {
      id: 'match_organs',
      title: 'ชุดที่ 1: จับคู่อวัยวะ ↔ หน้าที่สำคัญ',
      topic: 'overview',
      pairs: [
        { id: 'm1', icon: '👄', left: 'ช่องปาก & ต่อมน้ำลาย', right: 'เริ่มย่อยแป้งด้วย Salivary amylase (pH ~7)' },
        { id: 'm2', icon: '🥣', left: 'กระเพาะอาหาร', right: 'หลั่งกรด HCl และ Pepsin เริ่มย่อยโปรตีน' },
        { id: 'm3', icon: '🟤', left: 'ตับ (Liver)', right: 'สร้างน้ำดี (Bile) ไม่มีเอนไซม์ แต่ช่วยตีไขมัน' },
        { id: 'm4', icon: '🟢', left: 'ถุงน้ำดี (Gallbladder)', right: 'เก็บสะสมและทำให้น้ำดีเข้มข้น บีบตัวเมื่อมี CCK' },
        { id: 'm5', icon: '🟡', left: 'ตับอ่อน (Pancreas)', right: 'สร้าง NaHCO₃ และเอนไซม์ย่อยครบทุกหมู่สารอาหาร' },
        { id: 'm6', icon: '🌀', left: 'ลำไส้เล็ก (Small Intestine)', right: 'ย่อยสมบูรณ์และดูดซึมสารอาหารมากที่สุดผ่านวิลลัส' }
      ]
    },
    {
      id: 'match_enzymes',
      title: 'ชุดที่ 2: จับคู่เอนไซม์ ↔ สารตั้งต้น & ผลิตภัณฑ์',
      topic: 'small_intestine',
      pairs: [
        { id: 'e1', icon: '🍞', left: 'Salivary amylase', right: 'แป้ง / ไกลโคเจน → มอลโทส, เดกซ์ทริน' },
        { id: 'e2', icon: '🥩', left: 'Pepsin', right: 'โปรตีน → พอลิเพปไทด์สายสั้น (ในสภาวะกรด)' },
        { id: 'e3', icon: '🔑', left: 'Enterokinase', right: 'กระตุ้น Trypsinogen → Trypsin' },
        { id: 'e4', icon: '🧈', left: 'Pancreatic lipase', right: 'ไขมันหยดเล็ก → กรดไขมัน + กลีเซอรอล' },
        { id: 'e5', icon: '🥛', left: 'Lactase', right: 'น้ำตาลแล็กโทส → กลูโคส + กาแล็กโทส' },
        { id: 'e6', icon: '🧬', left: 'Dipeptidase', right: 'ไดเพปไทด์ → กรดอะมิโนอิสระ' }
      ]
    },
    {
      id: 'match_hormones',
      title: 'ชุดที่ 3: เซลล์ ฮอร์โมน และเส้นทางการดูดซึม',
      topic: 'disorders',
      pairs: [
        { id: 'h1', icon: '⚗️', left: 'Parietal cells', right: 'สร้างกรด HCl และ Intrinsic factor' },
        { id: 'h2', icon: '🧪', left: 'Chief cells', right: 'สร้าง Pepsinogen ในกระเพาะอาหาร' },
        { id: 'h3', icon: '📡', left: 'ฮอร์โมน Secretin', right: 'กระตุ้นตับอ่อนให้หลั่ง NaHCO₃ สะเทินกรด' },
        { id: 'h4', icon: '🎯', left: 'ฮอร์โมน CCK', right: 'กระตุ้นถุงน้ำดีบีบตัวและตับอ่อนปล่อยเอนไซม์' },
        { id: 'h5', icon: '🩸', left: 'หลอดเลือดฝอยในวิลลัส', right: 'ดูดซึมกลูโคส กรดอะมิโน วิตามิน B, C ส่งไปตับ' },
        { id: 'h6', icon: '💚', left: 'ท่อน้ำเหลืองฝอย (Lacteal)', right: 'ดูดซึม Chylomicron และวิตามิน A, D, E, K' }
      ]
    }
  ],

  // 4. Interactive Line-Connecting (โยงเส้นจับคู่ SVG) — 4 Stages
  lineConnectStages: [
    {
      id: 'conn_1',
      title: 'ด่านที่ 1: โยงเส้นอวัยวะ ↔ ค่า pH และลักษณะเด่น',
      topic: 'overview',
      leftItems: [
        { id: 'L1', text: '1. ช่องปาก (Mouth)' },
        { id: 'L2', text: '2. หลอดอาหาร (Esophagus)' },
        { id: 'L3', text: '3. กระเพาะอาหาร (Stomach)' },
        { id: 'L4', text: '4. ลำไส้เล็ก (Duodenum)' },
        { id: 'L5', text: '5. ลำไส้ใหญ่ (Large Intestine)' }
      ],
      rightItems: [
        { id: 'R1', text: 'pH 1.5–2.5 กรดสูง เริ่มย่อยโปรตีน', matchLeft: 'L3' },
        { id: 'R2', text: 'pH 6.5–7.0 เริ่มย่อยแป้งเป็นมอลโทส', matchLeft: 'L1' },
        { id: 'R3', text: 'ดูดซึมน้ำและแร่ธาตุ มีแบคทีเรียสร้างวิตามิน K', matchLeft: 'L5' },
        { id: 'R4', text: 'ไม่สร้างเอนไซม์ ลำเลียงอาหารด้วย Peristalsis', matchLeft: 'L2' },
        { id: 'R5', text: 'pH 7.5–8.0 เป็นเบสอ่อน ย่อยครบทุกหมู่สารอาหาร', matchLeft: 'L4' }
      ]
    },
    {
      id: 'conn_2',
      title: 'ด่านที่ 2: โยงเส้นแหล่งสร้าง ↔ สาร/เอนไซม์ที่ผลิต',
      topic: 'small_intestine',
      leftItems: [
        { id: 'L1', text: '1. ตับ (Liver)' },
        { id: 'L2', text: '2. ตับอ่อน (Pancreas)' },
        { id: 'L3', text: '3. ผนังลำไส้เล็ก (Brush border)' },
        { id: 'L4', text: '4. Parietal cells (กระเพาะ)' },
        { id: 'L5', text: '5. Mucous neck cells (กระเพาะ)' }
      ],
      rightItems: [
        { id: 'R1', text: 'เมือกเบสอ่อนเคลือบป้องกันผนังกระเพาะ', matchLeft: 'L5' },
        { id: 'R2', text: 'น้ำดี (Bile) ที่มีเกลือน้ำดีช่วยตีไขมัน', matchLeft: 'L1' },
        { id: 'R3', text: 'Enterokinase, Maltase, Sucrase, Lactase', matchLeft: 'L3' },
        { id: 'R4', text: 'กรด HCl และ Intrinsic factor', matchLeft: 'L4' },
        { id: 'R5', text: 'NaHCO₃, Lipase, Trypsinogen, Amylase', matchLeft: 'L2' }
      ]
    },
    {
      id: 'conn_3',
      title: 'ด่านที่ 3: โยงเส้นสารอาหารขั้นสุดท้าย ↔ เส้นทางดูดซึม',
      topic: 'absorption',
      leftItems: [
        { id: 'L1', text: '1. กลูโคส และกาแล็กโทส' },
        { id: 'L2', text: '2. กรดไขมัน + กลีเซอรอล (Chylomicron)' },
        { id: 'L3', text: '3. วิตามิน A, D, E, K' },
        { id: 'L4', text: '4. กรดอะมิโน และวิตามิน B, C' },
        { id: 'L5', text: '5. น้ำส่วนใหญ่ที่เหลือจากกากอาหาร' }
      ],
      rightItems: [
        { id: 'R1', text: 'ดูดซึมเข้าท่อน้ำเหลืองฝอย (Lacteal) รูปไคโลไมครอน', matchLeft: 'L2' },
        { id: 'R2', text: 'ดูดซึมกลับที่ผนังลำไส้ใหญ่ (Colon)', matchLeft: 'L5' },
        { id: 'R3', text: 'เข้าหลอดเลือดฝอย → Hepatic portal vein → ตับ (น้ำตาล)', matchLeft: 'L1' },
        { id: 'R4', text: 'ละลายในไขมัน ถูกดูดซึมผ่าน Lacteal', matchLeft: 'L3' },
        { id: 'R5', text: 'เข้าหลอดเลือดฝอย → Hepatic portal vein → ตับ (โปรตีน/วิตามินน้ำ)', matchLeft: 'L4' }
      ]
    },
    {
      id: 'conn_4',
      title: 'ด่านที่ 4: โยงเส้นฮอร์โมน/ความผิดปกติ ↔ ผลลัพธ์',
      topic: 'disorders',
      leftItems: [
        { id: 'L1', text: '1. ฮอร์โมน Gastrin' },
        { id: 'L2', text: '2. ฮอร์โมน Secretin' },
        { id: 'L3', text: '3. ฮอร์โมน CCK' },
        { id: 'L4', text: '4. เชื้อ H. pylori' },
        { id: 'L5', text: '5. นิ่วอุดตันท่อน้ำดี' }
      ],
      rightItems: [
        { id: 'R1', text: 'กระตุ้นถุงน้ำดีบีบตัวปล่อยน้ำดีเมื่อกินไขมัน', matchLeft: 'L3' },
        { id: 'R2', text: 'ทำลายเยื่อเมือกกระเพาะ ก่อให้เกิดแผลในกระเพาะ', matchLeft: 'L4' },
        { id: 'R3', text: 'ย่อยไขมันไม่ได้ เกิดภาวะดีซ่าน (ตัวเหลือง)', matchLeft: 'L5' },
        { id: 'R4', text: 'กระตุ้นการหลั่งกรด HCl ในกระเพาะอาหาร', matchLeft: 'L1' },
        { id: 'R5', text: 'กระตุ้นตับอ่อนปล่อย NaHCO₃ สะเทินกรด', matchLeft: 'L2' }
      ]
    }
  ],

  // 5. Anatomy Labeling Challenge (Click pins on digestive-overview.jpg and pick the matching organ!)
  anatomyQuizTargets: [
    { pinNum: 1, correctId: 'mouth', label: 'ช่องปาก (Oral Cavity)' },
    { pinNum: 2, correctId: 'salivary', label: 'ต่อมน้ำลาย (Salivary Glands)' },
    { pinNum: 3, correctId: 'esophagus', label: 'หลอดอาหาร (Esophagus)' },
    { pinNum: 4, correctId: 'liver', label: 'ตับ (Liver)' },
    { pinNum: 5, correctId: 'gallbladder', label: 'ถุงน้ำดี (Gallbladder)' },
    { pinNum: 6, correctId: 'stomach', label: 'กระเพาะอาหาร (Stomach)' },
    { pinNum: 7, correctId: 'pancreas', label: 'ตับอ่อน (Pancreas)' },
    { pinNum: 8, correctId: 'small_intestine', label: 'ลำไส้เล็ก (Small Intestine)' },
    { pinNum: 9, correctId: 'large_intestine', label: 'ลำไส้ใหญ่ (Large Intestine)' },
    { pinNum: 10, correctId: 'rectum', label: 'ไส้ตรงและทวารหนัก (Rectum & Anus)' }
  ]
};
