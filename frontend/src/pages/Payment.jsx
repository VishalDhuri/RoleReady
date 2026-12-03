import { useState } from 'react';
import { useParams, useNavigate, Navigate } from 'react-router-dom';
import PaymentCard from '../components/PaymentCard.jsx';
import { useApp } from '../context/AppContext.jsx';
import { jobRoles } from '../data/jobRoles.js';
import { SETS } from '../data/questions.js';
import { PRICE, validateUtr, newOrder } from '../services/paymentService.js';

export default function Payment() {
  const { id, set } = useParams();
  const nav = useNavigate();
  const { orders, setOrders, toast } = useApp();
  const [utr, setUtr] = useState('');
  const [file, setFile] = useState(null);
  const [err, setErr] = useState('');
  const role = jobRoles[Number(id)];
  const s = Number(set);
  if (!role || ![1, 2, 3].includes(s)) return <Navigate to="/explore" replace />;

  const submit = () => {
    const u = utr.trim();
    const e = validateUtr(u, orders);
    if (e) return setErr(e);
    setOrders([...orders, newOrder(orders, role.id, s, u, file ? file.name : '')]);
    toast('Submitted. An admin will verify your payment.');
    nav('/library');
  };

  return (
    <>
      <h1>Checkout</h1>
      <div className="two">
        <div className="card">
          <h3>Order summary</h3>
          <p>{role.name}<br />{SETS[s]}</p>
          <h2>Total ₹{PRICE}</h2>
          <p className="mu">Payment is by UPI only. Never share your UPI PIN or OTP with this website or anyone else.</p>
        </div>
        <PaymentCard />
      </div>
      <div className="card" style={{ marginTop: 16 }}>
        <h3>Submit payment for verification</h3>
        <label>UTR reference number (12 digits)<br />
          <input value={utr} onChange={(e) => setUtr(e.target.value)} inputMode="numeric" maxLength={12} style={{ width: '100%', maxWidth: 320 }} />
        </label>
        <p><label>Payment screenshot (optional)<br />
          <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0] || null)} />
        </label></p>
        <p className="err">{err}</p>
        <div className="row">
          <button className="btn" onClick={submit}>Submit for verification</button>
          <button className="btn o" onClick={() => nav(-1)}>Cancel</button>
        </div>
      </div>
    </>
  );
}
