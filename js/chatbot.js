/* =========================================================
   chatbot.js — Floating AI Biology Tutor Chatbot ("พี่ติวเตอร์ BioDigest")
   Calls Netlify AI Gateway (/api/tutor-chat) when online,
   with seamless smart local curriculum Q&A fallback!
   ========================================================= */

window.BioChatbot = (function () {
  const CHAT_LOG_KEY = 'biodigest_chat_logs_v1';

  const QUICK_PROMPTS = [
    'น้ำดีเป็นเอนไซม์ไหม?',
    'สรุปเอนไซม์ทั้งหมด',
    'เปรียบเทียบ Secretin กับ CCK',
    'การดูดซึมที่วิลลัสมีกี่เส้นทาง?',
    'ทำไมกระเพาะอาหารไม่ย่อยตัวเอง?',
    'ตั้งคำถามทายฉัน 1 ข้อ!'
  ];

  let isOpen = false;
  let isSending = false;
  let pendingQuiz = null; // For local fallback quiz mode

  function loadChatLogs() {
    try {
      const raw = localStorage.getItem(CHAT_LOG_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function saveChatLogEntry(question, answer, mode, skipRemoteSync) {
    const studentName = (window.BioStore && window.BioStore.getState().studentName) || 'นักเรียน ม.ปลาย';
    const entry = {
      id: 'chat_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      timestamp: new Date().toISOString(),
      studentName,
      question,
      answer,
      mode: mode || 'kb'
    };
    const logs = loadChatLogs();
    logs.push(entry);
    try {
      localStorage.setItem(CHAT_LOG_KEY, JSON.stringify(logs));
    } catch (e) {}

    // Automatically sync Q&A log to Google Sheets (unless server proxy already logged it)
    if (!skipRemoteSync && window.BioSheetsSync && window.BioSheetsSync.syncChatLog) {
      window.BioSheetsSync.syncChatLog(entry);
    }
    try {
      window.dispatchEvent(new CustomEvent('biodigest:chat-logged', { detail: entry }));
    } catch (e) {}
    return entry;
  }

  function exportChatCsv() {
    const logs = loadChatLogs();
    const esc = (v) => `"${String(v || '').replace(/"/g, '""').replace(/\r?\n/g, ' ')}"`;
    const rows = [
      ['วัน-เวลา', 'ชื่อนักเรียน', 'คำถามของนักเรียน', 'คำตอบของแชทบอท', 'โหมดการตอบ'].map(esc).join(',')
    ];
    logs.forEach(l => {
      const dt = new Date(l.timestamp).toLocaleString('th-TH');
      rows.push([dt, l.studentName, l.question, l.answer, l.mode === 'ai' ? 'AI Tutor' : 'คลังความรู้ในตัว'].map(esc).join(','));
    });
    const bom = '\uFEFF';
    const blob = new Blob([bom + rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `biodigest-chatbot-logs-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }
  let messages = [
    {
      role: 'bot',
      text: 'สวัสดีครับ! พี่คือ **พี่ติวเตอร์ AI** 🤖✨\nถามได้ **ทุกเรื่อง ทุกวิชา** ไม่จำกัดเฉพาะระบบย่อยอาหาร (ชีวะ เคมี ฟิสิกส์ คณิต อังกฤษ การบ้าน ความรู้ทั่วไป หรือแนวข้อสอบ) พิมพ์ถามพี่ได้เลยครับ!'
    }
  ];

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatRichText(text) {
    let html = escapeHtml(text);
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
    html = html.replace(/\n/g, '<br/>');
    return html;
  }

  /* ---------- Smart Local Curriculum Fallback Engine ---------- */
  function answerLocally(userText) {
    const q = userText.toLowerCase().trim();

    // Handle answer to a pending local quiz
    if (pendingQuiz) {
      const letters = ['ก', 'ข', 'ค', 'ง'];
      const mapChoice = { 'ก': 0, '1': 0, 'a': 0, 'ข': 1, '2': 1, 'b': 1, 'ค': 2, '3': 2, 'c': 2, 'ง': 3, '4': 3, 'd': 3 };
      const clean = q.replace(/ข้อ|ตอบ|\./g, '').trim();
      if (clean in mapChoice) {
        const picked = mapChoice[clean];
        const quiz = pendingQuiz;
        pendingQuiz = null;
        if (picked === quiz.answer) {
          return `🎉 **ถูกต้องเก่งมาก!** เฉลยคือ **ข้อ ${letters[quiz.answer]}**\n\n💡 **คำอธิบาย:** ${quiz.explain}\n\nอยากลองอีกข้อไหม? พิมพ์ว่า **"ทายอีกข้อ"** ได้เลย!`;
        } else {
          return `😅 ยังไม่ถูกนะ คำตอบที่ถูกต้องคือ **ข้อ ${letters[quiz.answer]}** (${quiz.options[quiz.answer]})\n\n💡 **คำอธิบาย:** ${quiz.explain}\n\nไม่เป็นไรนะ ลองใหม่ได้ พิมพ์ **"ทายอีกข้อ"** ได้เลย!`;
        }
      }
      pendingQuiz = null;
    }

    // Quiz request
    if (/ทาย|ตั้งคำถาม|ลองสอบ|ข้อสอบสักข้อ|quiz/.test(q)) {
      const allExams = window.BioExamsData || [];
      const pool = allExams.flatMap(ex => ex.questions || []);
      if (pool.length > 0) {
        const pick = pool[Math.floor(Math.random() * pool.length)];
        pendingQuiz = pick;
        const letters = ['ก', 'ข', 'ค', 'ง'];
        const opts = pick.options.map((o, i) => `**${letters[i]}.** ${o}`).join('\n');
        return `🎯 **คำถามท้าประลอง 1 ข้อ!**\n\n${pick.q}\n\n${opts}\n\nพิมพ์ตอบว่า **ก, ข, ค หรือ ง** ได้เลยครับ!`;
      }
    }

    // Curated high-frequency biology Q&A
    if (/น้ำดี|bile|emulsif|ถุงน้ำดี/.test(q)) {
      return `🟢 **เรื่องน้ำดี (Bile) และถุงน้ำดี (Gallbladder):**\n• **น้ำดีไม่มีเอนไซม์!** จึงไม่จัดเป็นการย่อยเชิงเคมี\n• **ตับ (Liver)** เป็นผู้สร้างน้ำดี แล้วส่งไปเก็บและทำให้เข้มข้นที่ **ถุงน้ำดี (Gallbladder)**\n• เกลือน้ำดี (Bile salts) ทำหน้าที่ตีไขมันก้อนใหญ่ให้แตกเป็นหยดเล็ก ๆ เรียกว่า **Emulsification** จัดเป็น **การย่อยเชิงกล** เพื่อเพิ่มพื้นที่ผิวให้เอนไซม์ Lipase ย่อยได้เร็วขึ้น\n• หากตัดถุงน้ำดีออก ยังย่อยไขมันได้บ้างเพราะตับยังสร้างน้ำดีส่งลง Duodenum ได้ แต่ควรเลี่ยงอาหารมันจัดครับ`;
    }

    if (/ไม่ย่อยตัวเอง|กระเพาะ.*ย่อยตัวเอง|mucus|เมือก/.test(q)) {
      return `🛡️ **ทำไมกระเพาะอาหาร (Stomach) ไม่ย่อยตัวเอง?**\n1. **Mucous neck cells** สร้างชั้นเมือก (Mucus) ที่มีสภาพเป็นเบสอ่อนเคลือบผนังกระเพาะไว้\n2. **Chief cells** หลั่งเอนไซม์ในรูปยังไม่ทำงาน (**Pepsinogen**) ก่อน จะเปลี่ยนเป็น **Pepsin** ต่อเมื่อเจอกรด HCl ในช่องกระเพาะแล้วเท่านั้น\n3. เซลล์เยื่อบุผนังกระเพาะมีการแบ่งตัวสร้างใหม่ทดแทนทุก ๆ 3–5 วันครับ`;
    }

    if (/secretin|cck|gastrin|ฮอร์โมน/.test(q)) {
      return `📡 **สรุปฮอร์โมนควบคุมระบบย่อยอาหาร 3 ชนิด:**\n1. **Gastrin (แกสทริน):** สร้างจาก G-cells ในกระเพาะอาหาร → กระตุ้นกระเพาะหลั่งกรด HCl และ Pepsinogen\n2. **Secretin (ซีครีทิน):** สร้างจากผนัง Duodenum เมื่อได้รับไคม์ที่เป็นกรดสูง → กระตุ้นตับอ่อนให้หลั่งเบส **NaHCO₃** มาสะเทินกรด\n3. **CCK (Cholecystokinin):** สร้างจากผนัง Duodenum เมื่อเจอไขมันและโปรตีนสูง → กระตุ้น **ถุงน้ำดีให้บีบตัวปล่อยน้ำดี** และกระตุ้น **ตับอ่อนปล่อยเอนไซม์**`;
    }

    if (/วิลลัส|villus|villi|lacteal|ดูดซึม|hepatic/.test(q)) {
      return `🩸 **การดูดซึมสารอาหารที่วิลลัส (Villus) แบ่งเป็น 2 เส้นทางหลัก:**\n1. **เข้าหลอดเลือดฝอย (Capillaries) → Hepatic portal vein → ตับ:**\n   • น้ำตาลโมเลกุลเดี่ยว (กลูโคส, กาแล็กโทส, ฟรักโทส)\n   • กรดอะมิโน และวิตามินละลายน้ำ (B, C)\n2. **เข้าท่อน้ำเหลืองฝอย (Lacteal) ตรงกลางวิลลัส:**\n   • กรดไขมัน + กลีเซอรอล (รวมตัวหุ้มโปรตีนเป็น **Chylomicron**)\n   • วิตามินละลายในไขมัน (**A, D, E, K**)`;
    }

    if (/enterokinase|trypsin|กระตุ้น/.test(q)) {
      return `🔑 **ลำดับการกระตุ้นเอนไซม์ย่อยโปรตีนในลำไส้เล็ก:**\n1. ผนังลำไส้เล็กส่วนต้น (Duodenum) สร้าง **Enterokinase** (ไม่ได้สร้างจากตับอ่อน!)\n2. **Enterokinase** เปลี่ยน **Trypsinogen → Trypsin**\n3. จากนั้น **Trypsin** จะไปกระตุ้นเอนไซม์ตับอ่อนตัวอื่นต่อ ได้แก่ *Chymotrypsinogen → Chymotrypsin* และ *Procarboxypeptidase → Carboxypeptidase*`;
    }

    if (/สรุปเอนไซม์|เอนไซม์ทั้งหมด|เอนไซม์/.test(q)) {
      const enzymes = (window.BioLessonsData && window.BioLessonsData.enzymes) || [];
      if (enzymes.length) {
        const lines = enzymes.map(e => `• **${e.name}** (${e.site}, pH ${e.ph}): ${e.substrate} → ${e.product}`).join('\n');
        return `🧪 **สรุปเอนไซม์สำคัญทั้งหมดในระบบย่อยอาหาร:**\n${lines}`;
      }
    }

    if (/นม|ท้องเสีย|lactase|แล็กโทส/.test(q)) {
      return `🥛 **ทำไมบางคนดื่มนมแล้วท้องอืด ท้องเสีย?**\nในนมมีน้ำตาล **แล็กโทส (Lactose)** ซึ่งต้องใช้เอนไซม์ **Lactase** จากผนังลำไส้เล็กย่อยเป็นกลูโคส + กาแล็กโทส หากผู้ใหญ่สร้าง Lactase น้อยลง น้ำตาลจะไม่ถูกย่อยและถูกแบคทีเรียในลำไส้ใหญ่หมักจนเกิดแก๊สและท้องเสีย เรียกว่าภาวะ **Lactose intolerance** ครับ`;
    }

    if (/ลำไส้ใหญ่|e\.?\s*coli|วิตามิน\s*k|ท้องผูก/.test(q)) {
      return `💧 **ลำไส้ใหญ่ (Large Intestine):**\n• ไม่มีการย่อยอาหาร แต่ทำหน้าที่หลักคือ **ดูดซึมน้ำ แร่ธาตุ และวิตามิน** กลับสู่ร่างกาย\n• มีแบคทีเรีย **E. coli** อาศัยอยู่แบบพึ่งพาอาศัยกัน (Mutualism) ช่วยสังเคราะห์ **วิตามิน K** (ช่วยการแข็งตัวของเลือด) และ **วิตามิน B12**`;
    }

    if (/ปาก|น้ำลาย|ฟัน|amylase|หลอดอาหาร|peristalsis|epiglottis/.test(q)) {
      return `👄 **ปาก คอหอย และหลอดอาหาร:**\n• **ปาก (pH 6.5–7.0):** ฟันแท้มี 32 ซี่ ต่อมน้ำลาย 3 คู่ (Parotid ใหญ่สุด) หลั่ง **Salivary amylase** ย่อยแป้ง → มอลโทส/เดกซ์ทริน\n• **การกลืน:** ฝาปิดกล่องเสียง (**Epiglottis**) พับปิดหลอดลมกันสำลัก\n• **หลอดอาหาร:** ไม่สร้างเอนไซม์ แต่บีบตัวเป็นคลื่น **Peristalsis** ส่งก้อนอาหาร (Bolus) ลงกระเพาะ`;
    }

    if (/parietal|chief|pepsin|กระเพาะ|hcl|rugae/.test(q)) {
      return `🧪 **กระเพาะอาหาร (Stomach — pH 1.5–2.5):**\n• **Parietal cells:** สร้างกรด HCl (ฆ่าเชื้อโรค + กระตุ้น Pepsinogen) และ Intrinsic factor (ช่วยดูดซึมวิตามิน B12)\n• **Chief cells:** สร้าง **Pepsinogen** → เปลี่ยนเป็น **Pepsin** ย่อยโปรตีนเป็นพอลิเพปไทด์สายสั้น\n• **Mucous neck cells:** สร้างเมือกป้องกันกระเพาะ | **G-cells:** สร้างฮอร์โมน Gastrin`;
    }

    // Generic search across flashcards & anatomy hotspots
    const cards = (window.BioExercisesData && window.BioExercisesData.flashcards) || [];
    const matchedCard = cards.find(c =>
      q.includes(c.front.toLowerCase().split(' (')[0]) ||
      c.front.toLowerCase().includes(q) ||
      c.back.toLowerCase().includes(q)
    );
    if (matchedCard) {
      return `🃏 **${matchedCard.front}** (หมวด${matchedCard.cat}):\n${matchedCard.back}`;
    }

    const hotspots = (window.BioLessonsData && window.BioLessonsData.anatomyHotspots) || [];
    const matchedOrgan = hotspots.find(h =>
      h.name.toLowerCase().includes(q) || q.includes(h.name.split(' (')[0].toLowerCase())
    );
    if (matchedOrgan) {
      return `📍 **${matchedOrgan.name}** (${matchedOrgan.type} • ${matchedOrgan.pH}):\n• **หน้าที่:** ${matchedOrgan.role}\n• **เอนไซม์/สารสำคัญ:** ${matchedOrgan.enzymes}`;
    }

    return `พี่รับทราบคำถามแล้วครับ! ลองพิมพ์คีย์เวิร์ดเจาะจงอีกนิด เช่น:\n• **"สรุปเอนไซม์ทั้งหมด"**\n• **"น้ำดีเป็นเอนไซม์ไหม?"**\n• **"เปรียบเทียบ Secretin กับ CCK"**\n• **"การดูดซึมที่วิลลัส"**\n• **"ทำไมกระเพาะไม่ย่อยตัวเอง?"**\n• หรือพิมพ์ **"ตั้งคำถามทายฉัน 1 ข้อ"** เพื่อฝึกตอบคำถามกับพี่ได้เลยครับ!`;
  }

  /* ---------- Hybrid Send (AI Gateway -> Local Fallback) ---------- */
  async function sendMessage(text) {
    const clean = (text || '').trim();
    if (!clean || isSending) return;

    messages.push({ role: 'user', text: clean });
    isSending = true;
    renderWidget();

    let replyText = '';
    let usedAI = false;
    let savedByServer = false;

    // 1) Try shared Google Apps Script Gemini Proxy first (works on GitHub Pages & all devices for ANY topic!)
    const sheetEndpoint = (window.BioSheetsSync && window.BioSheetsSync.getEndpoint)
      ? window.BioSheetsSync.getEndpoint()
      : '';
    if (sheetEndpoint && (window.location.protocol === 'http:' || window.location.protocol === 'https:')) {
      try {
        const studentName = (window.BioStore && window.BioStore.getState().studentName) || 'นักเรียน ม.ปลาย';
        const historyPayload = messages.slice(0, -1).slice(-8).map(m => ({
          role: m.role === 'user' ? 'user' : 'model',
          text: m.text
        }));
        const res = await fetch(sheetEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            type: 'tutor',
            studentName,
            model: 'gemini-3.8-flash',
            message: clean,
            history: historyPayload
          })
        });
        if (res.ok) {
          const data = await res.json();
          if (data && data.ok && data.reply) {
            replyText = data.reply;
            usedAI = true;
            savedByServer = true;
          }
        }
      } catch (e) {
        // Fall through to Netlify endpoint or local fallback
      }
    }

    // 2) Try Netlify AI Gateway endpoint if still empty
    if (!replyText && (window.location.protocol === 'http:' || window.location.protocol === 'https:')) {
      try {
        const historyPayload = messages.slice(0, -1).slice(-8).map(m => ({
          role: m.role === 'user' ? 'user' : 'model',
          text: m.text
        }));
        const res = await fetch('/api/tutor-chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: clean, history: historyPayload })
        });
        if (res.ok) {
          const data = await res.json();
          if (data && data.reply) {
            replyText = data.reply;
            usedAI = true;
          }
        }
      } catch (e) {
        // Silently fall back to built-in curriculum engine
      }
    }

    if (!replyText) {
      replyText = answerLocally(clean);
    }

    const mode = usedAI ? 'ai' : 'kb';
    messages.push({ role: 'bot', text: replyText, mode });
    saveChatLogEntry(clean, replyText, mode, savedByServer);
    isSending = false;
    renderWidget();
  }

  /* ---------- Widget Rendering ---------- */
  function ensureMount() {
    let root = document.getElementById('bioChatbotRoot');
    if (!root) {
      root = document.createElement('div');
      root.id = 'bioChatbotRoot';
      root.className = 'no-print';
      document.body.appendChild(root);
    }
    return root;
  }

  function renderWidget() {
    const root = ensureMount();

    root.innerHTML = `
      ${isOpen ? `
        <div class="chat-panel" role="dialog" aria-label="แชทบอทพี่ติวเตอร์ BioDigest">
          <div class="chat-header">
            <div style="display:flex; align-items:center; gap:10px;">
              <div class="chat-avatar">🤖</div>
              <div>
                <div style="font-weight:700; font-size:0.98rem; line-height:1.2;">พี่ติวเตอร์ BioDigest</div>
                <div style="font-size:0.75rem; opacity:0.9;">ถาม-ตอบเนื้อหาระบบย่อยอาหาร ม.ปลาย</div>
              </div>
            </div>
            <div style="display:flex; gap:6px;">
              <button class="chat-head-btn" id="chatClearBtn" title="เริ่มคุยใหม่">↺</button>
              <button class="chat-head-btn" id="chatCloseBtn" title="ปิดหน้าต่างแชท">✕</button>
            </div>
          </div>

          <div class="chat-messages" id="chatMessagesBox">
            ${messages.map(m => `
              <div class="chat-bubble ${m.role === 'user' ? 'chat-user' : 'chat-bot'}">
                <div>${formatRichText(m.text)}</div>
              </div>
            `).join('')}
            ${isSending ? `
              <div class="chat-bubble chat-bot">
                <span class="chat-typing">กำลังคิดคำตอบให้แป๊บเดียวนะครับ... ✨</span>
              </div>
            ` : ''}
          </div>

          <div class="chat-quick-row">
            ${QUICK_PROMPTS.map(p => `<button type="button" class="chat-chip" data-qprompt="${escapeHtml(p)}">${escapeHtml(p)}</button>`).join('')}
          </div>

          <form class="chat-input-bar" id="chatForm">
            <input type="text" id="chatInput" class="chat-input" placeholder="พิมพ์คำถามเรื่องระบบย่อยอาหาร..." autocomplete="off" ${isSending ? 'disabled' : ''} />
            <button type="submit" class="btn btn-primary btn-sm" ${isSending ? 'disabled' : ''}>ส่ง</button>
          </form>
        </div>
      ` : ''}

      <button class="chat-fab" id="chatFabBtn" aria-label="เปิดแชทบอทถาม-ตอบ">
        <span style="font-size:1.35rem;">🤖</span>
        <span class="chat-fab-label">${isOpen ? 'ซ่อนแชท' : 'ถามพี่ติวเตอร์ชีวะ'}</span>
      </button>
    `;

    // Annotate Thai pronunciations inside chat messages if enabled
    const box = document.getElementById('chatMessagesBox');
    if (box) {
      if (window.BioPronunciation) window.BioPronunciation.annotateDOM(box);
      box.scrollTop = box.scrollHeight;
    }

    document.getElementById('chatFabBtn').onclick = () => {
      isOpen = !isOpen;
      renderWidget();
      if (isOpen) {
        const inp = document.getElementById('chatInput');
        if (inp) inp.focus();
      }
    };

    const closeBtn = document.getElementById('chatCloseBtn');
    if (closeBtn) closeBtn.onclick = () => { isOpen = false; renderWidget(); };

    const clearBtn = document.getElementById('chatClearBtn');
    if (clearBtn) {
      clearBtn.onclick = () => {
        pendingQuiz = null;
        messages = [messages[0]];
        renderWidget();
      };
    }

    root.querySelectorAll('[data-qprompt]').forEach(btn => {
      btn.onclick = () => sendMessage(btn.dataset.qprompt);
    });

    const form = document.getElementById('chatForm');
    if (form) {
      form.onsubmit = (e) => {
        e.preventDefault();
        const inp = document.getElementById('chatInput');
        if (inp && inp.value.trim()) {
          sendMessage(inp.value);
        }
      };
    }
  }

  function init() {
    renderWidget();
  }

  return {
    init,
    sendMessage,
    getLogs: loadChatLogs,
    exportCsv: exportChatCsv
  };
})();
