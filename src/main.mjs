//importing the freq converter & octave shifter from the local ES module with synth/src
import {shiftNoteOctave} from './note.mjs'; //removed note to freq since its within engine.mjs
import {state} from './state.mjs'; // this includes the octaveOffset
import {playNote} from './engine.mjs'; //contains the audio context logic
import {setupKeyboard} from './keyboard.mjs'; //contains the notes linked to each keyboard key
import {currentConfig, setupControls} from './ui.mjs'; //wires up the ui controls added a semicolon
import {playChord} from './chordEngine.mjs'; // pulls the amateur chord engine for testing
import {renderPalette} from './palette.mjs'; //this is for index.html to obtain the id
import {renderGrid} from './progression.mjs';

//keyboard: a key was pressed. shift by current octave, play with whatever waveform/filter the UI is showing.
setupKeyboard((noteName) => {
  const shifted = shiftNoteOctave(noteName, state.octaveOffset);
  playNote(shifted, currentConfig());
});
//ui: wiring the play button and the octave buttons
setupControls({
	onPlayClick: () => playNote(shiftNoteOctave('A4', state.octaveOffset), currentConfig()),
	onChordClick: () => playChord('A', 'minor', currentConfig()),
	//playbutton and playChord now respects octave shifting
	onOctaveChange: (newOffset) => {
		state.octaveOffset = newOffset;
	},
});

renderGrid(document.getElementById('progression-grid'));
//index.html chord-palette logic
renderPalette(
	document.getElementById('chord-palette'),
	(root, quality) => playChord(root, quality, currentConfig()) //(root, quality) ---same signature makePad fires
	//which then hands them to playChord along with the current waveform and filter within engine 
);
//main.mjs  ->  note.mjs, engine.mjs, state.mjs, keyboard.mjs, ui.mjs
//engine.mjs -> note.mjs
//keyboard.mjs -> (nothing)
//ui.mjs -> (nothing)
//state.mjs -> (nothing)
//note.mjs -> (nothing)

//window.playChord = playChord;
//window.currentConfig = currentConfig; //was used to test the chord functionality
