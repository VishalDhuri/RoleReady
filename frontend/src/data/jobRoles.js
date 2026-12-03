import { CATEGORIES } from './categories.js';

const LEVELS = ['Fresher', '0–2 years', 'All levels'];
const DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced'];

export const jobRoles = [];
CATEGORIES.forEach(([category, list]) => {
  list.split(',').forEach((name) => {
    const id = jobRoles.length;
    jobRoles.push({ id, name, category, level: LEVELS[id % 3], difficulty: DIFFICULTIES[id % 3 === 2 ? 1 : (id % 2) * 2] });
  });
});
