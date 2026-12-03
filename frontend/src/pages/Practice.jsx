import { useState } from 'react';
import { useParams, useNavigate, Navigate } from 'react-router-dom';
import QuestionCard from '../components/QuestionCard.jsx';
import { useApp } from '../context/AppContext.jsx';
import { jobRoles } from '../data/jobRoles.js';
import { SETS } from '../data/questions.js';
import { STATUS } from '../services/paymentService.js';
import { getQuestions, progress } from '../services/questionService.js';

export default function Practice() {
  const { orderId } = useParams();
  const nav = useNavigate();
  const { orders, done, bookmarks, toggleDone, toggleBookmark } = useApp();
  const [i, setI] = useState(0);
  const [show, setShow] = useState(false);
  const order = orders.find((o) => o.id === Number(orderId));
  if (!order || order.st !== STATUS.OK) return <Navigate to="/library" replace />; // only verified purchases unlock content
  const role = jobRoles[order.role];
  const bank = getQuestions(role.name, order.set);
  if (!bank.length) return <Navigate to="/library" replace />;
  const d = done[order.id] || {};
  const m = bookmarks[order.id] || {};
  const pct = progress(order, done);
  const go = (n) => { setI(n); setShow(false); };
  return (
    <>
      <button className="btn o" onClick={() => nav('/library')}>Back to library</button>
      <h1 style={{ marginTop: 14 }}>{role.name} · {SETS[order.set]}</h1>
      <div className="bar"><i style={{ width: `${pct}%` }} /></div>
      <p className="mu">{pct}% complete</p>
      <div className="qn">
        {bank.map((_, n) => <button key={n} className={`${i === n ? 'on' : ''} ${d[n] ? 'd' : ''}`} onClick={() => go(n)}>{n + 1}</button>)}
      </div>
      <QuestionCard q={bank[i]} index={i} total={bank.length} show={show} onToggle={() => setShow(!show)}
        onPrev={() => go(i - 1)} onNext={() => go(i + 1)} bookmarked={!!m[i]} completed={!!d[i]}
        onBookmark={() => toggleBookmark(order.id, i)} onComplete={() => toggleDone(order.id, i)} />
    </>
  );
}
