# Adding interview questions

1. Create `frontend/src/data/questions/<role>.json`. The file name is free; the `role` value must match the role name exactly (for example `Frontend Developer`).
2. Format (`explain` and `example` are optional):

```json
{
  "role": "Frontend Developer",
  "sets": {
    "1": [
      { "q": "Question", "a": "Detailed answer", "explain": "Simple explanation", "example": "code or worked example",
        "keywords": "keyword one, keyword two", "tip": "Interview tip", "difficulty": "Beginner" }
    ],
    "2": [],
    "3": []
  }
}
```

3. Run `cd frontend && npm run check:questions`. It reports missing fields, sets under 15 questions and roles with no file.
4. The dev server picks up new files automatically. A set that has questions becomes purchasable; empty sets show "Coming soon".

## Prompt for generating a role file
> Write interview preparation content for the role "<ROLE>" for Indian freshers and early-career candidates. Return only valid JSON in the format above, with 15 original questions in each of 3 sets. Set 1: fundamentals and common fresher questions. Set 2: intermediate technical or practical and scenario questions with tools. Set 3: advanced, troubleshooting, project and real-world scenario questions. Every question needs a detailed accurate answer, a one-line simple explanation, difficulty, keywords and an interview tip. Add a code or worked example where it helps. Do not claim the questions appear in real interviews. Role-specific questions only, no generic filler.

Review every answer for accuracy before publishing.
