
//importing the freq converter & octave shifter from the local ES module with synth/src
import {noteToFreq, shiftNoteOctave} from './note.mjs';
import {state} from './state.mjs'; // this includes the octaveOffset
//this section of code grabs the delcared ui controls within the index.html file
const playBtn = document.getElementById('play-btn');
const waveSelect = document.getElementById('waveform-select');
const filterSelect = document.getElementById('filter-type');

//decided to define adjustable filter preset at module scope, being they wont be recreated on each keypress
const FILTER_PRESET = {
	lowpass: {freq: 1500, q: 1.5},
	highpass: {freq: 350, q: 2.0},
	bandpass: {freq: 700, q: 2.5},
	notch: {freq: 1000, q: 4.0}
}; //this is a object literal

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

let audioCtx = null; //using a single audiocontect refernce this time, soo that we dont spawn multiple nor unlimited all at once
//let octaveOffset = 0; //moveed to src/sate.mjs

//this logic is used to check wether audio has been said to play after clicking the button
async function ensureAudioContext() {
	//it created the audiocontext after the first press
	if (!audioCtx){
		audioCtx = new AudioContext();
	}
	//resumes the state if the browser starts ina a "suspended" state
	if (audioCtx.state === "suspended"){
		await audioCtx.resume();
	}
	return audioCtx;
}

//we use async function because =>{} cannot be directly named in their signature they need a const or let
async function playNote(noteName) {
	const ctx = await ensureAudioContext();
	const now = ctx.currentTime; //this tells the sound should play (when pressed) then and for one second
	const freq = noteToFreq(noteName); // this is used to convert note labels into Hertz	

	//creating the osc and reading  the chosen waveform from the burger or drop down menu within index.html
	const osc = ctx.createOscillator();
	osc.type = waveSelect.value;
	osc.frequency.setValueAtTime(freq, now);
	
	//create a lowpass filter node to remove high frequencies
	const filter = ctx.createBiquadFilter();
	filter.type = filterSelect.value; //this code sets where the cutoff frequency is in hz (adjustable in object literal const filterPreset). lower is warm/muffled, higher is bright/harsher
	//fall back to lowpass incase an unknown value appeaars of filterpresets
	const preset = FILTER_PRESET[filter.type] ?? FILTER_PRESET.lowpass;
	filter.frequency.setValueAtTime(preset.freq, now);
	filter.Q.setValueAtTime(preset.q, now); //setting the resonance, how harsh or agressice the filter takes effect at the cutoff value. 1 is gentle, higher is more emphasized

	//creating gain node schedule attack/hold/release envelope,  which puts an output level
	const gain = ctx.createGain();
	//working on th envelope of the audioCtx (NB Keep attack + release smaller than duration)
	const peakGain = 0.2;	//highest volume output
	const attack = 0.02;	//fade in length
	const release = 0.03;	//fade out before the note ends
	const duration = 1.0;	//total audioCtx length/duration
	//math to automatically adjust the audio envolope being you change the attack release and duration
	const releaseStart = now + Math.max(attack, duration - release);
	const releaseEnd = now + duration;

	//now is 0.00s and we ramp up to peakGain see const to adjust value
	gain.gain.setValueAtTime(0, now);
	gain.gain.linearRampToValueAtTime(peakGain, now + attack);
	//holding peakGain and fadinf out, essentiall ramp down to 0
	gain.gain.setValueAtTime(peakGain, releaseStart);
	gain.gain.linearRampToValueAtTime(0, releaseEnd);
		
	//adjusted such that connecting is osc >> filter >> gain >> output
	osc.connect(filter).connect(gain).connect(ctx.destination); //caught the error which led to audio not playing

	//start from now to a trail of silmce that happens after releaseEnd
	osc.start(now);
	osc.stop(releaseEnd + 0.02);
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
	playNote('A4'); //testing if it works
});

//plays the note after it being pressed on the keyboard (doesnt continues play the note when the key is held)
window.addEventListener('keydown', (event) => {
	if (event.repeat){
		return; //caught a typo here, it was returun before
	}
	const noteName = KEY_TO_NOTE[event.key.toLowerCase()];
	if (noteName) {
		const shiftedNote = shiftNoteOctave(noteName, state.octaveOffset); //newly added to apply when a note is triggered
		playNote(shiftedNote);
	}
});
