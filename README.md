
# NESA Software Development Practice App

A Next.js practice application for Software Development students. It is organized by subject so students can choose which subject to revise.

## Included subjects
- Algorithm and Programming Fundamentals
- Website Development and Maintenance
- System Analysis and Design
- Web Application Development
- Database Design and Development

## Content volume
- 200 multiple choice questions per subject
- 50 code/descriptive questions per subject
- Total: 1,000 MCQs + 250 open-ended tasks

## Notes
- The **Web Application Development** content is modeled directly from the uploaded NESA paper topics such as PHP terms, HTML forms, SQL operators, loops, cookies, `mysqli_connect()`, `substr()/strpos()`, file handling, and deployment.
- The other subjects are structured in the same revision style so you can start teaching immediately and then refine the bank with exact past papers from those subjects.

## Run locally
```bash
npm install
npm run dev
```

Open `http://localhost:3000`

## Main features
- subject selection dashboard
- MCQ practice with instant answer checking
- code/descriptive practice with sample answers and marking guide
- quick mock exam mode

## Recommended next step
If you want, the next version can add:
- authentication
- student progress saving
- timer per mock paper
- question import from JSON or admin panel
- teacher dashboard
- answer randomization persistence
