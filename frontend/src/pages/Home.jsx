import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../data/categories.js';

export default function Home() {
  const nav = useNavigate();
  const [q, setQ] = useState('');
  const search = () => nav(`/explore?q=${encodeURIComponent(q)}`);
  return (
    <>
      <div className="hero">
        <h1>Your next job starts with better preparation.</h1>
        <p>Role-specific interview questions with detailed answers, practised round by round. Every set costs ₹10. No subscription.</p>
        <div className="row">
          <input value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && search()}
            placeholder="Search your desired job role…" aria-label="Search roles" style={{ flex: 1, minWidth: 200 }} />
          <button className="btn a" onClick={search}>Start preparing</button>
        </div>
      </div>
      <h2 className="sec">Explore job categories</h2>
      <div className="grid">
        {CATEGORIES.map(([c, list]) => (
          <div className="card" key={c}>
            <h3>{c}</h3>
            <p className="mu">{list.split(',').length} roles · {list.split(',').slice(0, 3).join(', ')}</p>
            <button className="btn o" onClick={() => nav(`/explore?tab=${encodeURIComponent(c)}`)}>Browse roles</button>
          </div>
        ))}
      </div>
      <h2 className="sec">How it works</h2>
      <div className="grid">
        <div className="card"><h3>Pick a role</h3><p className="mu">Open a role to see its interview rounds, skills and a free question preview.</p></div>
        <div className="card"><h3>Pay ₹10 by UPI</h3><p className="mu">Scan the QR code, then submit your UTR. An admin verifies it before the set unlocks.</p></div>
        <div className="card"><h3>Practise and track</h3><p className="mu">Work through one question at a time, bookmark the hard ones and track progress.</p></div>
      </div>
      <h2 className="sec">Questions people ask</h2>
      <details><summary>Is there a subscription?</summary><p className="mu">No. You buy only the sets you need, at ₹10 each.</p></details>
      <details><summary>When does a set unlock?</summary><p className="mu">After an admin confirms your UPI payment. Clicking “I have paid” alone never unlocks content.</p></details>
      <details><summary>Are these real interview questions?</summary><p className="mu">They are original practice questions. We do not guarantee any question appears in an actual interview.</p></details>
      <p className="mu" style={{ marginTop: 24 }}>About · Contact · Terms · Privacy · Refund policy — students should never share their UPI PIN or OTP with anyone.</p>
    </>
  );
}
