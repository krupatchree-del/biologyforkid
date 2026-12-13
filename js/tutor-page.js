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
      text: 'สวัสดีครับ! ยินดีต้อนรับสู่หน้า **🧑‍🏫 AI Tutor (ถาม-ตอบทุกเรื่อง)** ✨\n\nขับเคลื่อนด้วย **Google Gemini รุ่นล่าสุด** นักเรียนทุกคนสามารถพิมพ์ถามได้ทันที **ทุกวิชา ทุกเรื่อง** (ชีววิทยา เคมี ฟิสิกส์ คณิตศาสตร์ ภาษาอังกฤษ การบ้าน หรือติวสอบ A-Level) โดยไม่ต้องกรอก API Key เองเลยครับ!'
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

  async function callViaAppsScript(modelId, history, userMsg) {
    const endpoint = window.BioSheetsSync && window.BioSheetsSync.getEndpoint
      ? window.BioSheetsSync.getEndpoint()
      : '';
    if (!endpoint) throw new Error('ไม่พบลิงก์ Google Apps Script');
    const studentName = (window.BioStore && window.BioStore.getState().studentName) || 'นักเรียน ม.ปลาย';
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        type: 'tutor',
        studentName,
        model: modelId,
        message: userMsg,
        history: history.slice(-8).map(m => ({ role: m.role === 'user' ? 'user' : 'model', text: m.text }))
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok || !data.reply) {
      throw new Error((data && data.error) ? data.error : `HTTP ${res.status}`);
    }
    return { reply: data.reply, model: data.model || modelId, savedByServer: true };
  }

  async function sendQuestion(containerEl, text, showToast) {
    const clean = (text || '').trim();
    if (!clean || sending) return;

    const apiKey = getApiKey();
    const historySnapshot = messages.slice();
    messages.push({ role: 'user', text: clean });
    sending = true;
    renderInto(containerEl, showToast);

    const primaryModel = getSelectedModel();
    let reply = '';
    let usedModel = primaryModel;
    let savedByServer = false;
    let lastError = null;

    // 1) Try shared secure Google Apps Script Proxy first (so ALL students on any device can ask without a key!)
    if (!apiKey) {
      try {
        const serverRes = await callViaAppsScript(primaryModel, historySnapshot, clean);
        reply = serverRes.reply;
        usedModel = serverRes.model;
        savedByServer = true;
      } catch (err) {
        lastError = err;
      }
    } else {
      // 2) If user explicitly set a personal browser API Key, call Gemini directly
      const tryOrder = [primaryModel, ...MODELS.map(m => m.id).filter(id => id !== primaryModel)];
      for (const mId of tryOrder) {
        try {
          reply = await callGemini(apiKey, mId, historySnapshot, clean);
          usedModel = mId;
          break;
        } catch (err) {
          lastError = err;
        }
      }
    }

    if (!reply) {
      reply = `⚠️ **ยังไม่สามารถเชื่อมต่อ AI Tutor ได้**\nรายละเอียด: \`${lastError ? lastError.message : 'ไม่ทราบสาเหตุ'}\`\n\n💡 **สำหรับผู้ดูแล/คุณครู (เพื่อให้ทุกคนใช้งานได้ทันทีไม่ต้องใส่ Key):**\n• นำโค้ดล่าสุดจาก \`google-apps-script/Code.gs\` ไปวางใน Apps Script แล้วใส่ \`GEMINI_API_KEY\` ที่บรรทัดที่ 13 จากนั้นกด **Deploy → Manage deployments → New version** ครับ`;
    } else {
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
      if (!savedByServer && window.BioSheetsSync && window.BioSheetsSync.syncChatLog) {
        window.BioSheetsSync.syncChatLog(entry);
      }
      if (window.BioLogger) {
        window.BioLogger.log('AI_TUTOR_ASK', clean.slice(0, 100), `model=${usedModel}`, true);
      }
      try {
        window.dispatchEvent(new CustomEvent('biodigest:chat-logged', { detail: entry }));
      } catch (e) {}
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
      <!-- Optional Advanced Settings (Collapsed by default since Shared Server Mode works for everyone!) -->
      <details class="card" style="margin-bottom:16px; padding:14px 18px;">
        <summary style="cursor:pointer; font-weight:600; color:var(--primary); display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px;">
          <span>⚙️ ตั้งค่าโมเดล / API Key ส่วนตัว (นักเรียนทั่วไปไม่ต้องตั้งค่า ใช้งานได้ทันที!)</span>
          <span class="badge ${hasKey ? 'badge-indigo' : 'badge-green'}">
            ${hasKey ? '🔑 ใช้ Key ส่วนตัวในเครื่องนี้' : '🌐 โหมดใช้งานร่วมกัน (ผ่าน Google Apps Script)'}
          </span>
        </summary>
        <div style="margin-top:12px;">
          <div style="display:grid; grid-template-columns:1fr 240px auto; gap:10px; align-items:center;" class="tutor-config-grid">
            <input type="password" id="tutorApiKeyInput" class="text-input"
              value="${escapeHtml(savedKey)}"
              placeholder="(ไม่บังคับ) วาง API Key ส่วนตัวหากต้องการใช้แยกต่างหาก" />
            <select id="tutorModelSelect" class="ws-select">
              ${MODELS.map(m => `<option value="${m.id}" ${curModel === m.id ? 'selected' : ''}>${m.label}</option>`).join('')}
            </select>
            <div style="display:flex; gap:6px;">
              <button class="btn btn-primary btn-sm" id="tutorSaveKeyBtn">💾 บันทึก</button>
              ${hasKey ? `<button class="btn btn-secondary btn-sm" id="tutorClearKeyBtn" title="กลับไปใช้โหมดร่วมกัน">🗑️</button>` : ''}
            </div>
          </div>
          <p style="font-size:0.8rem; color:var(--text-light); margin-top:8px;">
            🔒 ระบบใช้ Google Apps Script เป็นตัวกลางเชื่อม Gemini API อย่างปลอดภัย เพื่อให้นักเรียนทุกคนบนทุกเครื่องถามได้ทันทีโดยไม่ต้องกรอก Key และไม่เปิดเผย Key บน GitHub
          </p>
        </div>
      </details>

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
