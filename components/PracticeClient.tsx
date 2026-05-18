
'use client';

import { useMemo, useState } from 'react';
import { MCQ, OpenEnded, Subject } from '@/lib/data';

type Mode = 'overview' | 'mcq' | 'open' | 'mock';

function shuffle<T>(items: T[]) {
  return [...items].sort(() => Math.random() - 0.5);
}

export default function PracticeClient({ subject }: { subject: Subject }) {
  const [mode, setMode] = useState<Mode>('overview');
  const [mcqIndex, setMcqIndex] = useState(0);
  const [openIndex, setOpenIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [written, setWritten] = useState('');
  const [mockStep, setMockStep] = useState(0);
  const [mockAnswers, setMockAnswers] = useState<Record<number, number>>({});

  const mockQuestions = useMemo(() => {
    return [
      ...shuffle(subject.multipleChoice).slice(0, 15).map((q) => ({ type: 'mcq' as const, q })),
      ...shuffle(subject.openEnded).slice(0, 5).map((q) => ({ type: 'open' as const, q })),
    ];
  }, [subject]);

  const mcq = subject.multipleChoice[mcqIndex];
  const openQ = subject.openEnded[openIndex];
  const mockCurrent = mockQuestions[mockStep];

  const resetMcq = () => {
    setSelected(null);
    setShowAnswer(false);
  };

  const nextMcq = () => {
    setMcqIndex((prev) => (prev + 1) % subject.multipleChoice.length);
    resetMcq();
  };

  const prevMcq = () => {
    setMcqIndex((prev) => (prev - 1 + subject.multipleChoice.length) % subject.multipleChoice.length);
    resetMcq();
  };

  const nextOpen = () => {
    setOpenIndex((prev) => (prev + 1) % subject.openEnded.length);
    setWritten('');
  };

  const prevOpen = () => {
    setOpenIndex((prev) => (prev - 1 + subject.openEnded.length) % subject.openEnded.length);
    setWritten('');
  };

  const mockScore = Object.entries(mockAnswers).filter(([index, answer]) => {
    const item = mockQuestions[Number(index)];
    return item?.type === 'mcq' && (item.q as MCQ).answerIndex === answer;
  }).length;

  return (
    <div className="stack">
      <div className="row">
        <button onClick={() => setMode('overview')} className={mode === 'overview' ? '' : 'secondary'}>Overview</button>
        <button onClick={() => setMode('mcq')} className={mode === 'mcq' ? '' : 'secondary'}>MCQ practice</button>
        <button onClick={() => setMode('open')} className={mode === 'open' ? '' : 'secondary'}>Code & descriptive</button>
        <button onClick={() => setMode('mock')} className={mode === 'mock' ? '' : 'secondary'}>Mock exam</button>
      </div>

      {mode === 'overview' && (
        <div className="grid grid-2">
          <div className="card stack">
            <span className="badge" style={{ background: subject.themeColor, color: 'white' }}>{subject.shortName}</span>
            <h2 style={{ margin: 0 }}>{subject.name}</h2>
            <p className="muted">{subject.description}</p>
            <p className="small muted">This subject includes generated revision content aligned to the style of NESA Software Development papers. Web Application Development follows the uploaded paper most directly.</p>
          </div>
          <div className="card grid grid-2">
            <div>
              <div className="stat">{subject.multipleChoice.length}</div>
              <div className="muted">Multiple choice questions</div>
            </div>
            <div>
              <div className="stat">{subject.openEnded.length}</div>
              <div className="muted">Code & descriptive questions</div>
            </div>
          </div>
        </div>
      )}

      {mode === 'mcq' && (
        <div className="card stack">
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <strong>Question {mcqIndex + 1} / {subject.multipleChoice.length}</strong>
            <span className="badge">MCQ</span>
          </div>
          <div className="progress"><div style={{ width: `${((mcqIndex + 1) / subject.multipleChoice.length) * 100}%` }} /></div>
          <h3 style={{ marginBottom: 0 }}>{mcq.prompt}</h3>
          <div className="stack">
            {mcq.options.map((option, idx) => {
              const classNames = ['option'];
              if (showAnswer && idx === mcq.answerIndex) classNames.push('correct');
              if (showAnswer && selected === idx && idx !== mcq.answerIndex) classNames.push('wrong');
              return (
                <button
                  key={idx}
                  className={classNames.join(' ')}
                  onClick={() => setSelected(idx)}
                  disabled={showAnswer}
                >
                  {String.fromCharCode(65 + idx)}. {option}
                </button>
              );
            })}
          </div>
          <div className="row">
            <button className="secondary" onClick={prevMcq}>Previous</button>
            <button onClick={() => setShowAnswer(true)} disabled={selected === null}>Check answer</button>
            <button className="secondary" onClick={nextMcq}>Next</button>
          </div>
          {showAnswer && (
            <div className="card" style={{ background: '#f8fafc' }}>
              <strong>Correct answer:</strong> {String.fromCharCode(65 + mcq.answerIndex)}<br />
              <span className="muted">{mcq.explanation}</span>
            </div>
          )}
        </div>
      )}

      {mode === 'open' && (
        <div className="card stack">
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <strong>Task {openIndex + 1} / {subject.openEnded.length}</strong>
            <span className="badge">{openQ.kind === 'code' ? 'CODE' : 'DESCRIPTIVE'}</span>
          </div>
          <div className="progress"><div style={{ width: `${((openIndex + 1) / subject.openEnded.length) * 100}%` }} /></div>
          <h3 style={{ marginBottom: 0 }}>{openQ.prompt}</h3>
          <textarea
            placeholder="Student answer area..."
            value={written}
            onChange={(e) => setWritten(e.target.value)}
          />
          <div className="row">
            <button className="secondary" onClick={prevOpen}>Previous</button>
            <button className="secondary" onClick={nextOpen}>Next</button>
          </div>
          <div className="grid grid-2">
            <div className="card" style={{ background: '#f8fafc' }}>
              <strong>Sample answer / revision note</strong>
              <p className="muted">{openQ.sampleAnswer}</p>
            </div>
            <div className="card" style={{ background: '#f8fafc' }}>
              <strong>Marking guide</strong>
              <p className="muted">{openQ.markingGuide}</p>
            </div>
          </div>
        </div>
      )}

      {mode === 'mock' && (
        <div className="card stack">
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <strong>Mock exam ({mockStep + 1} / {mockQuestions.length})</strong>
            <span className="badge">{mockCurrent.type === 'mcq' ? 'MCQ' : 'OPEN'}</span>
          </div>
          <div className="progress"><div style={{ width: `${((mockStep + 1) / mockQuestions.length) * 100}%` }} /></div>

          {mockCurrent.type === 'mcq' ? (
            <>
              <h3 style={{ marginBottom: 0 }}>{mockCurrent.q.prompt}</h3>
              <div className="stack">
                {mockCurrent.q.options.map((option, idx) => (
                  <button
                    key={idx}
                    className={'option ' + (mockAnswers[mockStep] === idx ? 'correct' : '')}
                    onClick={() => setMockAnswers((prev) => ({ ...prev, [mockStep]: idx }))}
                  >
                    {String.fromCharCode(65 + idx)}. {option}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <h3 style={{ marginBottom: 0 }}>{mockCurrent.q.prompt}</h3>
              <textarea placeholder="Write your answer here..." />
              <div className="card" style={{ background: '#f8fafc' }}>
                <strong>Teacher guide</strong>
                <p className="muted">{mockCurrent.q.markingGuide}</p>
              </div>
            </>
          )}

          <div className="row">
            <button className="secondary" onClick={() => setMockStep((s) => Math.max(0, s - 1))} disabled={mockStep === 0}>Previous</button>
            <button onClick={() => setMockStep((s) => Math.min(mockQuestions.length - 1, s + 1))} disabled={mockStep === mockQuestions.length - 1}>Next</button>
          </div>

          {mockStep === mockQuestions.length - 1 && (
            <div className="card" style={{ background: '#f8fafc' }}>
              <strong>Instant MCQ score:</strong> {mockScore} / {mockQuestions.filter((q) => q.type === 'mcq').length}
              <p className="muted small">Open-ended items are left for teacher review or discussion.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
