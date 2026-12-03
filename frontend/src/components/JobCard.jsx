import { useNavigate } from 'react-router-dom';
import { PRICE } from '../services/paymentService.js';
import { isLive } from '../services/questionService.js';

export default function JobCard({ role }) {
  const nav = useNavigate();
  return (
    <div className="card">
      <span className="tag">{role.category}</span>
      {!isLive(role) && <span className="tag soon">Coming soon</span>}
      <h3 style={{ marginTop: 8 }}>{role.name}</h3>
      <p className="mu">Role-specific questions, scenarios and sample answers for {role.name} interviews.</p>
      <p className="mu" style={{ fontSize: 13 }}>{role.level}, {role.difficulty} level. 3 sets, ₹{PRICE} per set.</p>
      <button className="btn" onClick={() => nav(`/role/${role.id}`)}>View preparation</button>
    </div>
  );
}
