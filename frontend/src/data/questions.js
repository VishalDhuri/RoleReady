export const SETS = ["", "Set 1: Fundamentals", "Set 2: Technical round", "Set 3: Advanced round"];

// Every file in ./questions/*.json is loaded automatically (see QUESTIONS.md):
// { "role": "<exact role name>", "sets": { "1": [ {question}, ... ], "2": [...], "3": [...] } }
const files = import.meta.glob('./questions/*.json', { eager: true, import: 'default' });

export const questionBank = {};
Object.values(files).forEach((f) => { questionBank[f.role] = f.sets; });
