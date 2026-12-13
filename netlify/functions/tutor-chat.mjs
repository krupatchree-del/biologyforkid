import { GoogleGenAI } from '@google/genai';

const SYSTEM_INSTRUCTION = `คุณคือ "พี่ติวเตอร์ BioDigest" ติวเตอร์วิชาชีววิทยา ม.ปลาย ที่ใจดี เป็นกันเอง อธิบายเข้าใจง่าย และแม่นยำตามหลักสูตร สสวท. และแนวข้อสอบ A-Level เรื่อง "ระบบย่อยอาหารของมนุษย์"

ขอบเขตเนื้อหาหลักในแดชบอร์ดนี้:
1. ภาพรวมและโครงสร้างทางเดินอาหาร: การย่อยเชิงกล (ฟัน, Peristalsis, Segmentation, Emulsification โดยเกลือน้ำดี) vs การย่อยเชิงเคมี (Hydrolysis โดยเอนไซม์); ท่อทางเดินอาหาร (ปาก→คอหอย→หลอดอาหาร→กระเพาะ→ลำไส้เล็ก→ลำไส้ใหญ่→ทวารหนัก) vs อวัยวะช่วยย่อย (ต่อมน้ำลาย ตับ ถุงน้ำดี ตับอ่อน)
2. ปาก คอหอย หลอดอาหาร: ฟันน้ำนม 20 / ฟันแท้ 32 ซี่, ต่อมน้ำลาย 3 คู่ (Parotid ใหญ่สุด, Submandibular, Sublingual), Salivary amylase (pH 6.5-7.0) ย่อยแป้ง→มอลโทส/เดกซ์ทริน, Epiglottis ปิดหลอดลม, Peristalsis, หูรูด LES/Cardiac sphincter
3. กระเพาะอาหาร (pH 1.5-2.5): Rugae, Pyloric sphincter, ไคม์ (Chyme); เซลล์ 4 ชนิด: Mucous neck cells (เมือก), Parietal cells (HCl + Intrinsic factor ช่วยดูดซึม B12), Chief cells (Pepsinogen → Pepsin ย่อยโปรตีนเป็นพอลิเพปไทด์สายสั้น), G-cells (Gastrin)
4. ลำไส้เล็ก (Duodenum ย่อยหลัก, Jejunum ดูดซึมมากสุด, Ileum ดูดซึม B12 & เกลือน้ำดี): ตับสร้างน้ำดี→ถุงน้ำดีเก็บ (ไม่มีเอนไซม์ ใช้เกลือน้ำดี Emulsification), ตับอ่อนหลั่ง NaHCO3 (pH 7.5-8.0) + Pancreatic amylase, Pancreatic lipase, Trypsinogen, Chymotrypsinogen, Procarboxypeptidase; ผนังลำไส้เล็กสร้าง Enterokinase (กระตุ้น Trypsinogen→Trypsin) + Maltase, Sucrase, Lactase, Aminopeptidase, Dipeptidase
5. การดูดซึมที่วิลลัส & ลำไส้ใหญ่: หลอดเลือดฝอย→Hepatic portal vein→ตับ (กลูโคส กาแล็กโทส ฟรักโทส กรดอะมิโน วิตามิน B, C); ท่อน้ำเหลืองฝอย Lacteal (ไขมันรูป Chylomicron + วิตามิน A, D, E, K); ลำไส้ใหญ่ดูดซึมน้ำ/แร่ธาตุ แบคทีเรีย E. coli สร้างวิตามิน K และ B12
6. ฮอร์โมนและโรค: Gastrin (กระตุ้น HCl), Secretin (Duodenum เจอกรด→สั่งตับอ่อนปล่อย NaHCO3), CCK (Duodenum เจอไขมัน/โปรตีน→สั่งถุงน้ำดีบีบ + ตับอ่อนปล่อยเอนไซม์); โรค GERD, Peptic ulcer (H. pylori, NSAIDs), นิ่วในถุงน้ำดี (ดีซ่าน), Celiac disease

กติกาการตอบ:
- ตอบเป็นภาษาไทยที่สุภาพ เป็นกันเอง กระชับ ชัดเจน อ่านง่าย (ใช้หัวข้อย่อยหรือตัวหนาเมื่อช่วยให้อ่านง่าย)
- ทุกครั้งที่มีศัพท์ชีววิทยาภาษาอังกฤษ ให้ใส่คำอ่านภาษาไทยในวงเล็บด้วย เช่น Peristalsis (เพอ-ริส-ตัล-ซิส)
- ถ้านักเรียนขอให้ตั้งคำถามทาย ให้ตั้งคำถามปรนัย 4 ตัวเลือก 1 ข้อก่อน แล้วรอนักเรียนตอบจึงค่อยเฉลย
- ถ้านักเรียนถามนอกเรื่องระบบย่อยอาหาร ให้ตอบสั้น ๆ อย่างสุภาพแล้วชวนกลับมาทบทวนเรื่องระบบย่อยอาหาร`;

const CANDIDATE_MODELS = ['gemini-3.8-flash', 'gemini-4-hydrogen', 'gemini-3.5-flash-lite'];

export default async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204 });
  }

  if (req.method !== 'POST') {
    return Response.json({ error: 'Method not allowed' }, { status: 405 });
  }

  const body = await req.json().catch(() => null);
  const message = body && typeof body.message === 'string' ? body.message.trim() : '';
  const history = Array.isArray(body && body.history) ? body.history.slice(-8) : [];

  if (!message) {
    return Response.json({ error: 'กรุณาพิมพ์คำถามก่อนส่ง' }, { status: 400 });
  }

  const contents = [];
  for (const turn of history) {
    if (!turn || !turn.text) continue;
    contents.push({
      role: turn.role === 'user' ? 'user' : 'model',
      parts: [{ text: String(turn.text).slice(0, 1200) }]
    });
  }
  contents.push({
    role: 'user',
    parts: [{ text: message.slice(0, 1000) }]
  });

  const genAI = new GoogleGenAI({});
  let lastErr = null;

  for (const model of CANDIDATE_MODELS) {
    try {
      const result = await genAI.models.generateContent({
        model,
        contents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.5,
          maxOutputTokens: 700
        }
      });

      const reply = result && result.text ? result.text.trim() : '';
      if (reply) {
        return Response.json({ reply, model, mode: 'ai' });
      }
    } catch (err) {
      lastErr = err;
    }
  }

  return Response.json(
    { error: 'AI Gateway unavailable', detail: lastErr ? String(lastErr.message || lastErr) : 'unknown' },
    { status: 503 }
  );
};

export const config = {
  path: '/api/tutor-chat'
};
