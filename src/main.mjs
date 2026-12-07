
//importing the freq converter & octave shifter from the local ES module with synth/src
import {shiftNoteOctave} from './note.mjs'; //removed note to freq since its within engine.mjs
import {state} from './state.mjs'; // this includes the octaveOffset
import {playNote} from './engine.mjs';
//this section of code grabs the delcared ui controls within the index.html file
const playBtn = document.getElementById('play-btn');
const waveSelect = document.getElementById('waveform-select');
const filterSelect = document.getElementById('filter-type');


//mapping keyboard notes lowercase to note names
const KEY_TO_NOTE = {
	z: 'C3',
	s: 'C#3',
	x: 'D3',
	d: 'D#3',
	c: 'E3',
	v: 'F3',
	g: 'F#3',
	b: 'G3',
	h: 'G#3',
	n: 'A3',
	j: 'A#3',
	m: 'B3',
	',': 'C4', //Uncaught SyntaxError: Unexpected identifier 'u' i missed adding a comma, removed 'u'
	'8': 'C#4',
	i: 'D4',
	'9': 'D#4',
	o: 'E4',
	p: 'F4',
	'-': 'F#4',
	'[': 'G4',
	'=': 'G#4',
	t: 'A4',
	'6': 'A#4',
	y: 'B4',
} //was trigger happy in adding extra values forgot to put it all in quotations such that i reads as a string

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

//plays the note after it being pressed on the keyboard (doesnt continues play the note when the key is held)
window.addEventListener('keydown', (event) => {
	if (event.repeat){
		return; //caught a typo here, it was returun before
	}
	const noteName = KEY_TO_NOTE[event.key.toLowerCase()];
	if (noteName) {
		const shiftedNote = shiftNoteOctave(noteName, state.octaveOffset); //newly added to apply when a note is triggered
		playNote(shiftedNote, currentConfig);
	}
});
