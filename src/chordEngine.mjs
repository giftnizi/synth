import {getChordNotes} from './chords.mjs';
import {playNote} from './engine.mjs';
import {state} from './state.mjs';

export async function playChord(root, quality, config){
	const notes = getChordNotes(root, quality, state.octaveOffset + 4); //resolves names
	const peakGain = 0.2/notes.length; //headroom for multiple voices
	//const perVoiceGain = 0.2/notes.length;
	for (const note of notes){
		playNote(note, {...config, peakGain}); //a singular call per voice
	}
}

//this is the potential driver or engine for chords shifting
