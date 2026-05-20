import KeySelector from "./KeySelector";
import SavedSongs from "./SavedSongs";

export default function Sidebar({
  songTitle,
  setSongTitle,
  saveSong,
  currentSongId,
  createNewSong,
  savedSongs,
  loadSong,
  deleteSong,
  availableKeys,
  selectedKey,
  setSelectedKey,
  chordStyle,
  setChordStyle,
  tempo,
  setTempo,
  playbackPattern,
  setPlaybackPattern,
}) {
  return (
    <aside className="sidebar">
      <a href="/" className="logo-block">
        <div className="logo-icon">♪</div>

        <div>
          <h1>Song Sketch</h1>
          <p>Build quick chord ideas.</p>
        </div>
      </a>

      <section className="panel song-title-section">
        <label htmlFor="song-title">Song title</label>

        <input
          id="song-title"
          type="text"
          value={songTitle}
          onChange={(e) => setSongTitle(e.target.value)}
          placeholder="My new song"
        />

        <div className="song-save-actions">
          <button className="primary-btn" onClick={saveSong}>
            {currentSongId ? "Update song" : "Save song"}
          </button>

          <button className="secondary-btn" onClick={createNewSong}>
            New song
          </button>
        </div>

        {currentSongId && <p className="editing-status">Editing saved song</p>}
      </section>

      <section className="panel">
        <KeySelector
          availableKeys={availableKeys}
          selectedKey={selectedKey}
          setSelectedKey={setSelectedKey}
        />

        <div className="control-group">
          <span>Chord style</span>

          <div className="segmented-control">
            <button
              className={chordStyle === "basic" ? "active" : ""}
              onClick={() => setChordStyle("basic")}
            >
              Basic
            </button>

            <button
              className={chordStyle === "extended" ? "active" : ""}
              onClick={() => setChordStyle("extended")}
            >
              Extended
            </button>
          </div>
        </div>

        <div className="tempo-control">
          <span>Tempo</span>

          <div className="tempo-stepper">
            <button onClick={() => setTempo((prev) => Math.max(50, prev - 1))}>
              −
            </button>

            <div className="tempo-display">
              <strong>{tempo}</strong>
              <small>BPM</small>
            </div>

            <button onClick={() => setTempo((prev) => Math.min(180, prev + 1))}>
              +
            </button>
          </div>
        </div>

        <div className="control-group">
          <span>Playback</span>

          <div className="segmented-control">
            <button
              className={playbackPattern === "pulse" ? "active" : ""}
              onClick={() => setPlaybackPattern("pulse")}
            >
              Pulse
            </button>

            <button
              className={playbackPattern === "held" ? "active" : ""}
              onClick={() => setPlaybackPattern("held")}
            >
              Held
            </button>
          </div>
        </div>
      </section>

      <SavedSongs
        savedSongs={savedSongs}
        loadSong={loadSong}
        deleteSong={deleteSong}
      />
    </aside>
  );
}
