export default function ChordPicker({
  activeSectionId,
  chords,
  addChord,
}) {
  return (
    <section className="card">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Step 2</p>
          <h2>Chord picker</h2>
        </div>
      </div>

      {activeSectionId ? (
        <div className="chords-container">
          {chords.map((chord) => (
            <button
              key={chord.id}
              className="chord-card"
              onClick={() => addChord(chord)}
            >
              <h3>{chord.name}</h3>
              <p>{chord.roman}</p>
              <small>{chord.notes.join(" - ")}</small>
            </button>
          ))}
        </div>
      ) : (
        <p className="empty-message">
          Choose or create a song section before adding chords.
        </p>
      )}
    </section>
  );
}