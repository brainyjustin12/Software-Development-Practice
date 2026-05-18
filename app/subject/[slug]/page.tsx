
import { notFound } from 'next/navigation';
import PracticeClient from '@/components/PracticeClient';
import { getSubject } from '@/lib/data';

export default function SubjectPage({ params }: { params: { slug: string } }) {
  const subject = getSubject(params.slug);
  if (!subject) return notFound();

  return (
    <main className="stack">
      <section className="hero" style={{ background: `linear-gradient(135deg, ${subject.themeColor}, #0f172a)` }}>
        <span className="badge" style={{ background: 'rgba(255,255,255,0.15)', color: 'white' }}>{subject.shortName}</span>
        <h1 style={{ marginBottom: 8 }}>{subject.name}</h1>
        <p style={{ color: '#e2e8f0', maxWidth: 860 }}>{subject.description}</p>
      </section>
      <PracticeClient subject={subject} />
    </main>
  );
}
