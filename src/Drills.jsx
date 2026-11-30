import { useMemo, useState } from 'react';
import { Icon } from './components.jsx';
import { CONCEPTS, ACCOUNTS, PROCESS, GROUPS, TERMS } from './data/index.js';
import { grade, logPractice } from './lib/store.js';
import { shuffle } from './lib/session.js';

export const DRILLS = [
  { id: 'concept_match', title: 'Kavram eşleştirme', sub: 'Senaryoyu oku, 12 temel kavramdan doğrusunu bul', unit: 1, icon: 'scale' },
  { id: 'capital', title: 'Sermaye & denklik üreticisi', sub: 'Her seferinde yeni sayılarla V = B + Ö', unit: 2, icon: 'calc' },
  { id: 'balance_classifier', title: 'Varlık mı, kaynak mı?', sub: 'Hesabı grubuna ve kalan yönüne yerleştir', unit: 2, icon: 'grid' },
  { id: 't_account_sim', title: 'T-cetveli simülatörü', sub: 'Artış tarafını ve dönem sonu kalanını bul', unit: 3, icon: 'tee' },
  { id: 'thp_speed', title: 'THP kod hız testi', sub: 'Hesabın sınıf numarası kaç?', unit: 3, icon: 'bolt' },
  { id: 'process_order', title: 'Muhasebe döngüsü sıralama', sub: '9 adımı doğru sıraya diz', unit: 4, icon: 'list' },
];

const fmt = (n) => n.toLocaleString('tr-TR');
const rnd = (a, b, step = 1000) => Math.round((a + Math.random() * (b - a)) / step) * step;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function Shell({ title, i, n, onClose, children, score }) {
  return (
    <div className="runner">
      <header className="run-head">
        <button className="icon-btn" onClick={onClose} aria-label="Kapat"><Icon n="x" /></button>
        <div className="run-title">{title}</div>
        <div className="run-count">{Math.min(i + 1, n)}/{n}</div>
      </header>
      <div className="run-prog"><div style={{ width: `${(i / n) * 100}%` }} /></div>
      <main className="run-body" key={i}>
        {i >= n ? <DrillDone score={score} n={n} onClose={onClose} /> : children}
      </main>
    </div>
  );
}

function DrillDone({ score, n, onClose }) {
  return (
    <div className="summary">
      <div className="serif big">Alıştırma bitti</div>
      <div className="sum-grid"><div className="sum-box"><b>{score}/{n}</b><span>doğru</span></div></div>
      <p className="muted center">{score === n ? 'Kusursuz. Sınavda bu kalıp sana puan getirir.' : 'Bir tur daha yaparsan kalıp oturur — sayılar her seferinde değişiyor.'}</p>
      <button className="btn ghost wide" onClick={onClose}>Kapat</button>
    </div>
  );
}

function Choices({ options, answer, picked, onPick, cols }) {
  return (
    <div className={`opts ${cols ? 'grid2' : ''}`}>
      {options.map((o, k) => {
        let cls = 'opt';
        if (picked !== null) {
          if (k === answer) cls += ' ok';
          else if (k === picked) cls += ' bad';
          else cls += ' dim';
        }
        return (
          <button key={k} className={cls} disabled={picked !== null} onClick={() => onPick(k)}>
            <span className="opt-t">{o}</span>
          </button>
        );
      })}
    </div>
  );
}

function Feedback({ ok, children, onNext, label = 'Devam' }) {
  return (
    <>
      <div className={`explain ${ok ? 'good' : 'badx'}`}><strong>{ok ? 'Doğru!' : 'Yanlış.'}</strong> {children}</div>
      <button className="btn primary wide sticky-cta" onClick={onNext}>{label}</button>
    </>
  );
}

// ---------- 1) Kavram eşleştirme ----------
function ConceptMatch({ onClose }) {
  const rounds = useMemo(() => shuffle(CONCEPTS).slice(0, 10).map((c) => {
    const others = shuffle(CONCEPTS.filter((x) => x.term !== c.term)).slice(0, 3).map((x) => x.term);
    const opts = shuffle([c.term, ...others]);
    return { c, opts, ans: opts.indexOf(c.term) };
  }), []);
  const [i, setI] = useState(0);
  const [p, setP] = useState(null);
  const [sc, setSc] = useState(0);
  const r = rounds[i];
  const next = () => { setP(null); setI(i + 1); };
  return (
    <Shell title="Kavram eşleştirme" i={i} n={rounds.length} onClose={onClose} score={sc}>
      {r && (
        <div className="qv">
          <div className="eyebrow">Ünite 1 · Hangi temel kavram?</div>
          <div className="scenario">{r.c.scenario}</div>
          <Choices options={r.opts} answer={r.ans} picked={p} onPick={(k) => {
            setP(k);
            const ok = k === r.ans;
            if (ok) setSc(sc + 1);
            logPractice(ok);
            const card = TERMS.find((t) => t.concept && t.term === r.c.term);
            if (card) grade(card.id, ok ? 2 : 0);
          }} />
          {p !== null && <Feedback ok={p === r.ans} onNext={next}><b>{r.c.term}:</b> {r.c.def}</Feedback>}
        </div>
      )}
    </Shell>
  );
}

// ---------- 2) Sermaye & denklik üreticisi ----------
const ASSETS = [['Kasa', 5000, 40000], ['Bankalar', 10000, 90000], ['Alıcılar', 5000, 50000], ['Ticari Mallar', 10000, 80000], ['Alacak Senetleri', 5000, 30000], ['Demirbaşlar', 10000, 60000], ['Taşıtlar', 50000, 200000], ['Binalar', 100000, 400000]];
const DEBTS = [['Banka Kredileri', 10000, 120000], ['Satıcılar', 5000, 60000], ['Borç Senetleri', 5000, 40000], ['Ödenecek Vergi ve Fonlar', 2000, 15000]];

function makeCapital() {
  const a = shuffle(ASSETS).slice(0, 3 + Math.floor(Math.random() * 3)).map(([n, lo, hi]) => [n, rnd(lo, hi)]);
  const d = shuffle(DEBTS).slice(0, 1 + Math.floor(Math.random() * 2)).map(([n, lo, hi]) => [n, rnd(lo, hi)]);
  const V = a.reduce((x, [, v]) => x + v, 0);
  const B = d.reduce((x, [, v]) => x + v, 0);
  const mode = pick(['sermaye', 'sermaye', 'borc']);
  if (mode === 'borc') {
    const O = V - B;
    const items = [...a.map(([n, v]) => `${n} ${fmt(v)} TL`), `Özkaynaklar (Sermaye) ${fmt(O)} TL`];
    const correct = B;
    const distract = [V + O, V, O, B + 10000].filter((x) => x !== correct && x > 0);
    const opts = shuffle([correct, ...shuffle([...new Set(distract)]).slice(0, 4)]).slice(0, 5);
    return { kind: 'borc', items, ask: 'Buna göre işletmenin yabancı kaynakları (borçları) toplamı kaç TL\'dir?', opts: opts.map(fmt), ans: opts.indexOf(correct), exp: `Borçlar = Varlıklar − Özkaynaklar = ${fmt(V)} − ${fmt(O)} = ${fmt(B)} TL.` };
  }
  const correct = V - B;
  const distract = [V + B, V, B, V - B + d[0][1] * (Math.random() < 0.5 ? 1 : -1) * 0 + 10000, V - 2 * B].filter((x) => x !== correct && x > 0);
  const opts = shuffle([correct, ...shuffle([...new Set(distract)]).slice(0, 4)]);
  return {
    kind: 'sermaye',
    items: [...a.map(([n, v]) => `${n} ${fmt(v)} TL`), ...d.map(([n, v]) => `${n} ${fmt(v)} TL`)],
    ask: 'Buna göre işletmenin sermayesi (özkaynağı) kaç TL\'dir?',
    opts: opts.map(fmt), ans: opts.indexOf(correct),
    exp: `Varlıklar = ${a.map(([, v]) => fmt(v)).join(' + ')} = ${fmt(V)} TL. Borçlar = ${d.map(([, v]) => fmt(v)).join(' + ')} = ${fmt(B)} TL. Sermaye = ${fmt(V)} − ${fmt(B)} = ${fmt(V - B)} TL.`,
    debts: d.map(([n]) => n),
  };
}

function Capital({ onClose }) {
  const N = 8;
  const [i, setI] = useState(0);
  const [r, setR] = useState(makeCapital);
  const [p, setP] = useState(null);
  const [sc, setSc] = useState(0);
  const next = () => { setP(null); setR(makeCapital()); setI(i + 1); };
  return (
    <Shell title="Sermaye & denklik" i={i} n={N} onClose={onClose} score={sc}>
      <div className="qv">
        <div className="eyebrow">Ünite 2 · V = B + Ö</div>
        <p className="q-text sm">Bir işletmenin bilançosunda şu kalemler yer almaktadır:</p>
        <div className="ledger">{r.items.map((x) => <div key={x}>{x}</div>)}</div>
        <p className="q-text sm">{r.ask}</p>
        <Choices options={r.opts} answer={r.ans} picked={p} cols onPick={(k) => { setP(k); const ok = k === r.ans; if (ok) setSc(sc + 1); logPractice(ok); }} />
        {p !== null && <Feedback ok={p === r.ans} onNext={next}>{r.exp}{r.debts && <> <br /><span className="trap-inline">⚠️ {r.debts.join(', ')} borçtur; varlıklara eklenmez.</span></>}</Feedback>}
      </div>
    </Shell>
  );
}

// ---------- 3) Varlık mı kaynak mı? ----------
function Classifier({ onClose }) {
  const rounds = useMemo(() => shuffle(ACCOUNTS).slice(0, 12), []);
  const [i, setI] = useState(0);
  const [step, setStep] = useState(0);
  const [g, setG] = useState(null);
  const [b, setB] = useState(null);
  const [sc, setSc] = useState(0);
  const acc = rounds[i];
  const groups = Object.keys(GROUPS);
  const next = () => { setI(i + 1); setStep(0); setG(null); setB(null); };
  const okG = acc && g === acc.group;
  const okB = acc && b === acc.normalBalance;
  return (
    <Shell title="Varlık mı, kaynak mı?" i={i} n={rounds.length} onClose={onClose} score={sc}>
      {acc && (
        <div className="qv">
          <div className="eyebrow">Ünite 2-3 · Sınıflandır</div>
          <div className="acc-big"><span className="acc-code">{acc.code}</span> {acc.name}</div>
          <p className="q-text sm">1) Bu hesap hangi gruptadır?</p>
          <div className="chip-grid">
            {groups.map((k) => (
              <button key={k} disabled={g !== null}
                className={`gchip ${g !== null ? (k === acc.group ? 'ok' : k === g ? 'bad' : 'dim') : ''}`}
                onClick={() => { setG(k); setStep(1); }}>{GROUPS[k]}</button>
            ))}
          </div>
          {step >= 1 && (
            <>
              <p className="q-text sm">2) Kalan verirse hangi kalanı verir?</p>
              <div className="chip-grid two">
                {['BORC', 'ALACAK'].map((k) => (
                  <button key={k} disabled={b !== null}
                    className={`gchip ${b !== null ? (k === acc.normalBalance ? 'ok' : k === b ? 'bad' : 'dim') : ''}`}
                    onClick={() => { setB(k); const ok = g === acc.group && k === acc.normalBalance; if (ok) setSc(sc + 1); logPractice(ok); }}>{k === 'BORC' ? 'Borç kalanı' : 'Alacak kalanı'}</button>
                ))}
              </div>
            </>
          )}
          {b !== null && (
            <Feedback ok={okG && okB} onNext={next}>
              {acc.code} {acc.name}: <b>{GROUPS[acc.group]}</b>, <b>{acc.normalBalance === 'BORC' ? 'borç' : 'alacak'} kalanı</b> verir.
              {acc.isRegulator && <><br /><span className="trap-inline">⚠️ (−) düzenleyici hesap: bulunduğu tarafın tersi gibi çalışır.</span></>}
            </Feedback>
          )}
        </div>
      )}
    </Shell>
  );
}

// ---------- 4) T-cetveli simülatörü ----------
function makeT() {
  const acc = pick(ACCOUNTS);
  const sum = (x) => x.reduce((a, b) => a + b, 0);
  // artışlar (hesabın çalıştığı taraf) 2-3 kayıt, azalışlar 1-2 kayıt ve daha küçük
  const inc = Array.from({ length: 2 + Math.floor(Math.random() * 2) }, () => rnd(5000, 40000, 500));
  const closed = Math.random() < 0.12;
  let dec;
  if (closed) {
    const first = rnd(1000, sum(inc) - 1000, 500);
    dec = [first, sum(inc) - first];
  } else {
    const target = rnd(sum(inc) * 0.2, sum(inc) * 0.8, 500);
    const k = 1 + Math.floor(Math.random() * 2);
    dec = k === 1 ? [target] : [Math.round(target / 2 / 500) * 500, target - Math.round(target / 2 / 500) * 500];
  }
  const borc = acc.normalBalance === 'BORC' ? inc : dec;
  const alacak = acc.normalBalance === 'BORC' ? dec : inc;
  const B = sum(borc);
  const A = sum(alacak);
  const diff = Math.abs(B - A);
  const side = B > A ? 'borç' : 'alacak';
  const other = side === 'borç' ? 'alacak' : 'borç';
  const correct = B === A ? 'Hesap kapalıdır (kalan vermez).' : `${fmt(diff)} TL ${side} kalanı verir.`;
  const pool = B === A
    ? [correct, `${fmt(B)} TL borç kalanı verir.`, `${fmt(A)} TL alacak kalanı verir.`, 'Hesap açılmamıştır.', `${fmt(B + A)} TL borç kalanı verir.`]
    : [correct, `${fmt(diff)} TL ${other} kalanı verir.`, `${fmt(B + A)} TL ${side} kalanı verir.`, 'Hesap kapalıdır (kalan vermez).', `${fmt(Math.max(B, A))} TL ${side} kalanı verir.`];
  const opts = shuffle([...new Set(pool)]);
  return { acc, borc, alacak, B, A, opts, ans: opts.indexOf(correct), correct };
}

function TAccount({ onClose }) {
  const N = 8;
  const [i, setI] = useState(0);
  const [r, setR] = useState(makeT);
  const [s1, setS1] = useState(null);
  const [p, setP] = useState(null);
  const [sc, setSc] = useState(0);
  const incSide = r.acc.normalBalance === 'BORC' ? 0 : 1;
  const next = () => { setP(null); setS1(null); setR(makeT()); setI(i + 1); };
  return (
    <Shell title="T-cetveli simülatörü" i={i} n={N} onClose={onClose} score={sc}>
      <div className="qv">
        <div className="eyebrow">Ünite 3 · Hesap işleyişi</div>
        <div className="acc-big"><span className="acc-code">{r.acc.code}</span> {r.acc.name}</div>
        <p className="q-text sm">1) Bu hesapta artışlar hangi tarafa yazılır?</p>
        <div className="chip-grid two">
          {['Borç (sol)', 'Alacak (sağ)'].map((x, k) => (
            <button key={k} disabled={s1 !== null} className={`gchip ${s1 !== null ? (k === incSide ? 'ok' : k === s1 ? 'bad' : 'dim') : ''}`} onClick={() => setS1(k)}>{x}</button>
          ))}
        </div>
        {s1 !== null && (
          <>
            <div className="tacc">
              <div className="tacc-h">{r.acc.code} {r.acc.name}</div>
              <div className="tacc-body">
                <div><div className="tacc-side">Borç</div>{r.borc.map((v, k) => <div key={k} className="tacc-v">{fmt(v)}</div>)}<div className="tacc-sum">{fmt(r.B)}</div></div>
                <div><div className="tacc-side">Alacak</div>{r.alacak.map((v, k) => <div key={k} className="tacc-v">{fmt(v)}</div>)}<div className="tacc-sum">{fmt(r.A)}</div></div>
              </div>
            </div>
            <p className="q-text sm">2) Dönem sonunda hesabın durumu nedir?</p>
            <Choices options={r.opts} answer={r.ans} picked={p} onPick={(k) => { setP(k); const ok = k === r.ans && s1 === incSide; if (ok) setSc(sc + 1); logPractice(ok); }} />
          </>
        )}
        {p !== null && (
          <Feedback ok={p === r.ans && s1 === incSide} onNext={next}>
            Borç toplamı {fmt(r.B)}, alacak toplamı {fmt(r.A)} → {r.correct} {r.acc.isRegulator ? 'Bu (−) düzenleyici hesap bulunduğu tarafın tersi gibi çalışır; ' : ''}
            Artışlar <b>{incSide === 0 ? 'borç' : 'alacak'}</b> tarafına yazılır.
          </Feedback>
        )}
      </div>
    </Shell>
  );
}

// ---------- 5) THP hız testi ----------
const CLASSES = ['1 Dönen Varlıklar', '2 Duran Varlıklar', '3 KVYK', '4 UVYK', '5 Özkaynaklar', '6 Gelir Tablosu', '7 Maliyet'];
function THPSpeed({ onClose }) {
  const rounds = useMemo(() => shuffle(ACCOUNTS).slice(0, 12), []);
  const [i, setI] = useState(0);
  const [p, setP] = useState(null);
  const [sc, setSc] = useState(0);
  const [t0, setT0] = useState(Date.now());
  const [times, setTimes] = useState([]);
  const acc = rounds[i];
  const ans = acc ? Number(acc.code[0]) - 1 : 0;
  const next = () => { setP(null); setI(i + 1); setT0(Date.now()); };
  const avg = times.length ? (times.reduce((a, b) => a + b, 0) / times.length / 1000).toFixed(1) : null;
  return (
    <Shell title="THP hız testi" i={i} n={rounds.length} onClose={onClose} score={sc}>
      {acc && (
        <div className="qv">
          <div className="eyebrow">Ünite 3 · Sınıf kodu {avg && `· ort. ${avg} sn`}</div>
          <div className="acc-big">{acc.name.replace(/ \(.*\)$/, '')}{acc.name.includes('(−)') && ' (−)'}</div>
          <p className="q-text sm">Bu hesabın THP sınıfı hangisidir?</p>
          <Choices options={CLASSES} answer={ans} picked={p} onPick={(k) => { setP(k); setTimes([...times, Date.now() - t0]); const ok = k === ans; if (ok) setSc(sc + 1); logPractice(ok); }} />
          {p !== null && <Feedback ok={p === ans} onNext={next}>Kodu <b>{acc.code}</b> → {CLASSES[ans]}.</Feedback>}
        </div>
      )}
    </Shell>
  );
}

// ---------- 6) Muhasebe döngüsü sıralama ----------
function ProcessOrder({ onClose }) {
  const [pool, setPool] = useState(() => shuffle(PROCESS.map((t, k) => ({ t, k }))));
  const [done, setDone] = useState([]);
  const [miss, setMiss] = useState(0);
  const [flash, setFlash] = useState(null);
  const finished = done.length === PROCESS.length;
  const tap = (it) => {
    if (it.k === done.length) {
      setDone([...done, it]);
      setPool(pool.filter((x) => x.k !== it.k));
      if (done.length + 1 === PROCESS.length) logPractice(miss === 0);
    } else {
      setMiss(miss + 1);
      setFlash(it.k);
      setTimeout(() => setFlash(null), 450);
    }
  };
  return (
    <div className="runner">
      <header className="run-head">
        <button className="icon-btn" onClick={onClose} aria-label="Kapat"><Icon n="x" /></button>
        <div className="run-title">Muhasebe döngüsü</div>
        <div className="run-count">{done.length}/9</div>
      </header>
      <div className="run-prog"><div style={{ width: `${(done.length / 9) * 100}%` }} /></div>
      <main className="run-body">
        <div className="eyebrow">Ünite 4 · Sıradaki adıma dokun</div>
        <ol className="order-done">{done.map((x) => <li key={x.k}>{x.t}</li>)}</ol>
        {!finished ? (
          <div className="opts">
            {pool.map((x) => (
              <button key={x.k} className={`opt ${flash === x.k ? 'bad shake' : ''}`} onClick={() => tap(x)}><span className="opt-t">{x.t}</span></button>
            ))}
          </div>
        ) : (
          <div className="summary">
            <div className="serif big">{miss === 0 ? 'Kusursuz sıralama!' : `${miss} hatayla tamamladın`}</div>
            <p className="muted center">Akılda tutma: Envanter → Açılış → Kayıt → Geçici mizan → Envanter → Kesin mizan → Tablolar → Kapanış → Yeni dönem.</p>
            <button className="btn primary wide" onClick={() => { setPool(shuffle(PROCESS.map((t, k) => ({ t, k })))); setDone([]); setMiss(0); }}>Tekrar</button>
            <button className="btn ghost wide" onClick={onClose}>Kapat</button>
          </div>
        )}
      </main>
    </div>
  );
}

export function DrillRunner({ id, onClose }) {
  if (id === 'concept_match') return <ConceptMatch onClose={onClose} />;
  if (id === 'capital') return <Capital onClose={onClose} />;
  if (id === 'balance_classifier') return <Classifier onClose={onClose} />;
  if (id === 't_account_sim') return <TAccount onClose={onClose} />;
  if (id === 'thp_speed') return <THPSpeed onClose={onClose} />;
  if (id === 'process_order') return <ProcessOrder onClose={onClose} />;
  return null;
}
