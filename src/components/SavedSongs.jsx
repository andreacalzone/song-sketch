export default function SavedSongs({
  savedSongs,
  loadSong,
  deleteSong,
}) {
  return (
    <section className="saved-songs">
      <h2>Saved songs</h2>

      {savedSongs.length === 0 ? (
        <p>No saved songs yet.</p>
      ) : (
        <div className="saved-song-list">
          {savedSongs.map((song) => (
            <div
              key={song.id}
              className="saved-song-card"
            >
              <span>{song.title}</span>

              <div className="saved-song-actions">
                <button onClick={() => loadSong(song)}>
                  Load
                </button>

                <button
                  className="delete-song-btn"
                  onClick={() => deleteSong(song.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}