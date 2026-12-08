
//importing the freq converter & octave shifter from the local ES module with synth/src
import {shiftNoteOctave} from './note.mjs'; //removed note to freq since its within engine.mjs
import {state} from './state.mjs'; // this includes the octaveOffset
import {playNote} from './engine.mjs'; //contains the audio context logic
import {setupKeyboard} from './keyboard.mjs'; //contains the notes linked to each keyboard key


//this section of code grabs the delcared ui controls within the index.html file
const playBtn = document.getElementById('play-btn');
const waveSelect = document.getElementById('waveform-select');
const filterSelect = document.getElementById('filter-type');


//mapping keyboard notes lowercase to note names

//reads the current UI selects
function currentConfig() {
  return {
    waveform: waveSelect.value,
    filterType: filterSelect.value,
  };
}

//logic for octave shifter connected to both src/note.mjs (math) and style.css (visible toggle);
const octaveButtons = document.querySelectorAll('.octave-btn');

octaveButtons.forEach(btn => {
	btn.addEventListener('click', () =>{
		state.octaveOffset = Number(btn.dataset.octave);
		octaveButtons.forEach(b => {
			const active = b === btn;
			b.classList.toggle('is-active', active);
			b.setAttribute('aria-pressed', String(active));
		});
	});
});

//keeping this play button for testing, just incase we need to debug using it
playBtn.addEventListener('click', () => {
	playNote('A4', currentConfig()); //testing if it works
});

//keyboard: a key was pressed. shift by current octave, play with whatever waveform/filter the UI is showing.
setupKeyboard((noteName) => {
  const shifted = shiftNoteOctave(noteName, state.octaveOffset);
  playNote(shifted, currentConfig());
});
