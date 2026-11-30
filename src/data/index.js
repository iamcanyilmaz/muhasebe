import m1 from './m1.js';
import m2 from './m2.js';
import m3 from './m3.js';
import m4 from './m4.js';
import SEED from './seed.js';
import DAYS from './days.js';

export const EXAM_DATE = '2026-12-05';
export const COURSE = { code: 'MUH103U', name: 'Genel Muhasebe I' };
export const META = {
  courseCode: 'MUH103U',
  courseName: 'Genel Muhasebe I',
  examType: 'Ara Sınav (Ünite 1-4)',
  questionCount: 20,
  durationMinutes: 30,
  wrongPenaltyRatio: 0.25,
  passScore: 35,
  targetScore: 75,
};

export { DAYS };
export const UNITS = [m1, m2, m3, m4];
export const CORE_UNITS = [1, 2, 3, 4];

export const TOPICS = {};
export const NOTES = [];
export const TERMS = [];
export const QS = [];
export const LISTS = [];

// Dışarıdan içe aktarılan sorular (Ayarlar → JSON içe aktar)
export const CUSTOM_KEY = 'muh-custom-qs';
function loadCustom() {
  try {
    const raw = localStorage.getItem(CUSTOM_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

for (const u of UNITS) {
  u.topics.forEach((t) => {
    TOPICS[t.id] = { ...t, unit: u.id };
    t.notes.forEach((text, i) => NOTES.push({ id: `n:${t.id}:${i}`, topic: t.id, unit: u.id, text }));
  });
  u.terms.forEach(([topic, term, def, hot], i) =>
    TERMS.push({ id: `t:${u.id}:${i}`, kind: 'term', topic, unit: u.id, term, def, hot: !!hot }),
  );
  (u.concepts || []).forEach(([term, def, scenario], i) =>
    TERMS.push({ id: `k:${i}`, kind: 'term', topic: 'm1-kavram', unit: 1, term, def, scenario, concept: true, hot: true }),
  );
  (u.lists || []).forEach((l, i) => LISTS.push({ id: `l:${u.id}:${i}`, kind: 'list', unit: u.id, ...l }));
}

function pushQ(q, id, unit) {
  QS.push({
    id,
    kind: 'q',
    topic: TOPICS[q.t] ? q.t : guessTopic(unit),
    unit,
    q: q.q,
    o: q.o,
    a: q.a ?? 0,
    e: q.e,
    trap: q.trap || '',
    w: q.w ?? 3,
    d: q.d || '',
    pattern: q.pattern || '',
    ns: !!q.ns,
    hot: (q.w ?? 3) >= 5,
    custom: !!q.custom,
  });
}
function guessTopic(unit) {
  return Object.values(TOPICS).find((t) => t.unit === unit)?.id;
}

SEED.forEach((q) => pushQ(q, q.id, q.unit));
for (const u of UNITS) u.qs.forEach((q, i) => pushQ(q, `q:${u.id}:${i}`, u.id));

// schema.json biçimindeki soruyu iç biçime çevir
export function fromSchema(s) {
  return {
    id: String(s.id),
    unit: Number(s.unit),
    t: s.topicId || matchTopic(Number(s.unit), s.topic),
    q: s.stem,
    o: s.options,
    a: s.correctIndex,
    e: s.explanation,
    trap: s.trapNote,
    w: s.frequencyWeight,
    d: s.difficulty,
    pattern: s.pattern,
    custom: true,
  };
}
function matchTopic(unit, name = '') {
  const n = name.toLocaleLowerCase('tr');
  const ts = Object.values(TOPICS).filter((t) => t.unit === unit);
  const hit = ts.find((t) => n && (n.includes(t.title.toLocaleLowerCase('tr').split(' ')[0]) || t.title.toLocaleLowerCase('tr').includes(n.split(' ')[0])));
  return (hit || ts[0])?.id;
}
const existing = new Set(QS.map((q) => q.id));
loadCustom().forEach((s) => {
  if (!s || existing.has(String(s.id))) return;
  const q = fromSchema(s);
  if (q.unit >= 1 && q.unit <= 4 && Array.isArray(q.o) && q.o.length === 5) {
    pushQ(q, q.id, q.unit);
    existing.add(q.id);
  }
});

// Flash kartlar
export const CARDS = [
  ...TERMS,
  ...LISTS.map((l) => ({ id: l.id, kind: 'list', topic: l.topic, unit: l.unit, term: l.title, items: l.items, hint: l.hint, hot: (TOPICS[l.topic]?.hot ?? 0) >= 4 })),
];

export const ITEMS_BY_ID = {};
[...CARDS, ...QS].forEach((it) => (ITEMS_BY_ID[it.id] = it));

export const CONCEPTS = m1.concepts.map(([term, def, scenario]) => ({ term, def, scenario }));
export const ACCOUNTS = m3.accounts.map(([code, name, group, normalBalance, isRegulator]) => ({ code, name, group, normalBalance, isRegulator }));
export const PROCESS = m4.process;
export const GROUPS = {
  DONEN_VARLIK: 'Dönen Varlık',
  DURAN_VARLIK: 'Duran Varlık',
  KVYK: 'Kısa Vadeli Y.K.',
  UVYK: 'Uzun Vadeli Y.K.',
  OZKAYNAK: 'Özkaynak',
  GELIR_GIDER: 'Gelir / Gider',
};

export const GLOSSARY = {};
TERMS.forEach((t) => {
  const key = norm(t.term);
  if (!GLOSSARY[key]) GLOSSARY[key] = t;
  const short = key.split(' (')[0];
  if (!GLOSSARY[short]) GLOSSARY[short] = t;
});

export function norm(s) {
  return s.toLocaleLowerCase('tr').replace(/[^\p{L}\p{N} ()/]/gu, '').trim();
}

export function unitOf(id) {
  return UNITS.find((u) => u.id === id);
}

export const TOTALS = {
  topics: Object.keys(TOPICS).length,
  notes: NOTES.length,
  cards: CARDS.length,
  qs: QS.length,
};
