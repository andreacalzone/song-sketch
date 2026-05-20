const barOptions = [0.25, 0.5, 1, 2, 4, 8];

function formatBars(value) {
  if (value === 0.25) return "1/4 bar";
  if (value === 0.5) return "1/2 bar";
  if (value === 1) return "1 bar";

  return `${value} bars`;
}

export default function Progression({
  title,
  progression,
  removeChord,
  moveChordLeft,
  moveChordRight,
  clearProgression,
  removeSection,
  canRemoveSection,
  activeChordIndex,
  updateChordBars,
}) {
  const progressionText = progression
    .map((chord) => `${chord.name} (${formatBars(chord.bars || 1)})`)
    .join(" – ");

  return (
    <div className="progression-section">
      <div className="progression-header">
        <h2>{title}</h2>

        <div className="progression-header-actions">
          {progression.length > 0 && (
            <button className="clear-btn" onClick={clearProgression}>
              Clear chords
            </button>
          )}

          {canRemoveSection && (
            <button className="remove-section-btn" onClick={removeSection}>
              Remove section
            </button>
          )}
        </div>
      </div>

      {progression.length === 0 ? (
        <p>No chords added yet.</p>
      ) : (
        <>
          <p className="progression-text">{progressionText}</p>

          <div className="progression-list">
            {progression.map((chord, index) => (
              <div
                key={`${chord.id}-${index}`}
                className={
                  index === activeChordIndex
                    ? "progression-chord playing"
                    : "progression-chord"
                }
              >
                <div>
                  <strong>{chord.name}</strong>

                  <div className="bar-control">
                    <label>
                      Length:
                      <select
                        value={chord.bars || 1}
                        onChange={(e) =>
                          updateChordBars(index, Number(e.target.value))
                        }
                      >
                        {barOptions.map((option) => (
                          <option key={option} value={option}>
                            {formatBars(option)}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                </div>

                <div className="progression-actions">
                  <button
                    onClick={() => moveChordLeft(index)}
                    disabled={index === 0}
                  >
                    ←
                  </button>

                  <button
                    onClick={() => moveChordRight(index)}
                    disabled={index === progression.length - 1}
                  >
                    →
                  </button>

                  <button
                    className="remove-btn"
                    onClick={() => removeChord(index)}
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}