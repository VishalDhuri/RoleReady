import { questionBank } from '../data/questions.js';
import { jobRoles } from '../data/jobRoles.js';

export const getQuestions = (roleName, set) => (questionBank[roleName] || {})[set] || [];
export const isLive = (role) => !!questionBank[role.name];
export const isTech = (role) => role.category === 'Technology' || role.category === 'Data & Analytics';

export function progress(order, done) {
  const n = getQuestions(jobRoles[order.role].name, order.set).length || 1;
  return Math.round((Object.values(done[order.id] || {}).filter(Boolean).length / n) * 100);
}

export const countMarked = (map) =>
  Object.values(map).reduce((a, b) => a + Object.values(b).filter(Boolean).length, 0);

export function filterRoles(roles, { tab, q, level, diff, sort }) {
  let list = roles.filter((r) =>
    (tab === 'All Roles' || r.category === tab) && (!level || r.level === level) &&
    (!diff || r.difficulty === diff) && r.name.toLowerCase().includes(q.toLowerCase()));
  if (sort === 'new') list = list.slice().reverse();
  if (sort === 'pop') list = list.slice().sort((a, b) => isLive(b) - isLive(a));
  return list;
}
