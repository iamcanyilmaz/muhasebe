import { useEffect, useState } from 'react';
import { Icon, Hot, Ring, Bar, Rich, TermSheet, ConfirmSheet } from './components.jsx';
import { UNITS, TOPICS, QS, TOTALS, DAYS, META, CUSTOM_KEY, unitOf } from './data/index.js';
import { DRILLS } from './Drills.jsx';
import {
  useStore, unitMastery, topicMastery, overallMastery, streak, daysLeft, dueItems, today, markRead, setSetting, resetAll, markDay, exportBackup, importBackup,
} from './lib/store.js';

// Bugünün önerilen günü: sınava 4+ gün → Gün 1 … sınav günü → Gün 5
export function suggestedDay(dl) {
  return Math.min(5, Math.max(1, 5 - Math.max(0, dl)));
}

function greet(h) {
  if (h < 5) return 'İyi geceler';
  if (h < 12) return 'Günaydın';
  if (h < 18) return 'Merhaba';
  return 'İyi akşamlar';
}

export function Home({ go }) {
  const s = useStore();
  const dl = daysLeft(s);
  const sd = suggestedDay(dl);
  const dueQ = dueItems(s, { kinds: ['q'] }).length;
  const wrong = Object.keys(s.wrong).length;
  const pool = new Set([...dueItems(s, { kinds: ['q'] }).map((x) => x.id), ...Object.keys(s.wrong)]).size;
  const td = s.days[today()] || { a: 0, c: 0, cards: 0, units: {}, review: false, p: 0 };
  const hour = new Date().getHours();
  const nightish = hour >= 21 || hour < 4;
  const om = overallMastery(s);
  const last = s.exams[0];

  return (
    <div className="page">
      <div className="home-head">
        <div>
          <div className="eyebrow">{META.courseCode} · {META.courseName}</div>
          <h1 className="serif h1">{greet(hour)}, {s.settings.name}</h1>
        </div>
        <button className="icon-btn" onClick={() => go('settings')} aria-label="Ayarlar"><Icon n="gear" /></button>
      </div>

      <div className="hero">
        <div>
          <div className="hero-num serif">{dl > 0 ? dl : dl === 0 ? 'Bugün' : '—'}</div>
          <div className="hero-sub">{dl > 0 ? 'gün kaldı · Ara sınav 5-6 Aralık' : dl === 0 ? 'Sınav günü. Başarılar!' : 'Ara sınav geçti'}</div>
          {last && <div className="hero-sub">Son deneme: <b>{last.score ?? '—'}</b> puan</div>}
        </div>
        <Ring value={om} size={76} />
      </div>

      {pool > 0 && (
        <button className="due-card" onClick={() => go('drill', { ids: [...new Set([...dueItems(s, { kinds: ['q'] }).map((x) => x.id), ...Object.keys(s.wrong)])], n: 30, title: 'Tekrar havuzu' })}>
          <Icon n="alert" size={22} />
          <div>
            <b>Bugün tekrar etmen gereken {pool} soru var</b>
            <span>Her soru art arda 2 doğru ile havuzdan çıkar</span>
          </div>
          <Icon n="chev" />
        </button>
      )}

      <div className="section-title">5 günlük plan</div>
      <div className="days-strip">
        {DAYS.map((d) => {
          const done = !!s.doneDays?.[d.day];
          return (
            <button key={d.day} className={`day-pill ${d.day === sd ? 'cur' : ''} ${done ? 'done' : ''}`} onClick={() => go('day', { day: d.day })}>
              <span className="dp-n">{done ? '✓' : d.day}</span>
              <span className="dp-t">{d.unit ? `Ünite ${d.unit}` : 'Tekrar'}</span>
            </button>
          );
        })}
      </div>
      <button className="card plan today-card" onClick={() => go('day', { day: sd })}>
        <div className="plan-head">
          <span className="pill dark">Bugün · Gün {sd}</span>
          <span className="muted small">~{DAYS[sd - 1].estimatedMinutes} dk</span>
        </div>
        <div className="today-t serif">{DAYS[sd - 1].title}</div>
        <ul className="obj">{DAYS[sd - 1].objectives.slice(0, 3).map((o) => <li key={o}>{o}</li>)}</ul>
        <span className="link">Güne başla →</span>
      </button>

      <div className="actions">
        <button className="action a1" onClick={() => go('quick')}>
          <Icon n="bolt" size={26} />
          <b>Yolda</b>
          <span>5 dk · not + soru + kart</span>
        </button>
        <button className={`action a2 ${nightish ? 'glow' : ''}`} onClick={() => go('review')}>
          <Icon n="moon" size={26} />
          <b>Yatmadan önce</b>
          <span>{dueQ + dueItems(s, { kinds: ['term', 'list'] }).length > 0 ? `${dueQ + dueItems(s, { kinds: ['term', 'list'] }).length} tekrar bekliyor` : 'Günün tekrarı'}</span>
        </button>
        <button className="action a3" onClick={() => go('exam')}>
          <Icon n="exam" size={26} />
          <b>Vize simülatörü</b>
          <span>20 soru · 30 dk</span>
        </button>
        <button className="action a4" onClick={() => go('tab', { tab: 'practice' })}>
          <Icon n="calc" size={26} />
          <b>Pratik</b>
          <span>T-cetveli, sermaye, sınıflandırma</span>
        </button>
      </div>

      <div className="stats">
        <div><b>{streak(s)}</b><span>gün seri</span></div>
        <div><b>{td.a + (td.p || 0)}</b><span>bugün çözülen</span></div>
        <div><b>{td.a ? Math.round((td.c / td.a) * 100) : 0}%</b><span>isabet</span></div>
        <button onClick={() => go('wrong')}><b className={wrong ? 'red' : ''}>{wrong}</b><span>yanlış havuzu</span></button>
      </div>

      <div className="section-title">Üniteler</div>
      <div className="card list">
        {UNITS.map((u) => (
          <button key={u.id} className="row tap" onClick={() => go('unit', { id: u.id })}>
            <div className="row-main">
              <div className="row-t">{u.id}. {u.title}</div>
              <Bar value={unitMastery(s, u.id)} />
            </div>
            <div className="row-pct">%{Math.round(unitMastery(s, u.id) * 100)}</div>
          </button>
        ))}
      </div>
      <p className="foot-note">{TOTALS.notes} kısa not · {TOTALS.cards} kart · {TOTALS.qs} soru · 6 sonsuz alıştırma. Ders notun olmadığı için içerik AÖF kitabının ünite başlıklarına göre hazırlandı; sık çıkan konular 🔥 ile işaretli.</p>
    </div>
  );
}

// ---------- Gün ----------
export function DayView({ day, go, back }) {
  const s = useStore();
  const d = DAYS[day - 1];
  const u = d.unit ? unitOf(d.unit) : null;
  const drill = DRILLS.find((x) => x.id === d.drillType);
  const done = !!s.doneDays?.[day];
  return (
    <div className="page">
      <button className="back" onClick={back}><Icon n="back" size={20} /> Geri</button>
      <div className="eyebrow">Gün {d.day} · ~{d.estimatedMinutes} dk</div>
      <h1 className="serif h1">{d.title}</h1>
      <div className="card mini">
        <div className="label">Bugünün hedefleri</div>
        <ul className="obj">{d.objectives.map((o) => <li key={o}>{o}</li>)}</ul>
      </div>
      {d.examTips.map((t) => <div key={t} className="trap"><b>💡 Sınav ipucu</b> {t}</div>)}

      <div className="section-title">Adımlar</div>
      <div className="card list steps">
        {u && (
          <button className="row tap" onClick={() => go('unit', { id: u.id })}>
            <span className="step-n">1</span>
            <div className="row-main"><div className="row-t">Özetleri oku</div><div className="row-s">{u.topics.length} konu · anahtar kelimelere dokun</div></div>
            <Icon n="chev" />
          </button>
        )}
        {u && (
          <button className="row tap" onClick={() => go('cards', { units: [u.id], title: `Ünite ${u.id} kartları` })}>
            <span className="step-n">2</span>
            <div className="row-main"><div className="row-t">{d.day === 1 ? '12 temel kavram + kartlar' : 'Flash kartlar'}</div><div className="row-s">Bilemediğin kart birkaç dakika sonra geri gelir</div></div>
            <Icon n="chev" />
          </button>
        )}
        {drill && drill.id !== 'full_mock_exam' && (
          <button className="row tap" onClick={() => go('practice', { id: drill.id })}>
            <span className="step-n">3</span>
            <div className="row-main"><div className="row-t">{drill.title}</div><div className="row-s">{drill.sub}</div></div>
            <Icon n="chev" />
          </button>
        )}
        {d.day === 2 && (
          <button className="row tap" onClick={() => go('practice', { id: 'capital' })}>
            <span className="step-n">3b</span>
            <div className="row-main"><div className="row-t">Sermaye & denklik üreticisi</div><div className="row-s">Sonsuz pratik, her seferinde yeni sayılar</div></div>
            <Icon n="chev" />
          </button>
        )}
        {d.day === 3 && (
          <button className="row tap" onClick={() => go('practice', { id: 'thp_speed' })}>
            <span className="step-n">3b</span>
            <div className="row-main"><div className="row-t">THP kod hız testi</div><div className="row-s">Sınıf numaralarını otomatikleştir</div></div>
            <Icon n="chev" />
          </button>
        )}
        {u && (
          <button className="row tap" onClick={() => go('drill', { units: [u.id], n: 12, title: `Ünite ${u.id} mini test` })}>
            <span className="step-n">4</span>
            <div className="row-main"><div className="row-t">Ünite {u.id} mini testi</div><div className="row-s">12 soru · açıklama ve tuzak notlarıyla</div></div>
            <Icon n="chev" />
          </button>
        )}
        {d.day === 5 && (
          <>
            <button className="row tap" onClick={() => go('exam')}>
              <span className="step-n">1</span>
              <div className="row-main"><div className="row-t">AÖF Vize Simülatörü</div><div className="row-s">20 soru · 30 dakika · net = D − Y/4</div></div>
              <Icon n="chev" />
            </button>
            <button className="row tap" onClick={() => go('wrong')}>
              <span className="step-n">2</span>
              <div className="row-main"><div className="row-t">Yanlış havuzunu temizle</div><div className="row-s">{Object.keys(s.wrong).length} soru · her biri art arda 2 doğru</div></div>
              <Icon n="chev" />
            </button>
            <button className="row tap" onClick={() => go('drill', { hot: true, n: 20, title: 'Çok çıkanlar' })}>
              <span className="step-n">3</span>
              <div className="row-main"><div className="row-t">Çok çıkan kalıplar</div><div className="row-s">20 soru</div></div>
              <Icon n="chev" />
            </button>
          </>
        )}
        <button className="row tap" onClick={() => go('review')}>
          <span className="step-n">🌙</span>
          <div className="row-main"><div className="row-t">Yatmadan önce tekrar</div><div className="row-s">10 dakika</div></div>
          <Icon n="chev" />
        </button>
      </div>
      <button className={`btn wide ${done ? 'ghost' : 'primary'}`} onClick={() => markDay(day, !done)}>{done ? 'Tamamlandı ✓ (geri al)' : 'Günü tamamladım'}</button>
    </div>
  );
}

// ---------- Konular ----------
export function Learn({ go }) {
  const s = useStore();
  return (
    <div className="page">
      <h1 className="serif h1">Konular</h1>
      <p className="muted">Ünite seç, kısa notları oku, anahtar kelimelere dokunarak tanımını gör.</p>
      {UNITS.map((u) => (
        <button key={u.id} className="unit-card" onClick={() => go('unit', { id: u.id })}>
          <div className="unit-num serif">{u.id}</div>
          <div className="unit-body">
            <div className="unit-title">{u.title}</div>
            <div className="unit-meta">{u.topics.length} konu · {QS.filter((q) => q.unit === u.id).length} soru</div>
            <Bar value={unitMastery(s, u.id)} />
          </div>
          <Icon n="chev" />
        </button>
      ))}
    </div>
  );
}

export function UnitView({ id, go, back }) {
  const s = useStore();
  const u = unitOf(id);
  return (
    <div className="page">
      <button className="back" onClick={back}><Icon n="back" size={20} /> Geri</button>
      <div className="eyebrow">Ünite {u.id}</div>
      <h1 className="serif h1">{u.title}</h1>
      <div className="btn-row">
        <button className="btn primary" onClick={() => go('drill', { units: [u.id], n: 15, title: `Ünite ${u.id} · Soru` })}>15 soru çöz</button>
        <button className="btn ghost" onClick={() => go('cards', { units: [u.id], title: `Ünite ${u.id} · Kartlar` })}>Kartlar</button>
      </div>
      <div className="card list">
        {u.topics.map((t) => (
          <button key={t.id} className="row tap" onClick={() => go('topic', { id: t.id })}>
            <div className="row-main">
              <div className="row-t">{s.read[t.id] && <span className="read-dot" title="Okundu" />} {t.title}</div>
              <div className="row-s">{t.notes.length} not {t.hot >= 5 && <Hot small />}</div>
            </div>
            <Ring value={topicMastery(s, t.id)} size={40} />
          </button>
        ))}
      </div>
      {DRILLS.filter((d) => d.unit === u.id).length > 0 && (
        <>
          <div className="section-title">Bu ünitenin alıştırmaları</div>
          <div className="drill-list">
            {DRILLS.filter((d) => d.unit === u.id).map((d) => (
              <button key={d.id} className="drill-card" onClick={() => go('practice', { id: d.id })}>
                <Icon n={d.icon} size={22} /><div><b>{d.title}</b><span>{d.sub}</span></div>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function TopicView({ id, go, back }) {
  const s = useStore();
  const t = TOPICS[id];
  const u = unitOf(t.unit);
  const [term, setTerm] = useState(null);
  useEffect(() => { markRead(id); }, [id]);
  const lists = (u.lists || []).filter((l) => l.topic === id);
  const comps = (u.compare || []).filter((c) => c.topic === id);
  const nq = QS.filter((q) => q.topic === id).length;
  const topicIds = u.topics.map((x) => x.id);
  const idx = topicIds.indexOf(id);
  return (
    <div className="page">
      <button className="back" onClick={back}><Icon n="back" size={20} /> Ünite {u.id}</button>
      <h1 className="serif h1">{t.title}</h1>
      <div className="topic-meta">
        {t.hot >= 5 && <Hot />}
        <span className="muted">Ustalık %{Math.round(topicMastery(s, id) * 100)}</span>
      </div>
      <div className="notes">
        {t.notes.map((n, i) => (
          <div key={i} className="note-line">
            <span className="nl-num">{i + 1}</span>
            <p><Rich text={n} onTerm={setTerm} /></p>
          </div>
        ))}
      </div>
      {lists.map((l) => (
        <div key={l.title} className="card mini">
          <div className="label">{l.title}</div>
          <ol className="olist">{l.items.map((x, i) => <li key={i}>{x}</li>)}</ol>
          {l.hint && <div className="hint">💡 {l.hint}</div>}
        </div>
      ))}
      {comps.map((c) => (
        <div key={c.title} className="card mini">
          <div className="label">⚖️ {c.title}</div>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr>{c.cols.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
              <tbody>{c.rows.map((r, i) => <tr key={i}>{r.map((x, j) => <td key={j}>{x}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </div>
      ))}
      <div className="btn-row sticky-actions">
        <button className="btn primary" onClick={() => go('drill', { topic: id, n: nq, title: t.title })}>{nq} soru çöz</button>
        <button className="btn ghost" onClick={() => go('cards', { topic: id, units: [t.unit], title: t.title })}>Kartlar</button>
      </div>
      {idx < topicIds.length - 1 && (
        <button className="next-topic" onClick={() => go('topic', { id: topicIds[idx + 1] }, true)}>
          Sonraki konu: <b>{TOPICS[topicIds[idx + 1]].title}</b> <Icon n="chev" size={18} />
        </button>
      )}
      <TermSheet term={term} onClose={() => setTerm(null)} />
    </div>
  );
}

// ---------- Pratik ----------
export function Practice({ go }) {
  const s = useStore();
  const td = s.days[today()] || {};
  return (
    <div className="page">
      <h1 className="serif h1">Pratik</h1>
      <p className="muted">Sayılar her turda değişir; ezber değil mantık oturur. Bugün {td.p || 0} alıştırma, {td.pc || 0} doğru.</p>
      <div className="drill-list">
        {DRILLS.map((d) => (
          <button key={d.id} className="drill-card" onClick={() => go('practice', { id: d.id })}>
            <Icon n={d.icon} size={22} />
            <div><b>{d.title}</b><span>Ünite {d.unit} · {d.sub}</span></div>
          </button>
        ))}
      </div>
      <div className="section-title">Soru çöz</div>
      <div className="deck-grid">
        <button className="deck d1" onClick={() => go('drill', { n: 15, title: 'Karışık 15 soru' })}><b>Karışık 15 soru</b><span>Anında açıklama + tuzak notu</span></button>
        <button className="deck d3" onClick={() => go('drill', { hot: true, n: 15, title: 'Çok çıkanlar' })}><b>🔥 Çok çıkanlar</b><span>Ağırlık 5 kalıplar</span></button>
        {UNITS.map((u) => (
          <button key={u.id} className="deck" onClick={() => go('drill', { units: [u.id], n: 12, title: `Ünite ${u.id} testi` })}><b>Ünite {u.id}</b><span>{u.short}</span></button>
        ))}
      </div>
    </div>
  );
}

// ---------- Kartlar ----------
export function CardsHome({ go }) {
  const s = useStore();
  const due = dueItems(s, { kinds: ['term', 'list'] }).length;
  return (
    <div className="page">
      <h1 className="serif h1">Kartlar</h1>
      <p className="muted">Ön yüzde kavram, arkada tanım ve örnek. "Bilemedim" dediğin kart birkaç dakika sonra, "Bildim" dediğin günler sonra geri gelir.</p>
      <div className="deck-grid">
        <button className="deck d1" onClick={() => go('cards', { mode: 'smart', title: 'Akıllı deste' })}><b>Akıllı deste</b><span>Yeni ve zayıf kartlar önce</span></button>
        <button className="deck d2" onClick={() => go('cards', { mode: 'due', title: 'Tekrar zamanı' })}><b>Tekrar zamanı</b><span>{due} kart bekliyor</span></button>
        <button className="deck d3" onClick={() => go('cards', { mode: 'hot', title: 'Çok çıkanlar' })}><b>🔥 Çok çıkanlar</b><span>12 temel kavram dahil</span></button>
        {UNITS.map((u) => (
          <button key={u.id} className="deck" onClick={() => go('cards', { units: [u.id], title: `Ünite ${u.id} kartları` })}><b>Ünite {u.id}</b><span>{u.short}</span></button>
        ))}
      </div>
    </div>
  );
}

// ---------- Yanlış havuzu ----------
export function Wrong({ go, back }) {
  const s = useStore();
  const [term, setTerm] = useState(null);
  const ids = Object.keys(s.wrong).sort((a, b) => s.wrong[b] - s.wrong[a]);
  const qs = ids.map((id) => QS.find((q) => q.id === id)).filter(Boolean);
  return (
    <div className="page">
      <button className="back" onClick={back}><Icon n="back" size={20} /> Geri</button>
      <h1 className="serif h1">Yanlış havuzu</h1>
      <p className="muted">Yanlış yaptığın veya "zor geldi" dediğin sorular burada. Bir soru art arda 2 kez doğru çözülünce havuzdan çıkar.</p>
      {qs.length > 0 ? (
        <>
          <button className="btn primary wide" onClick={() => go('drill', { ids, n: ids.length, title: 'Yanlış havuzu' })}>Havuzu çöz ({qs.length})</button>
          {qs.map((q) => (
            <div key={q.id} className="card review-q badb">
              <div className="eyebrow">Ünite {q.unit} · {TOPICS[q.topic]?.title} · {s.srs[q.id]?.cc || 0}/2 doğru</div>
              <p className="q-text sm">{q.q}</p>
              <div className="right">✓ {q.o[q.a]}</div>
              <div className="explain-sm"><Rich text={q.e} onTerm={setTerm} /></div>
              {q.trap && <div className="trap sm"><b>⚠️ Tuzak</b> {q.trap}</div>}
            </div>
          ))}
        </>
      ) : (
        <div className="empty"><div className="serif big">Havuz temiz ✓</div><p>Yanlış yaptığın her soru otomatik buraya eklenir.</p></div>
      )}
      <TermSheet term={term} onClose={() => setTerm(null)} />
    </div>
  );
}

// ---------- Ayarlar: soru içe aktarma + yedek ----------
function validateQuestions(text) {
  const data = JSON.parse(text);
  const arr = Array.isArray(data) ? data : data.questions;
  if (!Array.isArray(arr)) throw new Error('JSON bir soru dizisi ya da { "questions": [...] } olmalı.');
  const errs = [];
  const ok = arr.filter((q, i) => {
    const miss = ['id', 'unit', 'stem', 'options', 'correctIndex', 'explanation'].filter((k) => q[k] === undefined);
    if (miss.length) { errs.push(`#${i + 1}: eksik alan → ${miss.join(', ')}`); return false; }
    if (!Array.isArray(q.options) || q.options.length !== 5) { errs.push(`#${i + 1}: 5 şık olmalı`); return false; }
    if (q.correctIndex < 0 || q.correctIndex > 4) { errs.push(`#${i + 1}: correctIndex 0-4 olmalı`); return false; }
    if (q.unit < 1 || q.unit > 4) { errs.push(`#${i + 1}: unit 1-4 olmalı`); return false; }
    return true;
  });
  return { ok, errs };
}

export function Settings({ back }) {
  const s = useStore();
  const [ask, setAsk] = useState(null);
  const [imp, setImp] = useState('');
  const [msg, setMsg] = useState(null);
  const [bk, setBk] = useState('');
  let customCount = 0;
  try { customCount = JSON.parse(localStorage.getItem(CUSTOM_KEY) || '[]').length; } catch { /* */ }

  const doImport = () => {
    try {
      const { ok, errs } = validateQuestions(imp);
      let cur = [];
      try { cur = JSON.parse(localStorage.getItem(CUSTOM_KEY) || '[]'); } catch { /* */ }
      const builtIn = new Set(QS.filter((q) => !q.custom).map((q) => q.id));
      const ids = new Set(cur.map((q) => String(q.id)));
      const fresh = ok.filter((q) => !ids.has(String(q.id)) && !builtIn.has(String(q.id)));
      localStorage.setItem(CUSTOM_KEY, JSON.stringify([...cur, ...fresh]));
      setMsg({ good: true, t: `${fresh.length} yeni soru eklendi${ok.length - fresh.length ? `, ${ok.length - fresh.length} tekrar eden atlandı` : ''}${errs.length ? `. Hatalı: ${errs.slice(0, 3).join(' · ')}` : ''}. Uygulama yenileniyor…` });
      if (fresh.length) setTimeout(() => location.reload(), 1400);
    } catch (e) {
      setMsg({ good: false, t: `Okunamadı: ${e.message}` });
    }
  };

  const copyBackup = async () => {
    const txt = exportBackup();
    setBk(txt);
    try { await navigator.clipboard.writeText(txt); setMsg({ good: true, t: 'Yedek panoya kopyalandı. Notlar uygulamasına yapıştırıp saklayabilirsin.' }); } catch { setMsg({ good: true, t: 'Yedek aşağıda; seçip kopyala.' }); }
  };
  const downloadBackup = () => {
    try {
      const blob = new Blob([exportBackup()], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `muh103u-yedek-${today()}.json`;
      a.click();
    } catch { copyBackup(); }
  };

  return (
    <div className="page">
      <button className="back" onClick={back}><Icon n="back" size={20} /> Geri</button>
      <h1 className="serif h1">Ayarlar</h1>
      {msg && <div className={`explain ${msg.good ? 'good' : 'badx'}`}>{msg.t}</div>}
      <div className="card">
        <div className="label">Tema</div>
        <div className="chips">
          {[['dark', 'Koyu'], ['light', 'Açık'], ['auto', 'Otomatik']].map(([k, l]) => (
            <button key={k} className={`chip ${s.settings.theme === k ? 'on' : ''}`} onClick={() => setSetting('theme', k)}>{l}</button>
          ))}
        </div>
        <div className="label">İsim</div>
        <input className="input" value={s.settings.name} onChange={(e) => setSetting('name', e.target.value)} />
        <div className="label">Sınav tarihi</div>
        <input className="input" type="date" value={s.settings.examDate} onChange={(e) => setSetting('examDate', e.target.value)} />
      </div>

      <div className="card">
        <div className="label">Yeni soru ekle (JSON içe aktar)</div>
        <p className="muted small">schema.json biçimindeki soruları yapıştır: id, unit, topic, stem, options (5), correctIndex, explanation, trapNote, frequencyWeight. Aynı id\'ler tekrar eklenmez. Şu an {customCount} eklenmiş soru var.</p>
        <textarea className="input area" rows={6} placeholder='[{"id":"MUH103U-U2-021","unit":2,"topic":"...","stem":"...","options":["A","B","C","D","E"],"correctIndex":0,"explanation":"...","trapNote":"...","frequencyWeight":4}]' value={imp} onChange={(e) => setImp(e.target.value)} />
        <button className="btn primary wide" disabled={!imp.trim()} onClick={doImport}>Doğrula ve ekle</button>
        {customCount > 0 && <button className="btn ghost wide" onClick={() => setAsk({ title: 'Eklenen sorular silinsin mi?', text: `${customCount} soru kaldırılır.`, okLabel: 'Sil', danger: true, ok: () => { localStorage.removeItem(CUSTOM_KEY); location.reload(); } })}>Eklenen soruları kaldır</button>}
      </div>

      <div className="card">
        <div className="label">Yedek al / geri yükle</div>
        <p className="muted small">İlerlemen bu cihazda saklanır ({Object.keys(s.srs).length} kart/soru görüldü, {s.exams.length} deneme). Telefon değiştirirsen yedekle taşı.</p>
        <div className="btn-row">
          <button className="btn ghost" onClick={downloadBackup}>Dosya indir</button>
          <button className="btn ghost" onClick={copyBackup}>Kopyala</button>
        </div>
        <textarea className="input area" rows={4} placeholder="Geri yüklemek için yedek metnini buraya yapıştır" value={bk} onChange={(e) => setBk(e.target.value)} />
        <button className="btn primary wide" disabled={!bk.trim()} onClick={() => setAsk({ title: 'Yedek geri yüklensin mi?', text: 'Bu cihazdaki ilerlemenin yerine geçer.', okLabel: 'Yükle', ok: () => { try { importBackup(bk); setMsg({ good: true, t: 'Yedek yüklendi.' }); setTimeout(() => location.reload(), 900); } catch (e) { setMsg({ good: false, t: e.message }); } } })}>Yedeği geri yükle</button>
        <button className="btn danger wide" onClick={() => setAsk({ title: 'Tüm ilerleme silinsin mi?', text: 'Kartlar, yanlış havuzu ve denemeler sıfırlanır.', okLabel: 'Sıfırla', danger: true, ok: resetAll })}>İlerlemeyi sıfırla</button>
      </div>
      <p className="foot-note">İçerik: AÖF MUH103U Genel Muhasebe I, Ünite 1-4 (İşletmenin Dili: Muhasebe, Finansal Tablolar, Hesaplar, Muhasebe Süreci) + verdiğin 20 soruluk başlangıç bankası. Puanlama: net = doğru − yanlış/4, puan = net × 5.</p>
      <ConfirmSheet ask={ask} onClose={() => setAsk(null)} />
    </div>
  );
}
