export default function SongSections({
  sections,
  activeSectionId,
  setActiveSectionId,
  defaultSections,
  addSection,
  customSectionName,
  setCustomSectionName,
  handleAddCustomSection,
}) {
  return (
    <section className="card song-sections">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Step 1</p>
          <h2>Song sections</h2>
        </div>
      </div>

      {sections.length === 0 ? (
        <p className="empty-message">Add a song section to get started.</p>
      ) : (
        <div className="section-buttons">
          {sections.map((section) => (
            <button
              key={section.id}
              className={
                section.id === activeSectionId
                  ? "section-tab active"
                  : "section-tab"
              }
              onClick={() => setActiveSectionId(section.id)}
            >
              {section.name}
            </button>
          ))}
        </div>
      )}

      <div className="add-section-buttons">
        {defaultSections.map((sectionName) => (
          <button key={sectionName} onClick={() => addSection(sectionName)}>
            + {sectionName}
          </button>
        ))}
      </div>

      <form className="custom-section-form" onSubmit={handleAddCustomSection}>
        <input
          type="text"
          value={customSectionName}
          onChange={(e) => setCustomSectionName(e.target.value)}
          placeholder="Custom section name"
        />

        <button type="submit">+ Add custom</button>
      </form>
    </section>
  );
}