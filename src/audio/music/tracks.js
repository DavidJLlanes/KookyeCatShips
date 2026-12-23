/**
 * Música original: cada pista son compases de 16 pasos. Los números son semitonos sobre `root`
 * y `_` es silencio. `chords` desplaza cada compás.
 */
const _ = null;

export const TRACKS = {
  calm: { bpm: 76, root: 110, chords: [0, -4, 3, -2], drums: false,
    bass: [0, _, _, _, _, _, _, _, 7, _, _, _, _, _, _, _],
    lead: [12, _, 19, _, 24, _, 19, _, 15, _, 19, _, 22, _, 19, _] },
  combat: { bpm: 132, root: 110, chords: [0, 0, -4, -2], drums: true,
    bass: [0, _, 0, 12, 0, _, 0, 12, 0, _, 0, 12, 0, 7, 10, 12],
    lead: [24, _, _, 22, _, _, 19, _, 24, _, 27, _, 26, _, 22, _] },
  boss: { bpm: 150, root: 98, chords: [0, 1, 0, -2], drums: true,
    bass: [0, 0, 12, 0, 1, 0, 12, 0, 0, 0, 12, 0, 6, 5, 3, 1],
    lead: [24, _, 25, _, 30, _, 25, _, 24, 25, 30, 31, 36, _, 31, _] },
};
export const freq = (root, semitones) => root * 2 ** (semitones / 12);
