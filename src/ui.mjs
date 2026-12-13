//direct object model which is grabbed the moment the module is loaded

//this section of code grabs the delcared ui controls within the index.html file
const playBtn = document.getElementById('play-btn');
const waveSelect = document.getElementById('waveform-select');
const filterSelect = document.getElementById('filter-type');
const octaveButtons = document.querySelectorAll('.octave-btn'); //logic for octave shifter connected to both src/note.mjs (math) and style.css (visible toggle);
const chordBtn = document.getElementById('chord-test');
//reads the current UI select values into a config object for playNote. its called on every play, so its always reflecting to the latest UI state
export function currentConfig() {
  return {
    waveform: waveSelect.value,
    filterType: filterSelect.value,
  };
}

//Wires up all UI controls. Calls in this structure:
export function setupControls({onPlayClick, onChordClick, onOctaveChange}){
//onPlayClick() - when the play button is clicked
//onChordClick() - when the chord button is clicked
//onOctaveChange(newOffset) - when an octave button is clicked, AFTER the active state has been updated visually
	playBtn.addEventListener('click', () => onPlayClick());
	chordBtn.addEventListener('click', () => onChordClick()); //added for chord testing
	
	octaveButtons.forEach((btn) => {
	//missed paranethesis on 'btn'
		btn.addEventListener('click', () =>{
			const newOffset = Number(btn.dataset.octave);
			octaveButtons.forEach((b) => {
			//missed paranethesis on 'b'
				const active = b === btn;
				b.classList.toggle('is-active', active);
				b.setAttribute('aria-pressed', String(active));
			});
			onOctaveChange(newOffset);
		});
	});
}

//This module knows nothing about audio — main.mjs decides what to do with these events.
