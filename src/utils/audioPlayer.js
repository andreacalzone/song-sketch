import * as Tone from "tone";

let synth = null;
let activeTimeouts = [];

function getSynth() {
  if (!synth) {
    synth = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: "sine" },
      envelope: {
        attack: 0.02,
        decay: 0.2,
        sustain: 0.35,
        release: 0.5,
      },
    }).toDestination();
  }

  return synth;
}

function addOctaveToNotes(notes, octave = 4) {
  return notes.map((note) => `${note}${octave}`);
}

export function stopPlayback(onChordChange) {
  activeTimeouts.forEach((timeoutId) => clearTimeout(timeoutId));
  activeTimeouts = [];

  if (synth) {
    synth.releaseAll();
  }

  if (onChordChange) {
    onChordChange(null);
  }
}

export async function playChordProgression(
  chords,
  bpm = 90,
  playbackPattern = "held",
  onChordChange
) {
  if (!chords || chords.length === 0) return;

  await Tone.start();

  stopPlayback(onChordChange);

  const player = getSynth();

  const beatDuration = 60 / bpm;
  const barDuration = beatDuration * 4;

  let currentDelayMs = 0;

  chords.forEach((chord, index) => {
    const bars = chord.bars || 1;
    const chordDuration = barDuration * bars;
    const chordDurationMs = chordDuration * 1000;

    const timeoutId = setTimeout(() => {
      const notes = addOctaveToNotes(chord.notes);

      if (onChordChange) {
        onChordChange(index);
      }

      if (playbackPattern === "pulse") {
        const pulseCount = Math.max(1, Math.round(bars * 4));

        for (let i = 0; i < pulseCount; i++) {
          const pulseTimeout = setTimeout(() => {
            player.triggerAttackRelease(notes, beatDuration * 0.7);
          }, i * beatDuration * 1000);

          activeTimeouts.push(pulseTimeout);
        }
      } else {
        player.triggerAttackRelease(notes, chordDuration);
      }
    }, currentDelayMs);

    activeTimeouts.push(timeoutId);

    currentDelayMs += chordDurationMs;
  });

  const resetTimeout = setTimeout(() => {
    if (onChordChange) {
      onChordChange(null);
    }
  }, currentDelayMs);

  activeTimeouts.push(resetTimeout);
}