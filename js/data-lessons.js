/* =========================================================
   data-lessons.js — High School Biology Curriculum (ม.ปลาย สสวท.)
   Human Digestive System: 6 Lessons, Interactive Anatomy, Enzyme Atlas
   ========================================================= */

window.BioLessonsData = {
  lessons: [
    {
      id: 'overview',
      number: 1,
      title: 'ภาพรวมและโครงสร้างทางเดินอาหาร',
      subtitle: 'การย่อยเชิงกล vs เชิงเคมี, Peristalsis และกลุ่มอวัยวะหลัก',
      duration: '8 นาที',
      image: 'assets/images/digestive-overview.jpg',
      imageCaption: 'ภาพรวมอวัยวะในระบบย่อยอาหารของมนุษย์ แบ่งเป็นท่อทางเดินอาหาร (GI Tract) และอวัยวะช่วยย่อย (Accessory Organs)',
      summary: 'การย่อยอาหาร (Digestion) คือกระบวนการเปลี่ยนสารอาหารโมเลกุลใหญ่ที่ไม่สามารถดูดซึมเข้าสู่เซลล์ได้ ให้มีขนาดเล็กลงจนดูดซึมผ่านผนังลำไส้เข้าสู่ระบบหมุนเวียนเลือดและน้ำเหลืองได้',
      sections: [
        {
          heading: '1. ประเภทของการย่อยอาหาร',
          points: [
            '<strong>การย่อยเชิงกล (Mechanical Digestion):</strong> การทำให้อาหารมีขนาดเล็กลงโดยไม่เปลี่ยนโครงสร้างทางเคมี เช่น การบดเคี้ยวด้วยฟัน, การบีบตัวแบบ <em>Peristalsis</em> (บีบไล่อาหารเป็นคลื่น), การบีบตัวแบบ <em>Segmentation</em> (คลุกเคล้าอาหารในลำไส้เล็ก) และการแตกตัวของไขมันโดยเกลือน้ำดี (<em>Emulsification</em>)',
            '<strong>การย่อยเชิงเคมี (Chemical Digestion):</strong> การสลายพันธะเคมีของสารอาหารโมเลกุลใหญ่ด้วยปฏิกิริยาไฮโดรไลซิส (Hydrolysis) โดยมี <strong>เอนไซม์ (Enzyme)</strong> เป็นตัวเร่งปฏิกิริยา เช่น แป้ง → น้ำตาลมอลโทส → กลูโคส'
          ]
        },
        {
          heading: '2. โครงสร้างของระบบย่อยอาหาร 2 กลุ่มหลัก',
          points: [
            '<strong>ท่อทางเดินอาหาร (Alimentary Canal / GI Tract):</strong> เส้นทางที่อาหารเคลื่อนผ่านโดยตรง ได้แก่ ปาก → คอหอย → หลอดอาหาร → กระเพาะอาหาร → ลำไส้เล็ก → ลำไส้ใหญ่ → ทวารหนัก',
            '<strong>อวัยวะช่วยย่อย (Accessory Organs):</strong> อาหารไม่ได้ผ่านเข้าไปโดยตรง แต่สร้างน้ำย่อยหรือสารช่วยย่อยส่งเข้าสู่ทางเดินอาหาร ได้แก่ ต่อมน้ำลาย (Salivary glands), ตับ (Liver), ถุงน้ำดี (Gallbladder) และตับอ่อน (Pancreas)'
          ]
        }
      ],
      examTip: 'ข้อสอบ ม.ปลาย มักหลอกว่า "น้ำดี (Bile) เป็นการย่อยเชิงเคมี" — ผิด! น้ำดีไม่มีเอนไซม์ การที่เกลือน้ำดีตีไขมันให้แตกเป็นหยดเล็ก ๆ (Emulsification) จัดเป็น <strong>การย่อยเชิงกล</strong>!'
    },
    {
      id: 'mouth',
      number: 2,
      title: 'ปาก คอหอย และหลอดอาหาร',
      subtitle: 'ฟัน ลิ้น ต่อมน้ำลาย 3 คู่, Salivary Amylase และกลไกการกลืน',
      duration: '10 นาที',
      image: 'assets/images/digestive-overview.jpg',
      imageCaption: 'ช่องปากและต่อมน้ำลายเป็นจุดเริ่มต้นของการย่อยทั้งเชิงกลและเชิงเคมี (คาร์โบไฮเดรต)',
      summary: 'การย่อยอาหารเริ่มต้นที่ช่องปาก โดยมีฟันบดเคี้ยว ลิ้นคลุกเคล้า และเอนไซม์จากน้ำลายเริ่มย่อยคาร์โบไฮเดรต ก่อนกลืนผ่านคอหอยและหลอดอาหารลงสู่กระเพาะอาหาร',
      sections: [
        {
          heading: '1. โครงสร้างในช่องปากและการย่อย',
          points: [
            '<strong>ฟัน (Teeth):</strong> ฟันน้ำนมมี 20 ซี่ และฟันแท้มี 32 ซี่ แบ่งเป็น ฟันตัด (Incisors) 8 ซี่, ฟันเขี้ยว (Canines) 4 ซี่, ฟันกรามน้อย (Premolars) 8 ซี่ และฟันกราม (Molars) 12 ซี่',
            '<strong>ต่อมน้ำลาย 3 คู่:</strong> ต่อมใต้ลิ้น (Sublingual), ต่อมใต้ขากรรไกรล่าง (Submandibular) และต่อมข้างกกหู (Parotid — ขนาดใหญ่ที่สุดและผลิตเอนไซม์มากที่สุด)',
            '<strong>เอนไซม์ในน้ำลาย:</strong> <em>Salivary amylase</em> (อะไมเลสในน้ำลาย) ทำงานได้ดีที่ <strong>pH 6.5–7.0</strong> ย่อยแป้งและไกลโคเจนให้เป็นเดกซ์ทรินและมอลโทส (ยังไม่เป็นกลูโคส!)'
          ]
        },
        {
          heading: '2. คอหอย (Pharynx) และหลอดอาหาร (Esophagus)',
          points: [
            '<strong>กลไกการกลืน:</strong> ลิ้นดันก้อนอาหาร (Bolus) ไปด้านหลัง เพดานอ่อนยกขึ้นปิดช่องจมูก และ <strong>ฝาปิดกล่องเสียง (Epiglottis)</strong> ปิดหลอดลมเพื่อป้องกันการสำลัก',
            '<strong>หลอดอาหาร:</strong> ไม่มีการย่อยเชิงเคมี แต่มีกล้ามเนื้อเรียบบีบตัวคลายตัวสลับกันเป็นคลื่นเรียกว่า <strong>Peristalsis</strong> ดันอาหารผ่านหูรูดหลอดอาหารส่วนล่าง (Cardiac sphincter / LES) เข้าสู่กระเพาะอาหาร'
          ]
        }
      ],
      examTip: 'จำแม่น ๆ: เมื่ออาหารลงสู่กระเพาะอาหารที่มีกรด HCl เข้มข้น (pH ~2) เอนไซม์ Salivary amylase จะเสียสภาพธรรมชาติ (Denature) และหยุดทำงานทันที!'
    },
    {
      id: 'stomach',
      number: 3,
      title: 'กระเพาะอาหารและการย่อยโปรตีน',
      subtitle: 'เซลล์ในต่อมกระเพาะอาหาร (Parietal, Chief, Mucous, G-cell) และ Pepsin',
      duration: '12 นาที',
      image: 'assets/images/stomach-detail.jpg',
      imageCaption: 'ภาพตัดขวางกระเพาะอาหาร แสดงชั้นกล้ามเนื้อ รอยพับ Rugae และหูรูด Pyloric sphincter',
      summary: 'กระเพาะอาหารมีลักษณะคล้ายตัว J ทำหน้าที่พักอาหาร คลุกเคล้าด้วยกล้ามเนื้อเรียบ 3 ชั้น และเป็นจุดเริ่มต้นของการย่อยโปรตีนในสภาวะกรดเข้มข้น',
      sections: [
        {
          heading: '1. เซลล์สำคัญ 4 ชนิดในต่อมกระเพาะอาหาร (Gastric Glands)',
          points: [
            '<strong>Mucous neck cells:</strong> สร้างเมือก (Mucus) ที่มีสภาพเป็นเบสอ่อนเคลือบผนังกระเพาะอาหาร ป้องกันไม่ให้กรด HCl และเอนไซม์ย่อยเนื้อเยื่อกระเพาะเอง',
            '<strong>Parietal cells:</strong> สร้างกรดไฮโดรคลอริก (<strong>HCl</strong>) ทำให้กระเพาะมี pH 1.5–2.5 เพื่อฆ่าเชื้อโรคและกระตุ้น Pepsinogen รวมถึงสร้าง <em>Intrinsic factor</em> ช่วยดูดซึมวิตามิน B12',
            '<strong>Chief cells:</strong> สร้าง <strong>Pepsinogen</strong> (รูปยังไม่ทำงาน) เมื่อเจอกรด HCl จะเปลี่ยนเป็น <strong>Pepsin</strong> ย่อยโปรตีนเป็นพอลิเพปไทด์สายสั้น (ในทารกยังมี Prorennin → Rennin ช่วยจับตัวโปรตีนเคซีนในนม)',
            '<strong>G-cells:</strong> หลั่งฮอร์โมน <strong>Gastrin</strong> เข้าสู่กระแสเลือดเพื่อกระตุ้นให้ Parietal & Chief cells หลั่งน้ำย่อยมากขึ้น'
          ]
        },
        {
          heading: '2. โครงสร้างและการส่งผ่านอาหาร',
          points: [
            '<strong>Rugae (รอยพับภายใน):</strong> ช่วยให้กระเพาะอาหารขยายตัวรับอาหารได้มากขึ้นเมื่ออิ่ม',
            'อาหารที่คลุกเคล้ากับน้ำย่อยจนเหลวเรียกว่า <strong>ไคม์ (Chyme)</strong> จะค่อย ๆ ถูกส่งผ่านหูรูด <strong>Pyloric sphincter</strong> เข้าสู่ลำไส้เล็กส่วนต้น (Duodenum)'
          ]
        }
      ],
      examTip: 'ทำไมกระเพาะอาหารไม่ย่อยตัวเอง? 1) เอนไซม์ถูกหลั่งในรูป Inactive (Pepsinogen) ก่อน 2) มีชั้นเมือก (Mucus) เคลือบผนัง 3) เซลล์เยื่อบุผนังกระเพาะแบ่งตัวทดแทนใหม่ทุก 3–5 วัน'
    },
    {
      id: 'small_intestine',
      number: 4,
      title: 'ลำไส้เล็ก ตับ ถุงน้ำดี และตับอ่อน',
      subtitle: 'การย่อยสมบูรณ์ทุกหมู่สารอาหาร, เอนไซม์ตับอ่อน & Brush Border',
      duration: '14 นาที',
      image: 'assets/images/accessory-organs.jpg',
      imageCaption: 'ตับ ถุงน้ำดี และตับอ่อน ส่งน้ำดีและน้ำย่อยเข้าสู่ลำไส้เล็กส่วนต้น (Duodenum) ผ่านท่อร่วม',
      summary: 'ลำไส้เล็กยาวประมาณ 6–7 เมตร แบ่งเป็น Duodenum (จุดย่อยหลัก), Jejunum (ดูดซึมมากที่สุด) และ Ileum (ดูดซึมวิตามิน B12 และเกลือน้ำดี) เป็นบริเวณที่เกิดการย่อยสมบูรณ์ของคาร์โบไฮเดรต โปรตีน และไขมัน',
      sections: [
        {
          heading: '1. บทบาทของตับ (Liver) และถุงน้ำดี (Gallbladder)',
          points: [
            '<strong>ตับสร้างน้ำดี (Bile)</strong> และส่งไปเก็บและทำให้เข้มข้นที่ <strong>ถุงน้ำดี</strong> จากนั้นหลั่งเข้าสู่ Duodenum',
            '<strong>เกลือน้ำดี (Bile salts):</strong> ทำหน้าที่ตีไขมันก้อนใหญ่ให้แตกตัวเป็นหยดเล็ก ๆ (<strong>Emulsification</strong>) เพื่อเพิ่มพื้นที่ผิวให้เอนไซม์ Lipase ย่อยได้เร็วขึ้น (น้ำดีไม่มีเอนไซม์!)'
          ]
        },
        {
          heading: '2. บทบาทของตับอ่อน (Pancreas)',
          points: [
            'หลั่ง <strong>โซเดียมไฮโดรเจนคาร์บอเนต (NaHCO₃)</strong> มาสะเทินกรดจากกระเพาะอาหาร ทำให้ลำไส้เล็กมีสภาพเป็นเบสอ่อน (<strong>pH 7.5–8.0</strong>)',
            'สร้างเอนไซม์ย่อยครบทุกหมู่: <strong>Pancreatic amylase</strong> (แป้ง → มอลโทส), <strong>Pancreatic lipase</strong> (ไขมัน → กรดไขมัน + กลีเซอรอล), และกลุ่มย่อยโปรตีนรูปยังไม่ทำงานได้แก่ <strong>Trypsinogen, Chymotrypsinogen, Procarboxypeptidase</strong>'
          ]
        },
        {
          heading: '3. ลำดับการกระตุ้นเอนไซม์โปรตีน & เอนไซม์ผนังลำไส้เล็ก',
          points: [
            '<strong>Enterokinase</strong> (จากผนังลำไส้เล็ก) เปลี่ยน <em>Trypsinogen → Trypsin</em> จากนั้น <strong>Trypsin</strong> จะไปกระตุ้น Chymotrypsinogen → Chymotrypsin และ Procarboxypeptidase → Carboxypeptidase',
            '<strong>เอนไซม์จากเยื่อบุลำไส้เล็ก (Brush border enzymes):</strong> ย่อยขั้นสุดท้ายให้เป็นโมเลกุลเดี่ยว ได้แก่ <strong>Maltase</strong> (มอลโทส → กลูโคส+กลูโคส), <strong>Sucrase</strong> (ซูโครส → กลูโคส+ฟรักโทส), <strong>Lactase</strong> (แล็กโทส → กลูโคส+กาแล็กโทส), <strong>Aminopeptidase & Dipeptidase</strong> (เพปไทด์ → กรดอะมิโน)'
          ]
        }
      ],
      examTip: 'จุดออกสอบบ่อยมาก: เอนไซม์ที่กระตุ้น Trypsinogen เป็นตัวแรกคือ <strong>Enterokinase</strong> ซึ่งสร้างจาก <strong>ผนังลำไส้เล็ก (Duodenum)</strong> ไม่ใช่ตับอ่อน!'
    },
    {
      id: 'absorption',
      number: 5,
      title: 'การดูดซึมที่วิลลัส และลำไส้ใหญ่',
      subtitle: 'โครงสร้าง Villus/Microvillus, เส้นทางหลอดเลือดฝอย vs ท่อน้ำเหลืองฝอย',
      duration: '10 นาที',
      image: 'assets/images/villi-absorption.jpg',
      imageCaption: 'ภาพตัดขวางวิลลัส (Villus) แสดงเครือข่ายหลอดเลือดฝอย (แดง/น้ำเงิน) และท่อน้ำเหลืองฝอย Lacteal (สีเขียว) ตรงกลาง',
      summary: 'ผนังด้านในลำไส้เล็กมีรอยพับ ส่วนยื่นคล้ายนิ้วมือเรียกว่า วิลลัส (Villus) และส่วนยื่นระดับเซลล์เรียกว่า ไมโครวิลลัส (Microvillus) ช่วยเพิ่มพื้นที่ผิวในการดูดซึมสารอาหารได้มหาศาล',
      sections: [
        {
          heading: '1. เส้นทางการดูดซึม 2 เส้นทางหลัก',
          points: [
            '<strong>เส้นทางหลอดเลือดฝอย (Capillaries):</strong> ดูดซึม <strong>น้ำตาลโมเลกุลเดี่ยว</strong> (กลูโคส กาแล็กโทส ฟรักโทส), <strong>กรดอะมิโน</strong> และ <strong>วิตามินที่ละลายในน้ำ</strong> (B, C) → ส่งผ่านหลอดเลือดดำ <em>Hepatic portal vein</em> ไปยังตับเพื่อคัดกรองและสะสมไกลโคเจน',
            '<strong>เส้นทางท่อน้ำเหลืองฝอย (Lacteal):</strong> กรดไขมันและกลีเซอรอลเมื่อเข้าสู่เซลล์บุผิวจะรวมตัวใหม่เป็นไตรกลีเซอไรด์และหุ้มด้วยโปรตีนเป็น <strong>ไคโลไมครอน (Chylomicron)</strong> พร้อม <strong>วิตามินละลายในไขมัน (A, D, E, K)</strong> → เข้าสู่ Lacteal → ท่อน้ำเหลือง → เข้าสู่หลอดเลือดดำใหญ่ใกล้หัวใจ'
          ]
        },
        {
          heading: '2. ลำไส้ใหญ่ (Large Intestine)',
          points: [
            'แบ่งเป็น Cecum (มีไส้ติ่ง Appendix), Colon (Ascending, Transverse, Descending, Sigmoid) และ Rectum (ไส้ตรง)',
            '<strong>หน้าที่หลัก:</strong> ไม่มีการย่อยอาหาร แต่ทำหน้าที่ <strong>ดูดซึมน้ำ แร่ธาตุ และวิตามิน</strong> กลับเข้าสู่ร่างกาย',
            'มีแบคทีเรียที่เป็นประโยชน์แบบพึ่งพาอาศัยกัน (Mutualism) เช่น <em>Escherichia coli (E. coli)</em> ช่วยสังเคราะห์ <strong>วิตามิน K</strong> (ช่วยแข็งตัวของเลือด) และ <strong>วิตามิน B12</strong>'
          ]
        }
      ],
      examTip: 'แยกให้ขาด! กลูโคส + กรดอะมิโน + วิตามิน B, C เข้า <strong>หลอดเลือดฝอย (Capillary) → ตับ</strong> | ไขมัน (Chylomicron) + วิตามิน A, D, E, K เข้า <strong>ท่อน้ำเหลืองฝอย (Lacteal)</strong>'
    },
    {
      id: 'disorders',
      number: 6,
      title: 'ฮอร์โมนควบคุมการย่อย และโรคระบบย่อยอาหาร',
      subtitle: 'Gastrin, Secretin, CCK และความผิดปกติที่พบบ่อยในชีวิตประจำวัน',
      duration: '10 นาที',
      image: 'assets/images/accessory-organs.jpg',
      imageCaption: 'การทำงานประสานกันของกระเพาะอาหาร ลำไส้เล็ก ตับอ่อน และถุงน้ำดี ถูกควบคุมด้วยฮอร์โมนและระบบประสาทอัตโนวัติ',
      summary: 'การหลั่งน้ำย่อยไม่ได้เกิดขึ้นตลอดเวลา แต่ถูกควบคุมอย่างแม่นยำด้วยฮอร์โมนจากทางเดินอาหาร 3 ชนิดหลัก เพื่อให้สภาวะ pH และปริมาณเอนไซม์เหมาะสมกับอาหารที่รับประทาน',
      sections: [
        {
          heading: '1. ฮอร์โมนควบคุมระบบย่อยอาหาร 3 ชนิดที่ต้องจำ',
          points: [
            '<strong>แกสทริน (Gastrin):</strong> สร้างจาก G-cells ในกระเพาะอาหาร เมื่อมีอาหารโปรตีนหรือกระเพาะยืดขยาย → กระตุ้นการหลั่งกรด HCl และ Pepsinogen',
            '<strong>ซีครีทิน (Secretin):</strong> สร้างจากผนัง Duodenum เมื่อได้รับไคม์ที่มีสภาพเป็นกรดสูง → กระตุ้นตับอ่อนให้หลั่ง <strong>NaHCO₃</strong> เพื่อสะเทินกรด และยับยั้งการหลั่งกรดในกระเพาะ',
            '<strong>คอเลซิสโทไคนิน (CCK — Cholecystokinin):</strong> สร้างจากผนัง Duodenum เมื่อได้รับอาหารที่มี <strong>ไขมันและกรดอะมิโนสูง</strong> → กระตุ้น <strong>ถุงน้ำดีให้บีบตัวปล่อยน้ำดี</strong> และกระตุ้น <strong>ตับอ่อนให้หลั่งเอนไซม์</strong>'
          ]
        },
        {
          heading: '2. โรคและความผิดปกติของระบบย่อยอาหาร',
          points: [
            '<strong>โรคกรดไหลย้อน (GERD):</strong> หูรูดหลอดอาหารส่วนล่าง (LES) คลายตัวผิดปกติ ทำให้กรดจากกระเพาะไหลย้อนขึ้นไปทำลายเยื่อบุหลอดอาหาร แสบร้อนกลางอก',
            '<strong>แผลในกระเพาะอาหาร (Peptic Ulcer):</strong> เกิดจากเมือกป้องกันลดลง หรือติดเชื้อแบคทีเรีย <em>Helicobacter pylori (H. pylori)</em> รวมถึงการใช้ยาแก้ปวดกลุ่ม NSAIDs',
            '<strong>นิ่วในถุงน้ำดี (Gallstones):</strong> คอเลสเตอรอลในน้ำดีตกผลึกอุดตันท่อน้ำดี ทำให้ย่อยไขมันได้ไม่ดี ปวดท้องขวาบนหลังกินอาหารมัน และอาจเกิดภาวะดีซ่าน (ตัวเหลือง ตาเหลือง)'
          ]
        }
      ],
      examTip: 'สูตรจำฮอร์โมน 3 ตัว: <strong>Gastrin</strong> = กระเพาะสร้าง กระตุ้นกระเพาะ | <strong>Secretin</strong> = เจอกรด สั่งตับอ่อนปล่อยเบส (NaHCO₃) | <strong>CCK</strong> = เจอไขมัน สั่งถุงน้ำดีบีบ + ตับอ่อนปล่อยเอนไซม์'
    }
  ],

  // Interactive Anatomy Explorer pins calibrated to assets/images/digestive-overview.jpg
  anatomyHotspots: [
    {
      id: 'mouth',
      num: 1,
      x: 42,
      y: 24,
      name: 'ช่องปาก (Oral Cavity)',
      type: 'ทางเดินอาหาร',
      pH: '6.5 – 7.0',
      enzymes: 'Salivary amylase (จากต่อมน้ำลาย)',
      role: 'บดเคี้ยวอาหารด้วยฟัน คลุกเคล้าด้วยลิ้น และเริ่มย่อยแป้ง/ไกลโคเจนให้เป็นมอลโทสและเดกซ์ทริน'
    },
    {
      id: 'salivary',
      num: 2,
      x: 49,
      y: 22,
      name: 'ต่อมน้ำลาย (Salivary Glands)',
      type: 'อวัยวะช่วยย่อย',
      pH: '6.5 – 7.0',
      enzymes: 'Salivary amylase + เมือก (Mucin)',
      role: 'มี 3 คู่ (ข้างกกหู ใต้ขากรรไกรล่าง ใต้ลิ้น) ผลิตน้ำลายช่วยหล่อลื่นและย่อยคาร์โบไฮเดรต'
    },
    {
      id: 'esophagus',
      num: 3,
      x: 50,
      y: 41,
      name: 'หลอดอาหาร (Esophagus)',
      type: 'ทางเดินอาหาร',
      pH: '~7.0',
      enzymes: 'ไม่มีการสร้างเอนไซม์',
      role: 'ลำเลียงก้อนอาหาร (Bolus) จากคอหอยลงสู่กระเพาะอาหารด้วยการบีบตัวแบบ Peristalsis'
    },
    {
      id: 'liver',
      num: 4,
      x: 41,
      y: 53,
      name: 'ตับ (Liver)',
      type: 'อวัยวะช่วยย่อย',
      pH: 'น้ำดี pH ~7.8',
      enzymes: 'ไม่มีเอนไซม์ (สร้างเกลือน้ำดี)',
      role: 'สร้างน้ำดี (Bile) ช่วยตีไขมันให้แตกเป็นหยดเล็ก ๆ (Emulsification) กำจัดสารพิษ และเก็บสะสมไกลโคเจน'
    },
    {
      id: 'gallbladder',
      num: 5,
      x: 41,
      y: 58,
      name: 'ถุงน้ำดี (Gallbladder)',
      type: 'อวัยวะช่วยย่อย',
      pH: 'น้ำดี pH ~7.6',
      enzymes: 'ไม่มีเอนไซม์',
      role: 'เก็บสะสมและทำให้น้ำดีเข้มข้น เมื่อได้รับสัญญาณจากฮอร์โมน CCK จะบีบตัวส่งน้ำดีเข้าสู่ Duodenum'
    },
    {
      id: 'stomach',
      num: 6,
      x: 57,
      y: 58,
      name: 'กระเพาะอาหาร (Stomach)',
      type: 'ทางเดินอาหาร',
      pH: '1.5 – 2.5 (กรดสูง)',
      enzymes: 'Pepsin (จาก Pepsinogen), Rennin (ในทารก)',
      role: 'พักอาหาร หลั่งกรด HCl ฆ่าเชื้อโรค และเริ่มย่อยโปรตีนให้เป็นพอลิเพปไทด์สายสั้น'
    },
    {
      id: 'pancreas',
      num: 7,
      x: 48,
      y: 64,
      name: 'ตับอ่อน (Pancreas)',
      type: 'อวัยวะช่วยย่อย',
      pH: '7.5 – 8.0 (NaHCO₃)',
      enzymes: 'Amylase, Lipase, Trypsinogen, Chymotrypsinogen, Procarboxypeptidase',
      role: 'สร้างสารเบส NaHCO₃ สะเทินกรดจากกระเพาะ และสร้างเอนไซม์ย่อยสารอาหารครบทุกหมู่ส่งเข้า Duodenum'
    },
    {
      id: 'small_intestine',
      num: 8,
      x: 50,
      y: 75,
      name: 'ลำไส้เล็ก (Small Intestine)',
      type: 'ทางเดินอาหาร',
      pH: '7.5 – 8.0',
      enzymes: 'Enterokinase, Maltase, Sucrase, Lactase, Aminopeptidase, Dipeptidase',
      role: 'ย่อยสารอาหารทุกหมู่จนสมบูรณ์และดูดซึมสารอาหารมากที่สุดผ่านโครงสร้างวิลลัส (Villus)'
    },
    {
      id: 'large_intestine',
      num: 9,
      x: 63,
      y: 74,
      name: 'ลำไส้ใหญ่ (Large Intestine)',
      type: 'ทางเดินอาหาร',
      pH: '7.0 – 7.5',
      enzymes: 'ไม่มีการย่อยอาหาร',
      role: 'ดูดซึมน้ำและแร่ธาตุกลับสู่ร่างกาย แบคทีเรีย E. coli ช่วยสร้างวิตามิน K และ B12'
    },
    {
      id: 'rectum',
      num: 10,
      x: 50,
      y: 86,
      name: 'ไส้ตรงและทวารหนัก (Rectum & Anus)',
      type: 'ทางเดินอาหาร',
      pH: '~7.0',
      enzymes: 'ไม่มี',
      role: 'พักกากอาหาร (อุจจาระ) ก่อนขับถ่ายออกจากร่างกายผ่านกล้ามเนื้อหูรูดทวารหนัก'
    }
  ],

  // Complete Enzyme Master Table
  enzymes: [
    { name: 'Salivary amylase', source: 'ต่อมน้ำลาย', site: 'ช่องปาก', nutrient: 'คาร์โบไฮเดรต', substrate: 'แป้ง / ไกลโคเจน', product: 'มอลโทส, เดกซ์ทริน', ph: '6.5 – 7.0' },
    { name: 'Pepsin (จาก Pepsinogen)', source: 'Chief cells (กระเพาะ)', site: 'กระเพาะอาหาร', nutrient: 'โปรตีน', substrate: 'โปรตีนสายยาว', product: 'พอลิเพปไทด์สายสั้น', ph: '1.5 – 2.5' },
    { name: 'Pancreatic amylase', source: 'ตับอ่อน', site: 'ลำไส้เล็ก (Duodenum)', nutrient: 'คาร์โบไฮเดรต', substrate: 'แป้ง / เดกซ์ทริน', product: 'มอลโทส', ph: '7.5 – 8.0' },
    { name: 'Trypsin (จาก Trypsinogen)', source: 'ตับอ่อน', site: 'ลำไส้เล็ก (Duodenum)', nutrient: 'โปรตีน', substrate: 'พอลิเพปไทด์', product: 'เพปไทด์สายสั้น + กระตุ้นเอนไซม์อื่น', ph: '7.5 – 8.0' },
    { name: 'Chymotrypsin & Carboxypeptidase', source: 'ตับอ่อน', site: 'ลำไส้เล็ก (Duodenum)', nutrient: 'โปรตีน', substrate: 'พอลิเพปไทด์', product: 'เพปไทด์สั้น / กรดอะมิโน', ph: '7.5 – 8.0' },
    { name: 'Pancreatic lipase', source: 'ตับอ่อน', site: 'ลำไส้เล็ก (Duodenum)', nutrient: 'ไขมัน', substrate: 'ไขมันหยดเล็ก (Emulsified fat)', product: 'กรดไขมัน + กลีเซอรอล', ph: '7.5 – 8.0' },
    { name: 'Enterokinase', source: 'ผนังลำไส้เล็ก', site: 'ลำไส้เล็ก (Duodenum)', nutrient: 'โปรตีน', substrate: 'Trypsinogen (Inactive)', product: 'Trypsin (Active)', ph: '7.5 – 8.0' },
    { name: 'Maltase / Sucrase / Lactase', source: 'ผนังลำไส้เล็ก', site: 'ลำไส้เล็ก', nutrient: 'คาร์โบไฮเดรต', substrate: 'มอลโทส / ซูโครส / แล็กโทส', product: 'กลูโคส, ฟรักโทส, กาแล็กโทส', ph: '7.5 – 8.0' },
    { name: 'Aminopeptidase / Dipeptidase', source: 'ผนังลำไส้เล็ก', site: 'ลำไส้เล็ก', nutrient: 'โปรตีน', substrate: 'เพปไทด์สายสั้น / ไดเพปไทด์', product: 'กรดอะมิโนอิสระ', ph: '7.5 – 8.0' }
  ]
};
