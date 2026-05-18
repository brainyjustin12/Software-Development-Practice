
import Link from 'next/link';
import { Subject } from '@/lib/data';

export default function SubjectCard({ subject }: { subject: Subject }) {
  return (
    <div className="card stack">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <span className="badge" style={{ background: subject.themeColor, color: 'white' }}>{subject.shortName}</span>
        <span className="small muted">{subject.multipleChoice.length} MCQs • {subject.openEnded.length} open-ended</span>
      </div>
      <div>
        <h3 style={{ marginBottom: 8 }}>{subject.name}</h3>
        <p className="muted">{subject.description}</p>
      </div>
      <div className="row">
        <Link href={`/subject/${subject.slug}`} className="button">Open subject</Link>
      </div>
    </div>
  );
}
