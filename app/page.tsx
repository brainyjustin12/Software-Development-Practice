
import SubjectCard from '@/components/SubjectCard';
import { subjects } from '@/lib/data';

export default function HomePage() {
  const totalMcq = subjects.reduce((sum, subject) => sum + subject.multipleChoice.length, 0);
  const totalOpen = subjects.reduce((sum, subject) => sum + subject.openEnded.length, 0);

  return (
    <main className="stack">
      <section className="hero stack">
        <span className="badge" style={{ width: 'fit-content', background: '#fdba74', color: '#7c2d12' }}>Teacher-ready starter app</span>
        <h1 style={{ margin: 0, fontSize: 42 }}>Software Development exam practice in one Next.js application</h1>
        <p style={{ maxWidth: 850, color: '#cbd5e1' }}>
          Students can choose a subject, practice multiple choice questions, answer descriptive and code tasks, and attempt quick mock exams.
          The Web Application Development subject follows the style and topics visible in the uploaded NESA paper.
        </p>
        <div className="row">
          <div className="card" style={{ minWidth: 180 }}>
            <div className="stat">{subjects.length}</div>
            <div className="muted">Subjects</div>
          </div>
          <div className="card" style={{ minWidth: 180 }}>
            <div className="stat">{totalMcq}</div>
            <div className="muted">MCQs</div>
          </div>
          <div className="card" style={{ minWidth: 180 }}>
            <div className="stat">{totalOpen}</div>
            <div className="muted">Code & descriptive</div>
          </div>
        </div>
      </section>

      <section className="grid grid-3">
        {subjects.map((subject) => <SubjectCard key={subject.slug} subject={subject} />)}
      </section>

      <section className="card stack">
        <h2 style={{ marginBottom: 0 }}>Included subjects</h2>
        <ul className="muted">
          {subjects.map((subject) => (
            <li key={subject.slug}><strong>{subject.name}</strong> — {subject.multipleChoice.length} MCQs and {subject.openEnded.length} open-ended tasks</li>
          ))}
        </ul>
      </section>
    </main>
  );
}
