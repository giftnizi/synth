
//importing the freq converter & octave shifter from the local ES module with synth/src
import {shiftNoteOctave} from './note.mjs'; //removed note to freq since its within engine.mjs
import {state} from './state.mjs'; // this includes the octaveOffset
import {playNote} from './engine.mjs'; //contains the audio context logic
import {setupKeyboard} from './keyboard.mjs'; //contains the notes linked to each keyboard key
import {currentConfig, setupControls} from './ui.mjs' //wires up the ui controls

//mapping keyboard notes lowercase to note names
//keeping this play button for testing, just incase we need to debug using it
playBtn.addEventListener('click', () => {
	playNote('A4', currentConfig()); //testing if it works
});

//keyboard: a key was pressed. shift by current octave, play with whatever waveform/filter the UI is showing.
setupKeyboard((noteName) => {
  const shifted = shiftNoteOctave(noteName, state.octaveOffset);
  playNote(shifted, currentConfig());
});

//ui: wiring the play button and the octave buttons
setupControls({
	onPlayClick () => playNote('A4', currentConfig()),
	onOctaveChange: (newOffset) => {
		state.octaveOffset = newOffset;
	},
});
