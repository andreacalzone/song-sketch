import { Key, Chord } from "tonal";

export const availableKeys = [
  "C major",
  "G major",
  "D major",
  "A major",
  "E major",
  "F major",
  "Bb major",
  "Eb major",
  "A minor",
  "E minor",
  "B minor",
  "F# minor",
  "D minor",
  "G minor",
  "C minor",
];

// Hämtar enkla diatoniska ackord i vald tonart
export function getChordsInKey(selectedKey, chordStyle = "basic") {
  if (!selectedKey) return [];

  const [tonic, mode] = selectedKey.split(" ");

  if (mode === "major") {
    const keyData = Key.majorKey(tonic);

    const chords = chordStyle === "extended" ? keyData.chords : keyData.triads;

    return chords.map((chord, index) => ({
      id: `${selectedKey}-${chord}-${index}`,
      name: chord,
      roman: keyData.grades[index],
      notes: Chord.get(chord).notes,
    }));
  }

  if (mode === "minor") {
    const keyData = Key.minorKey(tonic);

    const chords =
      chordStyle === "extended"
        ? keyData.natural.chords
        : keyData.natural.triads;

    return chords.map((chord, index) => ({
      id: `${selectedKey}-${chord}-${index}`,
      name: chord,
      roman: keyData.natural.grades[index],
      notes: Chord.get(chord).notes,
    }));
  }

  return [];
}

// Hämtar noterna i ett ackord, används senare av Tone.js
export function getChordNotes(chordName, octave = 4) {
  const chord = Chord.get(chordName);

  if (!chord.notes.length) return [];

  return chord.notes.map((note) => `${note}${octave}`);
}

// Enkla färdiga pop-progressioner
export const commonProgressions = [
  {
    name: "Popklassiker",
    degrees: [1, 5, 6, 4],
    description: "Vanlig progression i pop: I – V – vi – IV",
  },
  {
    name: "Singer-songwriter",
    degrees: [1, 6, 4, 5],
    description: "Mjuk progression: I – vi – IV – V",
  },
  {
    name: "Melankolisk pop",
    degrees: [6, 4, 1, 5],
    description: "Vanlig känslosam pop: vi – IV – I – V",
  },
  {
    name: "Klassisk rundgång",
    degrees: [1, 4, 5, 1],
    description: "Enkel klassisk progression: I – IV – V – I",
  },
];

// Skapar en progression baserad på skalsteg
export function createProgressionFromDegrees(selectedKey, degrees) {
  const chords = getChordsInKey(selectedKey);

  return degrees.map((degree) => chords[degree - 1]).filter(Boolean);
}
