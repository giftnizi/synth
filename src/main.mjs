//importing the freq converter & octave shifter from the local ES module with synth/src
import {shiftNoteOctave} from './note.mjs'; //removed note to freq since its within engine.mjs
import {state} from './state.mjs'; // this includes the octaveOffset
import {playNote} from './engine.mjs'; //contains the audio context logic
import {setupKeyboard} from './keyboard.mjs'; //contains the notes linked to each keyboard key
import {currentConfig, setupControls} from './ui.mjs' //wires up the ui controls
//keyboard: a key was pressed. shift by current octave, play with whatever waveform/filter the UI is showing.
setupKeyboard((noteName) => {
  const shifted = shiftNoteOctave(noteName, state.octaveOffset);
  playNote(shifted, currentConfig());
});
//ui: wiring the play button and the octave buttons
setupControls({
	onPlayClick: () => playNote('A4', currentConfig()),
	onOctaveChange: (newOffset) => {
		state.octaveOffset = newOffset;
	},
});
//main.mjs  ->  note.mjs, engine.mjs, state.mjs, keyboard.mjs, ui.mjs
//engine.mjs -> note.mjs
//keyboard.mjs -> (nothing)
//ui.mjs -> (nothing)
//state.mjs -> (nothing)
//note.mjs -> (nothing)
