export default function QuestionCard({ q, index, total, show, onToggle, onPrev, onNext, bookmarked, completed, onBookmark, onComplete }) {
  return (
    <div className="card">
      <p className="mu">Question {index + 1} of {total}{q.difficulty ? ` · ${q.difficulty}` : ''}</p>
      <h2>{q.q}</h2>
      <button className="btn o" onClick={onToggle}>{show ? 'Hide answer' : 'Show answer'}</button>
      {show && (
        <>
          <p style={{ marginTop: 14 }}>{q.a}</p>
          {q.explain && <p className="mu"><b>In simple words:</b> {q.explain}</p>}
          {q.example && <pre className="ex">{q.example}</pre>}
          <p className="mu"><b>Keywords:</b> {q.keywords}</p>
          <p className="lock"><b>Interview tip:</b> {q.tip}</p>
        </>
      )}
      <div className="row" style={{ marginTop: 14 }}>
        <button className="btn o" disabled={index === 0} onClick={onPrev}>Previous</button>
        <button className="btn o" disabled={index >= total - 1} onClick={onNext}>Next</button>
        <button className="btn o" onClick={onBookmark}>{bookmarked ? 'Remove bookmark' : 'Bookmark'}</button>
        <button className="btn" onClick={onComplete}>{completed ? 'Mark as not done' : 'Mark as completed'}</button>
      </div>
    </div>
  );
}
