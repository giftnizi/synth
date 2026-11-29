
//importing the freq converter from the local ES module with synth/src
import {noteToFreq} from './note.mjs';

//the attmpt to make the button in the html file play sound script is below

//this specific line grabs the button delcared within the index.html file
const playBtn = document.getElementById('play-btn');

//this specifc line grabs the waveform selectoro within the index.html
const waveSelect = document.getElementById('waveform-select');
//using a single audiocontect refernce this time, soo that we dont spawn multiple nor unlimited all at once
let audioCtx = null;

//this logic is used to check wether audio has been said to play after clicking the button
playBtn.addEventListener('click', async () =>{
	//it created the audiocontext after the first click
	if (!audioCtx){
		audioCtx = new AudioContext();
	}
	//resumes the state if the browser starts ina a "suspended" state
	if (audioCtx.state === "suspended"){
		await audioCtx.resume();
	}	

	//console.log('AudioContext state on play:', audioCtx.state);

	//creating the osc and reading  the chosen waveform from the burger or drop down menu within index.html
	const osc = audioCtx.createOscillator();
	osc.type = waveSelect.value;
	osc.frequency.value = noteToFreq('G4');

	//creating a gain which puts an output level
	const gain = audioCtx.createGain();

	//working on th envelope of the audioCtx (NB Keep attack + release smaller than duration)
	const peakGain = 0.2;	//highest volume output
	const attack = 0.02;	//fade in length
	const release = 0.03;	//fade out before the note ends
	const duration = 1.0;	//total audioCtx length/duration

	//this tells the sound should play (when pressed) then and for one second
	const now = audioCtx.currentTime;

	//math to automatically adjust the audio envolope being you change the attack release and duration
	const releaseStart = now + Math.max(attack, duration - release);
	const releaseEnd = now + duration;

	//now is 0.00s and we ramp up to peakGain see const to adjust value
	gain.gain.setValueAtTime(0, now);
	gain.gain.linearRampToValueAtTime(peakGain, now + attack);

	//holding peakGain and fadinf out, essentiall ramp down to 0
	gain.gain.setValueAtTime(peakGain, releaseStart);
	gain.gain.linearRampToValueAtTime(0, releaseEnd);
	
	//connecting the audio graph. osc >> gain >> output
	osc.connect(gain).connect(audioCtx.destination);

	//from now to a trail of silmce that happens after releaseEnd
	osc.start(now);
	osc.stop(releaseEnd + 0.02);
});
