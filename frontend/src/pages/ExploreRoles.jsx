import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import JobCard from '../components/JobCard.jsx';
import MyPurchases from './MyPurchases.jsx';
import { CATEGORIES } from '../data/categories.js';
import { jobRoles } from '../data/jobRoles.js';
import { filterRoles } from '../services/questionService.js';

const TABS = ['All Roles', ...CATEGORIES.map((c) => c[0]), 'My Purchases'];
const LEVELS = [['', 'Any experience'], ['Fresher', 'Fresher'], ['0–2 years', '0–2 years'], ['All levels', 'All levels']];
const DIFFS = [['', 'Any difficulty'], ['Beginner', 'Beginner'], ['Intermediate', 'Intermediate'], ['Advanced', 'Advanced']];
const SORTS = [['new', 'Newest first'], ['pop', 'Popular'], ['price', 'Price']];

function Select({ label, value, onChange, options }) {
  return (
    <select aria-label={label} value={value} onChange={onChange}>
      {options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
    </select>
  );
}

export default function ExploreRoles() {
  const [params] = useSearchParams();
  const [f, setF] = useState({ tab: params.get('tab') || 'All Roles', q: params.get('q') || '', level: '', diff: '', sort: 'new' });
  useEffect(() => { setF((s) => ({ ...s, tab: params.get('tab') || 'All Roles', q: params.get('q') || '' })); }, [params]);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const list = filterRoles(jobRoles, f);
  return (
    <>
      <h1>Interview preparation</h1>
      <div className="tabs">
        {TABS.map((t) => <button key={t} className={f.tab === t ? 'on' : ''} onClick={() => setF({ ...f, tab: t })}>{t}</button>)}
      </div>
      {f.tab === 'My Purchases' ? <MyPurchases embedded /> : (
        <>
          <div className="row" style={{ marginBottom: 16 }}>
            <input placeholder="Search your desired job role…" aria-label="Search roles" value={f.q} onChange={set('q')} style={{ flex: 1, minWidth: 180 }} />
            <Select label="Experience level" value={f.level} onChange={set('level')} options={LEVELS} />
            <Select label="Difficulty" value={f.diff} onChange={set('diff')} options={DIFFS} />
            <Select label="Sort" value={f.sort} onChange={set('sort')} options={SORTS} />
          </div>
          <div className="grid">
            {list.length ? list.map((r) => <JobCard key={r.id} role={r} />) : (
              <div className="card">
                <h3>No roles match</h3>
                <p className="mu">Clear the search or filters to see all roles.</p>
                <button className="btn o" onClick={() => setF({ ...f, q: '', level: '', diff: '' })}>Clear filters</button>
              </div>
            )}
          </div>
        </>
      )}
    </>
  );
}
