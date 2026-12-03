import { useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { jobRoles } from '../data/jobRoles.js';
import { SETS } from '../data/questions.js';
import { PRICE, STATUS, STATUS_CLASS, reviewOrder } from '../services/paymentService.js';

export default function AdminDashboard() {
  const { orders, setOrders, upi, setUpi, toast } = useApp();
  const [form, setForm] = useState(upi);
  const ok = orders.filter((o) => o.st === STATUS.OK).length;
  const pending = orders.filter((o) => o.st === STATUS.PENDING).length;
  const field = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const decide = (id, approve) => {
    if (!window.confirm(approve ? 'Approve this payment? The set will unlock for the student.' : 'Reject this payment?')) return;
    setOrders(reviewOrder(orders, id, approve));
    toast(approve ? 'Payment approved' : 'Payment rejected');
  };
  const save = () => { setUpi({ id: form.id.trim(), name: form.name.trim(), help: form.help.trim() }); toast('UPI details updated'); };
  return (
    <>
      <h1>Admin dashboard</h1>
      <p className="demo">Demo mode: nothing is saved after you reload. In production, connect Supabase Auth, protect this route and verify payments on the server.</p>
      <div className="stats">
        <div className="card"><b>1</b>Registered students (demo)</div>
        <div className="card"><b>{ok}</b>Approved purchases</div>
        <div className="card"><b>₹{ok * PRICE}</b>Revenue</div>
        <div className="card"><b>{pending}</b>Pending verification</div>
      </div>
      <h2 className="sec">Payments</h2>
      {orders.length ? (
        <div className="card tbl">
          <table>
            <thead><tr><th>Order</th><th>Set</th><th>UTR</th><th>Proof</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td>#{o.id}</td>
                  <td>{jobRoles[o.role].name}<br /><span className="mu">{SETS[o.set]}</span></td>
                  <td>{o.utr}</td><td>{o.proof || '–'}</td>
                  <td><span className={`st ${STATUS_CLASS[o.st]}`}>{o.st}</span></td>
                  <td>{o.st === STATUS.PENDING && <><button className="btn" onClick={() => decide(o.id, true)}>Approve</button> <button className="btn o" onClick={() => decide(o.id, false)}>Reject</button></>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : <div className="card"><p className="mu">No payment submissions yet. Buy a set from the Explore page to see one here.</p></div>}
      <h2 className="sec">UPI settings</h2>
      <div className="card">
        <div className="row">
          <input value={form.id} onChange={field('id')} aria-label="UPI ID" />
          <input value={form.name} onChange={field('name')} aria-label="Payee name" />
          <input value={form.help} onChange={field('help')} aria-label="Support email" />
          <button className="btn" onClick={save}>Save UPI details</button>
        </div>
        <p className="mu">The QR code on checkout is generated from these details.</p>
      </div>
    </>
  );
}
