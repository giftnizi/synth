import {PITCH_OFFSETS} from './note.mjs'; //get chords would read the semitone numbers instead of repeating the 0-11
//Semitone intervals that are measured upward from a chords root note. where the root note is (0)
export const CHORD_INTERVALS = { //typo was found as CHORD_INTVERVALS
	major: [0, 4, 7], //example with Cmaj C=0, E=4, G=7
	minor: [0, 3, 7],
	dim: [0, 3, 6],
	maj7: [0, 4, 7, 11], //typo here, was originally '.' instead of ','
	min7: [0, 3, 7, 10],
};

//clockise cirle of fithd using the majot roots, each step moves up a fifth or 7 semitones.
export const CIRCLE_OF_FIFTHS_MAJORS = [
	'C', 'G', 'D', 'A', 'E', 'B', 'F#', 'Db', 'Ab', 'Eb', 'Bb', 'F',
]; //was missing two notes which broke the logical circle D and Bb

//relative minor paired in order wwith the circle of fifths shown above
export const CIRCLE_OF_FIFTHS_MINORS = [ //typo was FIFTHD instead of FIFTHS
	'A', 'E', 'B', 'F#', 'C#', 'G#', 'D#', 'Bb', 'F', 'C', 'G', 'D',
];//so i removed the inconsistency that carries an "m" here so that with pallete mjs, it could iterate both instead of having two palettes, its a circle after all.
//this only contains the relavant logic into how to build chords, which notes make up chords

//incas
const CHROMATIC_SHARPS = [ // was missing an '='
	'C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B',
];//we need chromatic sharps because once we add the root and semitoneStep plus baseOctave * 12 we end up with a number
//After the math adds semitones and gives a number between 0 and 11 (for example, 11 for a major 7th above C),
//CHROMATIC_SHARPS[11] looks up the name at index 11 ('B') so the function can return 'B4' instead of '114'.

export function getChordNotes(root, quality = 'major', baseOctave = 4){
	const intervals = CHORD_INTERVALS[quality];
	const rootIndex = PITCH_OFFSETS[root];

	if (!intervals){
		throw new Error(`Unknown chord quality "${quality}"`);
	}
	if (rootIndex === undefined){
		throw new Error(`Unknown chord root "${root}"`);
	}
	return intervals.map((semitoneStep) => { //Inner arrow function: runs ONCE per interval (0, 4, 7)
		const absoluteFromC0 = (baseOctave * 12) + rootIndex + semitoneStep;
		const octave = Math.min(7, Math.max(0, Math.floor(absoluteFromC0 / 12)));
		const pitchIndex = ((absoluteFromC0 % 12) + 12) % 12;
		return `${CHROMATIC_SHARPS[pitchIndex]}${octave}`; //caught stray semicolon inside liberal
	});	//The inner return answers: "What should this single item become in the new array?" (e.g., 'C4', then 'E4', then 'G4').
		//The outer return answers: "Once .map() finishes building that new array of notes, hand the whole array back to whoever called getChordNotes."
}
