function formatBars(value) {
  if (value === 0.25) return "1/4 bar";
  if (value === 0.5) return "1/2 bar";
  if (value === 1) return "1 bar";

  return `${value} bars`;
}

export default function FullSongView({
  sections,
  activeSectionId,
  setActiveSectionId,
  playFullSong,
  handleStopPlayback,
  moveSectionUp,
  moveSectionDown,
  duplicateSection,
  removeSection,
  handleDragStart,
  handleDragOver,
  handleDrop,
  activePlaybackSectionId,
  activeChordIndex,
}) {
  if (sections.length === 0) return null;

  return (
    <section className="card full-song-view">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Arrangement</p>
          <h2>Full song</h2>
        </div>

        <div className="playback-controls">
          <button onClick={playFullSong}>Play full song</button>
          <button onClick={handleStopPlayback}>Stop</button>
        </div>
      </div>

      <div className="full-song-sections">
        {sections.map((section, index) => (
          <div
            key={section.id}
            className={
              section.id === activeSectionId
                ? "song-section-card active"
                : "song-section-card"
            }
            draggable
            onDragStart={() => handleDragStart(section.id)}
            onDragOver={handleDragOver}
            onDrop={() => handleDrop(section.id)}
          >
            <div className="song-section-card-header">
              <h3>{section.name}</h3>

              <div className="song-section-actions">
                <button
                  onClick={() => moveSectionUp(index)}
                  disabled={index === 0}
                >
                  ↑
                </button>

                <button
                  onClick={() => moveSectionDown(index)}
                  disabled={index === sections.length - 1}
                >
                  ↓
                </button>

                <button onClick={() => setActiveSectionId(section.id)}>
                  Edit
                </button>

                <button onClick={() => duplicateSection(section.id)}>
                  Copy
                </button>
                <button
                  className="delete-section-btn"
                  onClick={() => removeSection(section.id)}
                >
                  Delete
                </button>
              </div>
            </div>

            {section.chords.length === 0 ? (
              <p>No chords yet</p>
            ) : (
              <div className="full-song-chord-row">
                {section.chords.map((chord, chordIndex) => (
                  <span
                    key={`${section.id}-${chord.id}-${chordIndex}`}
                    className={
                      activePlaybackSectionId === section.id &&
                      activeChordIndex === chordIndex
                        ? "full-song-chord playing"
                        : "full-song-chord"
                    }
                  >
                    {chord.name}
                    <small>{formatBars(chord.bars || 1)}</small>
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
