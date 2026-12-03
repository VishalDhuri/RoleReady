import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { jobRoles } from '../data/jobRoles.js';
import { SETS } from '../data/questions.js';
import { PRICE, STATUS, STATUS_CLASS } from '../services/paymentService.js';
import { progress, countMarked } from '../services/questionService.js';

export default function MyPurchases({ embedded = false }) {
  const nav = useNavigate();
  const { orders, done, bookmarks } = useApp();
  const ok = orders.filter((o) => o.st === STATUS.OK);
  return (
    <>
      {!embedded && <h1>My library</h1>}
      <div className="stats">
        <div className="card"><b>{ok.length}</b>Sets purchased</div>
        <div className="card"><b>{countMarked(done)}</b>Questions completed</div>
        <div className="card"><b>{countMarked(bookmarks)}</b>Bookmarks</div>
        <div className="card"><b>{orders.length - ok.length}</b>Awaiting verification</div>
      </div>
      {orders.length ? (
        <div className="card tbl">
          <table>
            <thead><tr><th>Role and set</th><th>Date</th><th>Status</th><th>Progress</th><th></th></tr></thead>
            <tbody>
              {orders.map((o) => {
                const p = progress(o, done);
                const approved = o.st === STATUS.OK;
                return (
                  <tr key={o.id}>
                    <td>{jobRoles[o.role].name}<br /><span className="mu">{SETS[o.set]}</span></td>
                    <td>{o.date}</td>
                    <td><span className={`st ${STATUS_CLASS[o.st]}`}>{o.st}</span></td>
                    <td style={{ minWidth: 110 }}>{approved ? <>{p}%<div className="bar"><i style={{ width: `${p}%` }} /></div></> : '–'}</td>
                    <td>
                      {approved && <button className="btn" onClick={() => nav(`/practice/${o.id}`)}>{p ? 'Continue' : 'Start'}</button>}
                      {o.st === STATUS.FAILED && <button className="btn o" onClick={() => nav(`/pay/${o.role}/${o.set}`)}>Retry</button>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="card">
          <h3>No sets yet</h3>
          <p className="mu">Pick a role and buy your first ₹{PRICE} set to start practising.</p>
          <button className="btn" onClick={() => nav('/explore')}>Explore roles</button>
        </div>
      )}
    </>
  );
}
