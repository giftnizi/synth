import {noteToFreq} from './note.mjs';

//audiocontext created lazily on a first call
//browser refuse to start audio without user gesture so this must be triggered from a click or a key press not a page load
let audioCtx = null; //using a single audiocontect refernce this time, soo that we dont spawn multiple nor unlimited all at once

//filter presets below
//decided to define adjustable filter preset at module scope, being they wont be recreated on each keypress
const FILTER_PRESET = {
	lowpass: {freq: 1500, q: 1.5},
	highpass: {freq: 350, q: 2.0},
	bandpass: {freq: 700, q: 2.5},
	notch: {freq: 1000, q: 4.0}
}; //this is a object literal

//this logic is used to check wether audio has been said to play after clicking the button
//creating the audio context, resume if suspended. playnote call passes through here so we only need one
export async function ensureAudioContext() {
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
export async function playNote(noteName, config) {
	const ctx = await ensureAudioContext();
	const now = ctx.currentTime; //this tells the sound should play (when pressed) then and for one second
	const freq = noteToFreq(noteName); // this is used to convert note labels into Hertz	

	//creating the osc and reading  the chosen waveform from the burger or drop down menu within index.html
	const osc = ctx.createOscillator();
	osc.type = config.waveform;
	osc.frequency.setValueAtTime(freq, now);
	
	//create a lowpass filter node to remove high frequencies
	const filter = ctx.createBiquadFilter();
	filter.type = config.filterType; //this is adjustable in object literal const filterPreset). lower is warm/muffled, higher is bright/harsher
	//type is chosen by user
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
