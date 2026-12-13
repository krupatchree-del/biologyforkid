/* =========================================================
   pronunciation.js — Automatic Thai Pronunciation Annotator
   Adds Thai phonetic reading in parentheses for English biology terms
   across Lessons, Exam Guide, Exercises, Worksheets, Exams & Simulator
   ========================================================= */

window.BioPronunciation = (function () {
  const STORAGE_KEY = 'biodigest_pron_enabled_v1';

  // Longest / multi-word terms first (also sorted dynamically below)
  const DICT = [
    ['Lower esophageal sphincter', 'โล-เวอร์ อี-ซอ-ฟา-เจียล สฟิงก์-เตอร์'],
    ['Secondary active transport', 'เซก-คัน-ดา-รี แอ็ก-ทีฟ ทรานส์-พอร์ต'],
    ['Mechanical digestion', 'เม-แคน-นิ-คัล ได-เจส-ชัน'],
    ['Chemical digestion', 'เคม-มิ-คัล ได-เจส-ชัน'],
    ['Facilitated diffusion', 'ฟา-ซิ-ลิ-เท-เท็ด ดิฟ-ฟิว-ชัน'],
    ['Proton Pump Inhibitor', 'โพร-ตอน ปั๊ม อิน-ฮิ-บิ-เตอร์'],
    ['Procarboxypeptidase', 'โพร-คาร์-บอก-ซี-เปป-ทิ-เดส'],
    ['Hepatic portal vein', 'เฮ-พา-ติก พอร์-ทัล เวน'],
    ['Helicobacter pylori', 'เฮ-ลิ-โค-แบก-เตอร์ ไพ-โล-ไร'],
    ['Chymotrypsinogen', 'ไค-โม-ทริป-ซิ-โน-เจน'],
    ['Pancreatic amylase', 'แพน-ครี-แอ-ติก แอ-มิ-เลส'],
    ['Pancreatic lipase', 'แพน-ครี-แอ-ติก ไล-เปส'],
    ['Mucous neck cells', 'มิว-คัส เน็ก เซลส์'],
    ['Common bile duct', 'คอม-มอน ไบล์ ดักต์'],
    ['Lactose intolerance', 'แล็ก-โทส อิน-ทอ-เลอ-แรนซ์'],
    ['Negative feedback', 'เน-กะ-ทีฟ ฟีด-แบ็ก'],
    ['Salivary amylase', 'แซ-ลิ-วา-รี แอ-มิ-เลส'],
    ['Salivary glands', 'แซ-ลิ-วา-รี แกลนดส์'],
    ['Cardiac sphincter', 'คาร์-ดิ-แอ็ก สฟิงก์-เตอร์'],
    ['Pyloric sphincter', 'ไพ-ลอ-ริก สฟิงก์-เตอร์'],
    ['Alimentary Canal', 'แอล-ลิ-เมน-ทา-รี คะ-แนล'],
    ['Accessory organs', 'แอ็ก-เซส-ซอ-รี ออร์-แกนส์'],
    ['Escherichia coli', 'เอส-เชอ-ริ-เคีย โค-ไล'],
    ['Carboxypeptidase', 'คาร์-บอก-ซี-เปป-ทิ-เดส'],
    ['Intrinsic factor', 'อิน-ทริน-ซิก แฟก-เตอร์'],
    ['Exocrine pancreas', 'เอกซ์-โซ-คริน แพน-ครี-อัส'],
    ['Small Intestine', 'สมอลล์ อิน-เทส-ทีน'],
    ['Large Intestine', 'ลาร์จ อิน-เทส-ทีน'],
    ['Cholecystokinin', 'โค-ลี-ซิส-โท-ไค-นิน'],
    ['Aminopeptidase', 'อะ-มิ-โน-เปป-ทิ-เดส'],
    ['Emulsification', 'อี-มัล-ซิ-ฟิ-เค-ชัน'],
    ['Emulsified fat', 'อี-มัล-ซิ-ไฟด์ แฟต'],
    ['Monosaccharides', 'มอ-โน-แซก-คา-ไรด์ส'],
    ['Villous atrophy', 'วิล-ลัส แอ-โทร-ฟี'],
    ['Gastric glands', 'แกส-ตริก แกลนดส์'],
    ['Parietal cells', 'พา-ริ-เอ-ทัล เซลส์'],
    ['Submandibular', 'ซับ-แมน-ดิบ-บิว-ลาร์'],
    ['Autodigestion', 'ออ-โต-ได-เจส-ชัน'],
    ['Malabsorption', 'แมล-แอบ-ซอร์ป-ชัน'],
    ['Celiac disease', 'ซี-ลิ-แอ็ก ดิ-ซีส'],
    ['Prostaglandins', 'โพรส-ตา-แกลน-ดินส์'],
    ['Chymotrypsin', 'ไค-โม-ทริป-ซิน'],
    ['Enterokinase', 'เอน-เทอ-โร-ไค-เนส'],
    ['Segmentation', 'เซก-เมน-เท-ชัน'],
    ['Trypsinogen', 'ทริป-ซิ-โน-เจน'],
    ['Dipeptidase', 'ได-เปป-ทิ-เดส'],
    ['Chylomicron', 'ไค-โล-ไม-ครอน'],
    ['Microvillus', 'ไม-โคร-วิล-ลัส'],
    ['Microvilli', 'ไม-โคร-วิล-ไล'],
    ['Peristalsis', 'เพอ-ริส-ตัล-ซิส'],
    ['Pepsinogen', 'เปป-ซิ-โน-เจน'],
    ['Gallbladder', 'กอลล์-แบลด-เดอร์'],
    ['Brush border', 'บรัช บอร์-เดอร์'],
    ['Oral Cavity', 'ออ-รัล แค-วิ-ที'],
    ['Chief cells', 'ชีฟ เซลส์'],
    ['Mucous cells', 'มิว-คัส เซลส์'],
    ['Thoracic duct', 'ทอ-รา-ซิก ดักต์'],
    ['Peptic ulcer', 'เปป-ติก อัล-เซอร์'],
    ['Active Recall', 'แอ็ก-ทีฟ รี-คอล'],
    ['Exopeptidase', 'เอกซ์-โซ-เปป-ทิ-เดส'],
    ['Phagocytosis', 'ฟา-โก-ไซ-โท-ซิส'],
    ['Ileocecal valve', 'ไอ-ลี-โอ-ซี-คัล แวลฟ์'],
    ['Amino acids', 'อะ-มิ-โน แอ-ซิดส์'],
    ['Fatty acids', 'แฟต-ตี แอ-ซิดส์'],
    ['Bile salts', 'ไบล์ ซอลต์ส'],
    ['Sublingual', 'ซับ-ลิง-กวล'],
    ['Epiglottis', 'อี-พิ-กลอต-ทิส'],
    ['Hydrolysis', 'ไฮ-โดร-ไล-ซิส'],
    ['Capillaries', 'แคป-พิล-ลา-รีส์'],
    ['Gallstones', 'กอลล์-สโตนส์'],
    ['Prorennin', 'โพร-เรน-นิน'],
    ['Esophagus', 'อี-ซอ-ฟา-กัส'],
    ['Mutualism', 'มิว-ชัว-ลิ-ซึม'],
    ['Bilirubin', 'บิ-ลิ-รู-บิน'],
    ['Hemoglobin', 'ฮี-โม-โกล-บิน'],
    ['Omeprazole', 'โอ-เม-พรา-โซล'],
    ['Adrenaline', 'อะ-ดรี-นา-ลีน'],
    ['Duodenum', 'ดู-โอ-ดี-นัม'],
    ['Pancreas', 'แพน-ครี-อัส'],
    ['Premolars', 'พรี-โม-ลาร์ส'],
    ['Incisors', 'อิน-ไซ-เซอร์ส'],
    ['Denature', 'ดี-เน-เจอร์'],
    ['Secretin', 'ซี-ครี-ทิน'],
    ['Appendix', 'แอพ-เพน-ดิกซ์'],
    ['Glycogen', 'ไกล-โค-เจน'],
    ['Glycerol', 'กลี-เซอ-รอล'],
    ['Glucagon', 'กลู-คา-กอน'],
    ['Oxytocin', 'ออก-ซี-โท-ซิน'],
    ['Proteases', 'โพร-ที-เอ-เซส'],
    ['Pinocytosis', 'พิ-โน-ไซ-โท-ซิส'],
    ['H. pylori', 'เอช ไพ-โล-ไร'],
    ['E. coli', 'อี โค-ไล'],
    ['GI Tract', 'จี-ไอ แทร็กต์'],
    ['G-cells', 'จี-เซลส์'],
    ['A-Level', 'เอ-เลเวล'],
    ['Stomach', 'สตัม-มัก'],
    ['Pharynx', 'ฟา-ริงซ์'],
    ['Parotid', 'พา-รอ-ติด'],
    ['Canines', 'เค-ไนน์ส'],
    ['Jejunum', 'เจ-จู-นัม'],
    ['Trypsin', 'ทริป-ซิน'],
    ['Maltase', 'มอล-เทส'],
    ['Sucrase', 'ซู-เครส'],
    ['Lactase', 'แล็ก-เทส'],
    ['Amylase', 'แอ-มิ-เลส'],
    ['Lacteal', 'แล็ก-เทียล'],
    ['Gastrin', 'แกส-ทริน'],
    ['Zymogen', 'ไซ-โม-เจน'],
    ['Digestion', 'ได-เจส-ชัน'],
    ['Albumin', 'อัล-บู-มิน'],
    ['Insulin', 'อิน-ซู-ลิน'],
    ['Osmosis', 'ออส-โม-ซิส'],
    ['Galactose', 'กา-แล็ก-โทส'],
    ['Fructose', 'ฟรัก-โทส'],
    ['Glucose', 'กลู-โคส'],
    ['Maltose', 'มอล-โทส'],
    ['Sucrose', 'ซู-โครส'],
    ['Lactose', 'แล็ก-โทส'],
    ['Molars', 'โม-ลาร์ส'],
    ['Pepsin', 'เปป-ซิน'],
    ['Rennin', 'เรน-นิน'],
    ['Lipase', 'ไล-เปส'],
    ['Villus', 'วิล-ลัส'],
    ['Villi', 'วิล-ไล'],
    ['Rectum', 'เรก-ตัม'],
    ['Enzyme', 'เอน-ไซม์'],
    ['NSAIDs', 'เอ็น-เสดส์'],
    ['Bolus', 'โบ-ลัส'],
    ['Chyme', 'ไคม์'],
    ['Rugae', 'รู-แก'],
    ['Ileum', 'ไอ-เลียม'],
    ['Liver', 'ลิฟ-เวอร์'],
    ['Cecum', 'ซี-กัม'],
    ['Colon', 'โค-ลอน'],
    ['Mucus', 'มิว-คัส'],
    ['Mucin', 'มิว-ซิน'],
    ['Feces', 'ฟี-ซีส'],
    ['Teeth', 'ทีธ'],
    ['Anus', 'เอ-นัส'],
    ['Bile', 'ไบล์'],
    ['GERD', 'เกิร์ด'],
    ['CCK', 'ซี-ซี-เค'],
    ['LES', 'แอล-อี-เอส'],
    ['HCl', 'เอช-ซี-แอล']
  ];

  // Sort longest term first so compound phrases always win
  DICT.sort((a, b) => b[0].length - a[0].length);

  const lookup = {};
  DICT.forEach(([term, pron]) => {
    lookup[term.toLowerCase()] = pron;
  });

  function escapeRegex(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  // Match English terms cleanly (avoiding matching inside longer English words)
  const PATTERN = new RegExp(
    '(?<![A-Za-z])(' + DICT.map(([t]) => escapeRegex(t)).join('|') + ')(?![A-Za-z])',
    'gi'
  );

  let enabled = loadEnabled();

  function loadEnabled() {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      return v === null ? true : v === 'true';
    } catch (e) {
      return true;
    }
  }

  function isEnabled() {
    return enabled;
  }

  function setEnabled(val) {
    enabled = !!val;
    try {
      localStorage.setItem(STORAGE_KEY, String(enabled));
    } catch (e) {}
  }

  function annotateText(text) {
    if (!text || !/[A-Za-z]/.test(text)) return text;
    return text.replace(PATTERN, (match, p1, offset, fullStr) => {
      const pron = lookup[match.toLowerCase()];
      if (!pron) return match;
      // Avoid adding duplicate reading if already followed by "(" with Thai text
      const after = fullStr.slice(offset + match.length);
      if (/^\s*\(\s*[\u0E00-\u0E7F]/.test(after)) {
        return match;
      }
      return `${match} (${pron})`;
    });
  }

  function annotateDOM(rootEl) {
    if (!enabled || !rootEl) return;

    const walker = document.createTreeWalker(
      rootEl,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode: function (node) {
          if (!node.nodeValue || !/[A-Za-z]/.test(node.nodeValue)) {
            return NodeFilter.FILTER_REJECT;
          }
          const parent = node.parentElement;
          if (!parent) return NodeFilter.FILTER_REJECT;
          const tag = parent.tagName;
          if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA' || tag === 'INPUT' || tag === 'CODE') {
            return NodeFilter.FILTER_REJECT;
          }
          if (parent.closest && (parent.closest('svg') || parent.closest('.no-pron'))) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      }
    );

    const nodes = [];
    let current;
    while ((current = walker.nextNode())) {
      nodes.push(current);
    }

    nodes.forEach(node => {
      const orig = node.nodeValue;
      const updated = annotateText(orig);
      if (updated !== orig) {
        node.nodeValue = updated;
      }
    });
  }

  return {
    isEnabled,
    setEnabled,
    annotateText,
    annotateDOM
  };
})();
