import { useParams, useNavigate, Navigate } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { jobRoles } from '../data/jobRoles.js';
import { SKILLS } from '../data/categories.js';
import { SETS } from '../data/questions.js';
import { PRICE, STATUS, findOrder } from '../services/paymentService.js';
import { getQuestions, isTech } from '../services/questionService.js';

export default function RoleDetails() {
  const { id } = useParams();
  const nav = useNavigate();
  const { orders } = useApp();
  const role = jobRoles[Number(id)];
  if (!role) return <Navigate to="/explore" replace />;
  const preview = getQuestions(role.name, 1);
  const tech = isTech(role);
  const rounds = ['Resume screening', 'Self introduction', 'Aptitude and reasoning', 'Basic HR round',
    tech ? 'Technical round 1' : 'Role knowledge round', tech ? 'Coding or practical assessment' : 'Case or scenario round',
    'Project discussion', 'Managerial round', 'Final HR round', 'Salary and offer discussion'];
  return (
    <>
      <button className="btn o" onClick={() => nav('/explore')}>Back to roles</button>
      <h1 style={{ marginTop: 14 }}>{role.name} interview preparation</h1>
      <p className="mu">{role.category} · {role.level} · {role.difficulty} level</p>
      <div className="two">
        <div className="card">
          <h3>Key skills</h3><p className="mu">{SKILLS[role.category]}</p>
          <h3>Beginner roadmap</h3>
          <p className="mu">Learn the fundamentals, build one small project, practise Set 1 daily, then rehearse your self introduction aloud.</p>
        </div>
        <div className="card">
          <h3>Interview rounds</h3>
          {rounds.map((x) => <span key={x} className="tag">{x}</span>)}
        </div>
      </div>
      <h2 className="sec">Preparation sets</h2>
      <div className="card tbl">
        <table>
          <thead><tr><th>Set</th><th>Questions</th><th>Price</th><th></th></tr></thead>
          <tbody>
            {[1, 2, 3].map((s) => {
              const o = findOrder(orders, role.id, s);
              const n = getQuestions(role.name, s).length;
              const ready = n > 0;
              let action = <button className="btn" disabled>Coming soon</button>;
              if (ready && o) {
                action = o.st === STATUS.OK
                  ? <button className="btn" onClick={() => nav(`/practice/${o.id}`)}>Start preparing</button>
                  : <span className="st wait">Pending verification</span>;
              } else if (ready) {
                action = <button className="btn a" onClick={() => nav(`/pay/${role.id}/${s}`)}>Buy now</button>;
              }
              return (
                <tr key={s}>
                  <td>{SETS[s]}</td><td>{ready ? `${n} questions` : 'In preparation'}</td><td>₹{PRICE}</td><td>{action}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {preview.length > 0 && (
        <>
          <h2 className="sec">Free preview</h2>
          {preview.slice(0, 2).map((x, i) => (
            <div className="card" style={{ marginBottom: 10 }} key={i}>
              <b>Q{i + 1}. {x.q}</b>
              <p className="lock" style={{ marginTop: 10 }}>Answer unlocks after your payment is verified.</p>
            </div>
          ))}
        </>
      )}
    </>
  );
}
