import { useEffect, useState } from "react";

import "./index.css";

import Sidebar from "./components/Sidebar";
import HeroPanel from "./components/HeroPanel";
import SongSections from "./components/SongSections";
import ChordPicker from "./components/ChordPicker";
import Progression from "./components/Progression";
import FullSongView from "./components/FullSongView";

import { availableKeys, getChordsInKey } from "./utils/chordLogic";

import { playChordProgression, stopPlayback } from "./utils/audioPlayer";

const defaultSections = [
  "Intro",
  "Verse",
  "Pre-chorus",
  "Chorus",
  "Bridge",
  "Middle 8",
  "Outro",
];

function App() {
  const [songTitle, setSongTitle] = useState("");
  const [currentSongId, setCurrentSongId] = useState(null);
  const [savedSongs, setSavedSongs] = useState([]);

  const [selectedKey, setSelectedKey] = useState("");
  const [chordStyle, setChordStyle] = useState("basic");
  const [tempo, setTempo] = useState(90);
  const [playbackPattern, setPlaybackPattern] = useState("pulse");

  const [sections, setSections] = useState([]);
  const [activeSectionId, setActiveSectionId] = useState(null);
  const [customSectionName, setCustomSectionName] = useState("");
  const [draggedSectionId, setDraggedSectionId] = useState(null);

  const [activePlaybackSectionId, setActivePlaybackSectionId] = useState(null);
  const [activeChordIndex, setActiveChordIndex] = useState(null);

  const chords = getChordsInKey(selectedKey, chordStyle);

  const activeSection = sections.find(
    (section) => section.id === activeSectionId,
  );

  useEffect(() => {
    const storedSongs = localStorage.getItem("songSketchSongs");

    if (storedSongs) {
      setSavedSongs(JSON.parse(storedSongs));
    }
  }, []);

  function saveSongsToLocalStorage(updatedSongs) {
    localStorage.setItem("songSketchSongs", JSON.stringify(updatedSongs));
  }

  function saveSong() {
    const trimmedTitle = songTitle.trim();

    if (!trimmedTitle) {
      alert("Please enter a song title before saving.");
      return;
    }

    if (sections.length === 0) {
      alert("Add at least one song section before saving.");
      return;
    }

    const songData = {
      id: currentSongId || crypto.randomUUID(),
      title: trimmedTitle,
      selectedKey,
      chordStyle,
      tempo,
      playbackPattern,
      sections,
      updatedAt: new Date().toISOString(),
    };

    const updatedSongs = currentSongId
      ? savedSongs.map((song) => (song.id === currentSongId ? songData : song))
      : [...savedSongs, songData];

    setSavedSongs(updatedSongs);
    saveSongsToLocalStorage(updatedSongs);
    setCurrentSongId(songData.id);
  }

  function loadSong(song) {
    stopPlayback(resetPlaybackHighlight);

    setCurrentSongId(song.id);
    setSongTitle(song.title);
    setSelectedKey(song.selectedKey || "");
    setChordStyle(song.chordStyle || "basic");
    setTempo(song.tempo || 90);
    setPlaybackPattern(song.playbackPattern || "pulse");
    setSections(song.sections || []);
    setActiveSectionId(song.sections?.[0]?.id || null);
  }

  function deleteSong(songId) {
    const updatedSongs = savedSongs.filter((song) => song.id !== songId);

    setSavedSongs(updatedSongs);
    saveSongsToLocalStorage(updatedSongs);

    if (currentSongId === songId) {
      createNewSong();
    }
  }

  function resetPlaybackHighlight() {
    setActivePlaybackSectionId(null);
    setActiveChordIndex(null);
  }
  function createNewSong() {
    stopPlayback(resetPlaybackHighlight);

    setCurrentSongId(null);
    setSongTitle("");
    setSelectedKey("");
    setChordStyle("basic");
    setTempo(90);
    setPlaybackPattern("pulse");
    setSections([]);
    setActiveSectionId(null);
    setCustomSectionName("");
  }

  function playActiveSection() {
    if (!activeSection || activeSection.chords.length === 0) {
      alert("Add chords to the active section first.");
      return;
    }

    setActivePlaybackSectionId(activeSection.id);

    playChordProgression(
      activeSection.chords,
      tempo,
      playbackPattern,
      (index) => {
        setActivePlaybackSectionId(index === null ? null : activeSection.id);
        setActiveChordIndex(index);
      },
    );
  }

  function playFullSong() {
    const playableChords = [];

    sections.forEach((section) => {
      section.chords.forEach((chord, chordIndex) => {
        playableChords.push({
          ...chord,
          bars: chord.bars || 1,
          sectionId: section.id,
          sectionChordIndex: chordIndex,
        });
      });
    });

    if (playableChords.length === 0) {
      alert("Add chords to the song first.");
      return;
    }

    playChordProgression(
      playableChords,
      tempo,
      playbackPattern,
      (globalIndex) => {
        if (globalIndex === null) {
          resetPlaybackHighlight();
          return;
        }

        const currentChord = playableChords[globalIndex];

        setActivePlaybackSectionId(currentChord.sectionId);
        setActiveChordIndex(currentChord.sectionChordIndex);
      },
    );
  }

  function handleStopPlayback() {
    stopPlayback(resetPlaybackHighlight);
  }

  function addChord(chord) {
    if (!activeSectionId) return;

    const chordWithBars = {
      ...chord,
      bars: 1,
    };

    setSections((prev) =>
      prev.map((section) =>
        section.id === activeSectionId
          ? { ...section, chords: [...section.chords, chordWithBars] }
          : section,
      ),
    );
  }

  function updateChordBars(indexToUpdate, newBars) {
    setSections((prev) =>
      prev.map((section) => {
        if (section.id !== activeSectionId) return section;

        const updatedChords = section.chords.map((chord, index) => {
          if (index !== indexToUpdate) return chord;

          return {
            ...chord,
            bars: newBars,
          };
        });

        return {
          ...section,
          chords: updatedChords,
        };
      }),
    );
  }

  function removeChord(indexToRemove) {
    setSections((prev) =>
      prev.map((section) =>
        section.id === activeSectionId
          ? {
              ...section,
              chords: section.chords.filter(
                (_, index) => index !== indexToRemove,
              ),
            }
          : section,
      ),
    );
  }

  function moveChordLeft(index) {
    if (index === 0) return;

    setSections((prev) =>
      prev.map((section) => {
        if (section.id !== activeSectionId) return section;

        const updatedChords = [...section.chords];

        [updatedChords[index - 1], updatedChords[index]] = [
          updatedChords[index],
          updatedChords[index - 1],
        ];

        return { ...section, chords: updatedChords };
      }),
    );
  }

  function moveChordRight(index) {
    setSections((prev) =>
      prev.map((section) => {
        if (section.id !== activeSectionId) return section;
        if (index === section.chords.length - 1) return section;

        const updatedChords = [...section.chords];

        [updatedChords[index], updatedChords[index + 1]] = [
          updatedChords[index + 1],
          updatedChords[index],
        ];

        return { ...section, chords: updatedChords };
      }),
    );
  }

  function clearProgression() {
    setSections((prev) =>
      prev.map((section) =>
        section.id === activeSectionId ? { ...section, chords: [] } : section,
      ),
    );
  }

  function addSection(sectionName) {
    const newSection = {
      id: crypto.randomUUID(),
      name: sectionName,
      chords: [],
    };

    setSections((prev) => [...prev, newSection]);
    setActiveSectionId(newSection.id);
  }

  function removeSection(sectionId) {
    const updatedSections = sections.filter(
      (section) => section.id !== sectionId,
    );

    setSections(updatedSections);

    if (activeSectionId === sectionId) {
      setActiveSectionId(updatedSections[0]?.id || null);
    }
  }

  function duplicateSection(sectionId) {
    const sectionToCopy = sections.find((section) => section.id === sectionId);

    if (!sectionToCopy) return;

    const sameNameCount = sections.filter((section) =>
      section.name.startsWith(sectionToCopy.name),
    ).length;

    const duplicatedSection = {
      id: crypto.randomUUID(),
      name: `${sectionToCopy.name} ${sameNameCount + 1}`,
      chords: sectionToCopy.chords.map((chord) => ({ ...chord })),
    };

    setSections((prev) => [...prev, duplicatedSection]);
    setActiveSectionId(duplicatedSection.id);
  }

  function moveSectionUp(index) {
    if (index === 0) return;

    setSections((prev) => {
      const updatedSections = [...prev];

      [updatedSections[index - 1], updatedSections[index]] = [
        updatedSections[index],
        updatedSections[index - 1],
      ];

      return updatedSections;
    });
  }

  function moveSectionDown(index) {
    if (index === sections.length - 1) return;

    setSections((prev) => {
      const updatedSections = [...prev];

      [updatedSections[index], updatedSections[index + 1]] = [
        updatedSections[index + 1],
        updatedSections[index],
      ];

      return updatedSections;
    });
  }

  function handleDragStart(sectionId) {
    setDraggedSectionId(sectionId);
  }

  function handleDragOver(e) {
    e.preventDefault();
  }

  function handleDrop(targetSectionId) {
    if (!draggedSectionId || draggedSectionId === targetSectionId) return;

    setSections((prev) => {
      const draggedSection = prev.find(
        (section) => section.id === draggedSectionId,
      );

      if (!draggedSection) return prev;

      const withoutDragged = prev.filter(
        (section) => section.id !== draggedSectionId,
      );

      const targetIndex = withoutDragged.findIndex(
        (section) => section.id === targetSectionId,
      );

      const updatedSections = [...withoutDragged];

      updatedSections.splice(targetIndex, 0, draggedSection);

      return updatedSections;
    });

    setDraggedSectionId(null);
  }

  function handleAddCustomSection(e) {
    e.preventDefault();

    const trimmedName = customSectionName.trim();

    if (!trimmedName) return;

    addSection(trimmedName);
    setCustomSectionName("");
  }

  return (
    <div className="app-shell">
      <Sidebar
        songTitle={songTitle}
        setSongTitle={setSongTitle}
        saveSong={saveSong}
        savedSongs={savedSongs}
        loadSong={loadSong}
        deleteSong={deleteSong}
        availableKeys={availableKeys}
        selectedKey={selectedKey}
        setSelectedKey={setSelectedKey}
        chordStyle={chordStyle}
        setChordStyle={setChordStyle}
        tempo={tempo}
        setTempo={setTempo}
        playbackPattern={playbackPattern}
        setPlaybackPattern={setPlaybackPattern}
        currentSongId={currentSongId}
        createNewSong={createNewSong}
      />

      <main className="workspace">
        <HeroPanel
          songTitle={songTitle}
          playFullSong={playFullSong}
          handleStopPlayback={handleStopPlayback}
        />

        <SongSections
          sections={sections}
          activeSectionId={activeSectionId}
          setActiveSectionId={setActiveSectionId}
          defaultSections={defaultSections}
          addSection={addSection}
          customSectionName={customSectionName}
          setCustomSectionName={setCustomSectionName}
          handleAddCustomSection={handleAddCustomSection}
        />

        <ChordPicker
          activeSectionId={activeSectionId}
          chords={chords}
          addChord={addChord}
        />

        {activeSection && (
          <section className="card">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Step 3</p>
                <h2>Editing: {activeSection.name}</h2>
              </div>

              <div className="playback-controls">
                <button onClick={playActiveSection}>Play section</button>
                <button onClick={handleStopPlayback}>Stop</button>
              </div>
            </div>

            <Progression
              title={activeSection.name}
              progression={activeSection.chords}
              removeChord={removeChord}
              moveChordLeft={moveChordLeft}
              moveChordRight={moveChordRight}
              clearProgression={clearProgression}
              removeSection={() => removeSection(activeSection.id)}
              canRemoveSection={sections.length > 0}
              activeChordIndex={
                activePlaybackSectionId === activeSection.id
                  ? activeChordIndex
                  : null
              }
              updateChordBars={updateChordBars}
            />
          </section>
        )}

        <FullSongView
          sections={sections}
          activeSectionId={activeSectionId}
          setActiveSectionId={setActiveSectionId}
          playFullSong={playFullSong}
          handleStopPlayback={handleStopPlayback}
          moveSectionUp={moveSectionUp}
          moveSectionDown={moveSectionDown}
          duplicateSection={duplicateSection}
          removeSection={removeSection}
          handleDragStart={handleDragStart}
          handleDragOver={handleDragOver}
          handleDrop={handleDrop}
          activePlaybackSectionId={activePlaybackSectionId}
          activeChordIndex={activeChordIndex}
        />
      </main>
    </div>
  );
}

export default App;
