/* =========================================================
   store.js — Persistent Learning Progress & Mastery Engine
   Tracks every exercise, worksheet, and exam attempt in localStorage
   ========================================================= */

window.BioStore = (function () {
  const STORAGE_KEY = 'biodigest_hs_progress_v1';

  const TOPICS = [
    { id: 'overview', name: 'ภาพรวม & ทางเดินอาหาร', icon: '🗺️', color: '#0f766e' },
    { id: 'mouth', name: 'ปาก คอหอย และหลอดอาหาร', icon: '👄', color: '#0284c7' },
    { id: 'stomach', name: 'กระเพาะอาหาร & การย่อยโปรตีน', icon: '🧪', color: '#ea580c' },
    { id: 'small_intestine', name: 'ลำไส้เล็ก ตับ และตับอ่อน', icon: '🔬', color: '#7c3aed' },
    { id: 'absorption', name: 'การดูดซึมที่วิลลัส & ลำไส้ใหญ่', icon: '🩸', color: '#059669' },
    { id: 'disorders', name: 'ฮอร์โมนควบคุม & โรคระบบย่อย', icon: '🩺', color: '#db2777' }
  ];

  const RANKS = [
    { minXp: 0, level: 1, title: 'นักสำรวจชีววิทยา' },
    { minXp: 150, level: 2, title: 'ผู้ฝึกหัดกายวิภาค' },
    { minXp: 350, level: 3, title: 'นักวิเคราะห์เอนไซม์' },
    { minXp: 650, level: 4, title: 'ผู้เชี่ยวชาญทางเดินอาหาร' },
    { minXp: 1000, level: 5, title: 'นักชีววิทยาระดับเซียน' },
    { minXp: 1500, level: 6, title: 'ปรมาจารย์ A-Level ชีวะ' }
  ];

  const BADGES = [
    { id: 'first_lesson', icon: '📖', title: 'ก้าวแรกสู่วิชาชีวะ', desc: 'เรียนจบบทเรียนอย่างน้อย 1 บท', check: s => s.completedLessons.length >= 1 },
    { id: 'all_lessons', icon: '🎓', title: 'พิชิตเนื้อหาครบ 6 บท', desc: 'เรียนจบครบทุกบทเรียน', check: s => s.completedLessons.length >= 6 },
    { id: 'first_exercise', icon: '🧩', title: 'นักฝึกฝนตัวจริง', desc: 'ทำแบบฝึกหัดครบ 1 ชุด', check: s => s.attempts.some(a => a.category === 'exercise') },
    { id: 'exercise_master', icon: '⚡', title: 'ฝึกฝนรอบด้าน', desc: 'ทำแบบฝึกหัดสะสม 5 ครั้งขึ้นไป', check: s => s.attempts.filter(a => a.category === 'exercise').length >= 5 },
    { id: 'worksheet_done', icon: '📝', title: 'มือโปรใบงาน', desc: 'ส่งใบงานออนไลน์อย่างน้อย 2 ชุด', check: s => Object.keys(s.completedWorksheets).length >= 2 },
    { id: 'exam_pass', icon: '🎯', title: 'สอบผ่านระดับแรก', desc: 'ทำข้อสอบได้คะแนน 70% ขึ้นไป', check: s => s.attempts.some(a => a.category === 'exam' && a.percent >= 70) },
    { id: 'alevel_ready', icon: '🏆', title: 'พร้อมลุย A-Level', desc: 'ผ่านข้อสอบระดับ 4 (A-Level) ≥ 75%', check: s => s.attempts.some(a => a.category === 'exam' && a.itemId === 'tier4' && a.percent >= 75) },
    { id: 'perfect_score', icon: '💯', title: 'คะแนนเต็ม 100%', desc: 'ทำแบบฝึก ใบงาน หรือข้อสอบได้ 100%', check: s => s.attempts.some(a => a.percent === 100) }
  ];

  function createDefaultState() {
    return {
      studentName: 'นักเรียน ม.ปลาย',
      avatar: '🎓',
      xp: 0,
      completedLessons: [],
      masteredFlashcards: [],
      completedWorksheets: {}, // wsId -> bestPercent
      examBestScores: {}, // tierId -> bestPercent
      topicStats: {}, // topicId -> { correct, total }
      attempts: [] // { id, timestamp, category: 'exercise'|'worksheet'|'exam', subType, itemId, title, score, total, percent, xpEarned, topicBreakdown }
    };
  }

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(createDefaultState(), parsed);
    } catch (e) {
      return createDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Could not save progress to localStorage', e);
    }
  }

  function getState() {
    return state;
  }

  function setProfile(name, avatar) {
    state.studentName = (name || '').trim() || 'นักเรียน ม.ปลาย';
    if (avatar) state.avatar = avatar;
    saveState();
  }

  function completeLesson(lessonId) {
    if (!state.completedLessons.includes(lessonId)) {
      state.completedLessons.push(lessonId);
      state.xp += 35;
      // Add baseline topic mastery boost for studying the lesson
      if (!state.topicStats[lessonId]) {
        state.topicStats[lessonId] = { correct: 0, total: 0 };
      }
      saveState();
      if (window.BioSheetsSync) {
        const t = TOPICS.find(x => x.id === lessonId);
        window.BioSheetsSync.syncLesson(lessonId, t ? t.name : lessonId, state.studentName);
      }
      return true;
    }
    return false;
  }

  function toggleFlashcardMastered(cardId, isMastered) {
    const idx = state.masteredFlashcards.indexOf(cardId);
    if (isMastered && idx === -1) {
      state.masteredFlashcards.push(cardId);
      state.xp += 5;
      saveState();
      return true;
    } else if (!isMastered && idx !== -1) {
      state.masteredFlashcards.splice(idx, 1);
      saveState();
    }
    return false;
  }

  function recordAttempt({ category, subType, itemId, title, score, total, topicResults }) {
    const percent = total > 0 ? Math.round((score / total) * 100) : 0;
    const baseXp = category === 'exam' ? 60 : category === 'worksheet' ? 50 : 30;
    const xpEarned = Math.max(10, Math.round((baseXp * percent) / 100));

    // Find previous attempt on same itemId to compute improvement delta
    const prevSame = [...state.attempts].reverse().find(a => a.category === category && a.itemId === itemId);
    const delta = prevSame ? percent - prevSame.percent : null;

    const entry = {
      id: 'att_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      timestamp: new Date().toISOString(),
      category, // 'exercise' | 'worksheet' | 'exam'
      subType: subType || category,
      itemId,
      title,
      score,
      total,
      percent,
      delta,
      xpEarned
    };

    state.attempts.push(entry);
    state.xp += xpEarned;

    if (category === 'worksheet') {
      const prev = state.completedWorksheets[itemId] || 0;
      state.completedWorksheets[itemId] = Math.max(prev, percent);
    }

    if (category === 'exam') {
      const prev = state.examBestScores[itemId] || 0;
      state.examBestScores[itemId] = Math.max(prev, percent);
    }

    // Update topic-level accuracy stats
    if (topicResults && typeof topicResults === 'object') {
      Object.keys(topicResults).forEach(tid => {
        if (!state.topicStats[tid]) {
          state.topicStats[tid] = { correct: 0, total: 0 };
        }
        state.topicStats[tid].correct += topicResults[tid].correct || 0;
        state.topicStats[tid].total += topicResults[tid].total || 0;
      });
    }

    saveState();
    if (window.BioSheetsSync) {
      window.BioSheetsSync.syncAttempt(entry, state.studentName, getOverallMastery());
    }
    return entry;
  }

  function getRankInfo() {
    let current = RANKS[0];
    let next = RANKS[1] || null;
    for (let i = 0; i < RANKS.length; i++) {
      if (state.xp >= RANKS[i].minXp) {
        current = RANKS[i];
        next = RANKS[i + 1] || null;
      }
    }
    const progressPct = next
      ? Math.min(100, Math.round(((state.xp - current.minXp) / (next.minXp - current.minXp)) * 100))
      : 100;
    return { current, next, progressPct };
  }

  function getTopicMastery(topicId) {
    const lessonDone = state.completedLessons.includes(topicId) ? 25 : 0;
    const stat = state.topicStats[topicId];
    if (!stat || stat.total === 0) {
      return lessonDone;
    }
    const acc = (stat.correct / stat.total) * 75;
    return Math.min(100, Math.round(lessonDone + acc));
  }

  function getOverallMastery() {
    const sum = TOPICS.reduce((acc, t) => acc + getTopicMastery(t.id), 0);
    return Math.round(sum / TOPICS.length);
  }

  function getUnlockedBadges() {
    return BADGES.map(b => ({
      ...b,
      unlocked: b.check(state)
    }));
  }

  function getWeakestTopic() {
    let weakest = TOPICS[0];
    let minScore = 101;
    TOPICS.forEach(t => {
      const m = getTopicMastery(t.id);
      if (m < minScore) {
        minScore = m;
        weakest = t;
      }
    });
    return { topic: weakest, mastery: minScore };
  }

  function exportJSON() {
    return JSON.stringify(state, null, 2);
  }

  function importJSON(jsonText) {
    const parsed = JSON.parse(jsonText);
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.attempts)) {
      throw new Error('รูปแบบไฟล์ไม่ถูกต้อง');
    }
    state = Object.assign(createDefaultState(), parsed);
    saveState();
  }

  function resetAll() {
    state = createDefaultState();
    saveState();
  }

  return {
    TOPICS,
    BADGES,
    getState,
    setProfile,
    completeLesson,
    toggleFlashcardMastered,
    recordAttempt,
    getRankInfo,
    getTopicMastery,
    getOverallMastery,
    getUnlockedBadges,
    getWeakestTopic,
    exportJSON,
    importJSON,
    resetAll
  };
})();
