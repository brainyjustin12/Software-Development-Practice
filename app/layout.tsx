
import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'NESA Software Development Practice',
  description: 'Practice application for Software Development subjects with MCQs, code tasks, and descriptive revision.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: 16 }}>
            <Link href="/" className="row" style={{ fontWeight: 800 }}>
              <span>📘</span>
              <span>NESA Software Development Practice</span>
            </Link>
            <div className="row small muted">
              <span>5 subjects</span>
              <span>•</span>
              <span>1,000 MCQs</span>
              <span>•</span>
              <span>250 open-ended tasks</span>
            </div>
          </div>
          {children}
        </div>
      </body>
    </html>
  );
}
