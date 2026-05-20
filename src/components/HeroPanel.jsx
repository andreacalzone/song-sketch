export default function HeroPanel({
  songTitle,
  playFullSong,
  handleStopPlayback,
}) {
  return (
    <section className="hero-panel">
      <div>
        <p className="eyebrow">Chord progression builder</p>
        <h2>{songTitle || "Untitled song"}</h2>
        <p>
          Choose a section, add chords, arrange your song and play it back.
        </p>
      </div>

      <div className="hero-actions">
        <button onClick={playFullSong}>Play full song</button>
        <button onClick={handleStopPlayback}>Stop</button>
      </div>
    </section>
  );
}