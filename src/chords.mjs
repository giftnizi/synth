//Semitone intervals that are measured upward from a chords root note. where the root note is (0)
export const CHORD_INTERALS = {
	major: [0, 4, 7], //example with Cmaj C=0, E=4, G=7
	minor: [0, 3, 7],
	dim: [0, 3, 6],
	maj7: [0, 4, 7. 11],
	min: [0, 3, 7, 10],
};

//clockise cirle of fithd using the majot roots, each step moves up a fifth or 7 semitones.
export const CIRCLE_OF_FIFTHS_MAJORS = [
	'C', 'G', 'A', 'E', 'B', 'F#', 'Db', 'Ab', 'Eb', 'F',
];

//relative minor paired in order wwith the circle of fifths shown above
export const CIRCLE_OF_FIFTHD_MINORS = [
	'Am', 'Em', 'Bm', 'F#m', 'C#m', 'G#m', 'D#m', 'Bbm', 'Fm', 'Cm', 'Gm', 'Dm',
];

//this only contains the relavant logic into how to build chords, which notes make up chords
