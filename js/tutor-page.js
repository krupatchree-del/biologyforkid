/* =========================================================
   tutor-page.js — Dedicated Full-Page AI Tutor ("🧑‍🏫 AI Tutor")
   Uses Google Gemini Free-Tier Models via user's API Key stored
   privately in localStorage (NEVER hardcoded in public GitHub).
   Supports Q&A on ALL subjects and logs conversations automatically.
   ========================================================= */

window.BioTutorPage = (function () {
  const KEY_STORAGE = 'biodigest_gemini_api_key_v1';
  const MODEL_STORAGE = 'biodigest_gemini_model_v1';
  const MODELS = [
    { id: 'gemini-3.8-flash', label: 'Gemini 3.8 Flash (แนะนำ — รุ่นล่าสุด)' },
    { id: 'gemini-4-hydrogen', label: 'Gemini 4 Hydrogen (รุ่นใหม่ล่าสุด)' },
    { id: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash-Lite (เร็วมาก)' }
  ];

  const SUBJECT_CHIPS = [
    { icon: '🧬', label: 'ชีววิทยา: อธิบายระบบย่อยอาหารแบบเข้าใจง่าย', prompt: 'ช่วยอธิบายกระบวนการย่อยอาหารของมนุษย์ตั้งแต่ปากถึงทวารหนักแบบเข้าใจง่ายสำหรับนักเรียน ม.ปลาย พร้อมคำอ่านภาษาไทยของศัพท์อังกฤษ' },
    { icon: '⚗️', label: 'เคมี: สรุปกรด-เบสและค่า pH', prompt: 'ช่วยสรุปเรื่องกรด-เบสและค่า pH ระดับ ม.ปลาย แบบสั้น ๆ เข้าใจง่าย พร้อมตัวอย่างในร่างกายมนุษย์' },
    { icon: '📐', label: 'คณิตศาสตร์: ติวเทคนิคทำโจทย์', prompt: 'ช่วยแนะนำเทคนิคการอ่านโจทย์และฝึกทำข้อสอบคณิตศาสตร์ ม.ปลาย ให้ได้คะแนนดี' },
    { icon: '🔭', label: 'ฟิสิกส์: สรุปกฎของนิวตัน', prompt: 'ช่วยสรุปกฎการเคลื่อนที่ของนิวตันทั้ง 3 ข้อ พร้อมตัวอย่างในชีวิตประจำวันแบบจำง่าย' },
    { icon: '🇬🇧', label: 'ภาษาอังกฤษ: ทริกจำศัพท์ & Reading', prompt: 'ช่วยแนะนำเทคนิคการอ่าน Reading ข้อสอบ A-Level ภาษาอังกฤษให้เร็วและแม่นยำ' },
    { icon: '🎯', label: 'ตั้งข้อสอบทายฉัน 1 ข้อ', prompt: 'ช่วยตั้งข้อสอบปรนัย 4 ตัวเลือกวิชาชีววิทยา ม.ปลาย 1 ข้อ เพื่อทดสอบความรู้ฉันหน่อย อย่าเพิ่งเฉลยนะ รอฉันตอบก่อน!' }
  ];

  const SYSTEM_PROMPT = `คุณคือ "AI Tutor ประจำแดชบอร์ด BioDigest ม.ปลาย" ติวเตอร์อัจฉริยะที่ใจดี อธิบายเก่ง ชัดเจน และแม่นยำ สามารถสอนและตอบคำถามได้ครบทุกวิชาและทุกเรื่องสำหรับนักเรียนมัธยมศึกษาตอนปลาย (ชีววิทยา เคมี ฟิสิกส์ คณิตศาสตร์ ภาษาอังกฤษ สังคม ภาษาไทย การวางแผนอ่านหนังสือ และแนะแนวสอบเข้ามหาวิทยาลัย A-Level/TCAS)

กติกาการตอบ:
- ตอบเป็นภาษาไทยที่สุภาพ เป็นกันเอง เข้าใจง่าย มีโครงสร้างชัดเจน (ใช้หัวข้อและตัวหนาช่วยให้อ่านง่าย)
- เมื่อมีคำศัพท์ภาษาอังกฤษสำคัญ ให้ใส่คำอ่านภาษาไทยในวงเล็บช่วยให้นักเรียนออกเสียงได้
- หากนักเรียนขอให้ตั้งคำถามทดสอบ ให้ตั้งโจทย์ 4 ตัวเลือกก่อนแล้วรอนักเรียนตอบจึงค่อยเฉลยพร้อมคำอธิบายละเอียด`;

  let messages = [
    {
      role: 'model',
      text: 'สวัสดีครับ! ยินดีต้อนรับสู่หน้า **🧑‍🏫 AI Tutor (ถาม-ตอบทุกเรื่อง)** ✨\n\nที่นี่ขับเคลื่อนด้วย **Google Gemini รุ่นฟรีล่าสุด** สามารถถามได้ **ทุกวิชา ทุกเรื่อง** ไม่ว่าจะเป็นชีววิทยา เคมี ฟิสิกส์ คณิตศาสตร์ ภาษาอังกฤษ การบ้าน หรือติวสอบ A-Level!\n\n👉 ใส่ Google API Key ในช่องด้านบน 1 ครั้ง (เก็บไว้อย่างปลอดภัยเฉพาะในเครื่องคุณ) แล้วเริ่มถามได้เลยครับ!'
    }
  ];
  let sending = false;

  function getApiKey() {
    try { return (localStorage.getItem(KEY_STORAGE) || '').trim(); } catch (e) { return ''; }
  }

  function setApiKey(k) {
    try {
      const clean = (k || '').trim();
      if (clean) localStorage.setItem(KEY_STORAGE, clean);
      else localStorage.removeItem(KEY_STORAGE);
    } catch (e) {}
  }

  function getSelectedModel() {
    try {
      const saved = localStorage.getItem(MODEL_STORAGE);
      if (saved && MODELS.some(m => m.id === saved)) return saved;
      return MODELS[0].id;
    } catch (e) {
      return MODELS[0].id;
    }
  }

  function setSelectedModel(m) {
    try { localStorage.setItem(MODEL_STORAGE, m); } catch (e) {}
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatMd(text) {
    let html = escapeHtml(text);
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
    html = html.replace(/`([^`]+)`/g, '<code style="background:var(--surface-alt); padding:1px 5px; border-radius:5px;">$1</code>');
    html = html.replace(/\n/g, '<br/>');
    return html;
  }

  async function callGemini(apiKey, modelId, history, userMsg) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelId)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const contents = [];
    history.slice(-10).forEach(m => {
      contents.push({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }]
      });
    });
    contents.push({ role: 'user', parts: [{ text: userMsg }] });

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents,
        generationConfig: { temperature: 0.65, maxOutputTokens: 1200 }
      })
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const msg = (data && data.error && data.error.message) ? data.error.message : `HTTP ${res.status}`;
      throw new Error(msg);
    }

    const parts = data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts;
    const text = Array.isArray(parts) ? parts.map(p => p.text || '').join('').trim() : '';
    if (!text) throw new Error('ไม่ได้รับข้อความตอบกลับจากโมเดล');
    return text;
  }

  async function sendQuestion(containerEl, text, showToast) {
    const clean = (text || '').trim();
    if (!clean || sending) return;

    const apiKey = getApiKey();
    if (!apiKey) {
      if (showToast) showToast('🔑 กรุณาวาง Google API Key และกด "บันทึก Key" ด้านบนก่อนเริ่มใช้งานครับ');
      const inp = containerEl.querySelector('#tutorApiKeyInput');
      if (inp) inp.focus();
      return;
    }

    const historySnapshot = messages.slice();
    messages.push({ role: 'user', text: clean });
    sending = true;
    renderInto(containerEl, showToast);

    const primaryModel = getSelectedModel();
    const tryOrder = [primaryModel, ...MODELS.map(m => m.id).filter(id => id !== primaryModel)];

    let reply = '';
    let usedModel = primaryModel;
    let lastError = null;

    for (const mId of tryOrder) {
      try {
        reply = await callGemini(apiKey, mId, historySnapshot, clean);
        usedModel = mId;
        break;
      } catch (err) {
        lastError = err;
      }
    }

    if (!reply) {
      reply = `⚠️ **ไม่สามารถเชื่อมต่อ Google Gemini API ได้**\nรายละเอียด: \`${lastError ? lastError.message : 'ไม่ทราบสาเหตุ'}\`\n\n💡 **ข้อแนะนำ:**\n• ตรวจสอบว่า API Key ที่วางเป็น **Gemini API Key จาก Google AI Studio (https://aistudio.google.com/apikey)** (ปกติจะขึ้นต้นด้วย \`AIza...\`) และยังไม่หมดโควตา\n• หากใช้ Key จาก Google Cloud/Vertex หรือ Key อื่นที่ไม่ได้เปิด Generative Language API อาจต้องสร้างคีย์ฟรีใหม่ที่ Google AI Studio ครับ`;
    } else {
      // Save Q&A into persistent chat logs + Google Sheet
      const studentName = (window.BioStore && window.BioStore.getState().studentName) || 'นักเรียน ม.ปลาย';
      const entry = {
        id: 'tutor_' + Date.now(),
        timestamp: new Date().toISOString(),
        studentName,
        question: `[AI Tutor] ${clean}`,
        answer: reply,
        mode: 'ai'
      };
      try {
        const raw = localStorage.getItem('biodigest_chat_logs_v1');
        const arr = raw ? JSON.parse(raw) : [];
        arr.push(entry);
        localStorage.setItem('biodigest_chat_logs_v1', JSON.stringify(arr));
      } catch (e) {}
      if (window.BioSheetsSync && window.BioSheetsSync.syncChatLog) {
        window.BioSheetsSync.syncChatLog(entry);
      }
      if (window.BioLogger) {
        window.BioLogger.log('AI_TUTOR_ASK', clean.slice(0, 100), `model=${usedModel}`, true);
      }
    }

    messages.push({ role: 'model', text: reply, model: usedModel });
    sending = false;
    renderInto(containerEl, showToast);
  }

  function renderInto(containerEl, showToast) {
    const savedKey = getApiKey();
    const curModel = getSelectedModel();
    const hasKey = savedKey.length > 10;

    containerEl.innerHTML = `
      <!-- API Key & Model Config Card -->
      <div class="card" style="margin-bottom:18px; border-color:${hasKey ? 'var(--success)' : 'var(--accent)'};">
        <div class="card-header" style="margin-bottom:10px;">
          <div>
            <span class="badge ${hasKey ? 'badge-green' : 'badge-orange'}">
              ${hasKey ? '✅ เชื่อมต่อ Google Gemini API Key แล้ว (เก็บปลอดภัยเฉพาะในเครื่องนี้)' : '🔑 ตั้งค่า Google API Key เพื่อเริ่มใช้งาน AI Tutor'}
            </span>
            <h3 class="card-title" style="margin-top:6px;">⚙️ ตั้งค่า Google Gemini (โมเดลฟรีล่าสุด)</h3>
          </div>
          <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener" class="btn btn-outline btn-sm">🔑 รับ/เช็กคีย์ฟรีที่ AI Studio</a>
        </div>

        <div style="display:grid; grid-template-columns:1fr 240px auto; gap:10px; align-items:center;" class="tutor-config-grid">
          <input type="password" id="tutorApiKeyInput" class="text-input"
            value="${escapeHtml(savedKey)}"
            placeholder="วาง Google API Key ของคุณที่นี่ (เก็บเฉพาะในเบราว์เซอร์ ไม่เผยแพร่บน GitHub)" />
          <select id="tutorModelSelect" class="ws-select">
            ${MODELS.map(m => `<option value="${m.id}" ${curModel === m.id ? 'selected' : ''}>${m.label}</option>`).join('')}
          </select>
          <div style="display:flex; gap:6px;">
            <button class="btn btn-primary btn-sm" id="tutorSaveKeyBtn">💾 บันทึก Key</button>
            ${hasKey ? `<button class="btn btn-secondary btn-sm" id="tutorClearKeyBtn" title="ลบ Key ออกจากเครื่องนี้">🗑️</button>` : ''}
          </div>
        </div>
        <p style="font-size:0.8rem; color:var(--text-light); margin-top:8px;">
          🔒 <strong>ความปลอดภัย:</strong> API Key จะถูกเก็บไว้ใน <code>localStorage</code> บนเครื่องของคุณเท่านั้น เพื่อไม่ให้คีย์ถูกเผยแพร่บน GitHub สาธารณะและป้องกัน Google ระงับคีย์อัตโนมัติ
        </p>
      </div>

      <!-- Full-Page Tutor Chat Workspace -->
      <div class="card" style="display:flex; flex-direction:column; gap:14px;">
        <div class="card-header" style="margin-bottom:0;">
          <h3 class="card-title">🧑‍🏫 ห้องติวส่วนตัว AI Tutor — ถามได้ทุกเรื่อง ทุกวิชา!</h3>
          <button class="btn btn-secondary btn-sm" id="tutorResetChatBtn">↺ เริ่มบทสนทนาใหม่</button>
        </div>

        <!-- Subject Quick Chips -->
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          ${SUBJECT_CHIPS.map((c, i) => `
            <button type="button" class="chat-chip" data-tchip="${i}" style="padding:6px 12px; font-size:0.82rem;">
              ${c.icon} ${escapeHtml(c.label)}
            </button>
          `).join('')}
        </div>

        <!-- Messages Container -->
        <div id="tutorMessagesBox" style="min-height:340px; max-height:480px; overflow-y:auto; padding:16px; border-radius:16px; background:var(--surface-alt); border:1px solid var(--border); display:flex; flex-direction:column; gap:12px;">
          ${messages.map(m => `
            <div class="chat-bubble ${m.role === 'user' ? 'chat-user' : 'chat-bot'}" style="max-width:90%;">
              <div>${formatMd(m.text)}</div>
              ${m.model ? `<div style="font-size:0.72rem; color:var(--text-light); margin-top:6px;">✨ ตอบโดย ${escapeHtml(m.model)}</div>` : ''}
            </div>
          `).join('')}
          ${sending ? `
            <div class="chat-bubble chat-bot">
              <span class="chat-typing">🧑‍🏫 AI Tutor กำลังคิดคำตอบให้อย่างละเอียด... ✨</span>
            </div>
          ` : ''}
        </div>

        <!-- Input Bar -->
        <form id="tutorChatForm" style="display:flex; gap:10px; align-items:center;">
          <input type="text" id="tutorPromptInput" class="text-input" style="flex:1;"
            placeholder="พิมพ์คำถามได้ทุกเรื่อง เช่น ชีวะ เคมี ฟิสิกส์ คณิต อังกฤษ หรือวางโจทย์ที่สงสัย..."
            autocomplete="off" ${sending ? 'disabled' : ''} />
          <button type="submit" class="btn btn-primary" ${sending ? 'disabled' : ''}>ส่งคำถาม →</button>
        </form>
      </div>
    `;

    const msgBox = containerEl.querySelector('#tutorMessagesBox');
    if (msgBox) {
      if (window.BioPronunciation) window.BioPronunciation.annotateDOM(msgBox);
      msgBox.scrollTop = msgBox.scrollHeight;
    }

    containerEl.querySelector('#tutorSaveKeyBtn').onclick = () => {
      const k = containerEl.querySelector('#tutorApiKeyInput').value;
      const m = containerEl.querySelector('#tutorModelSelect').value;
      setApiKey(k);
      setSelectedModel(m);
      if (showToast) showToast(k.trim() ? '✅ บันทึก Google API Key เรียบร้อย! เริ่มถาม AI Tutor ได้เลย' : 'ลบ API Key แล้ว');
      renderInto(containerEl, showToast);
    };

    const clearKeyBtn = containerEl.querySelector('#tutorClearKeyBtn');
    if (clearKeyBtn) {
      clearKeyBtn.onclick = () => {
        setApiKey('');
        if (showToast) showToast('🗑️ ลบ API Key ออกจากเครื่องนี้แล้ว');
        renderInto(containerEl, showToast);
      };
    }

    containerEl.querySelector('#tutorModelSelect').onchange = (e) => {
      setSelectedModel(e.target.value);
      if (showToast) showToast(`✨ เปลี่ยนโมเดลเป็น ${e.target.value}`);
    };

    containerEl.querySelector('#tutorResetChatBtn').onclick = () => {
      messages = [messages[0]];
      renderInto(containerEl, showToast);
    };

    containerEl.querySelectorAll('[data-tchip]').forEach(btn => {
      btn.onclick = () => {
        const chip = SUBJECT_CHIPS[Number(btn.dataset.tchip)];
        if (chip) sendQuestion(containerEl, chip.prompt, showToast);
      };
    });

    containerEl.querySelector('#tutorChatForm').onsubmit = (e) => {
      e.preventDefault();
      const inp = containerEl.querySelector('#tutorPromptInput');
      if (inp && inp.value.trim()) {
        sendQuestion(containerEl, inp.value, showToast);
      }
    };
  }

  return { renderInto };
})();
