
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
	osc.frequency.value = noteToFreq('C4');

	//creating a gain which puts an output level
	const gain = audioCtx.createGain();

	//this tells the sound should play (when pressed) then and for one second
	const now = audioCtx.currentTime;

	//this adjustment to gain.gain.value is to avoid the click and pop at the begining caused by a spike in volume change, its pllanned to make it natural change
	gain.gain.setValueAtTime(0, now);
	//this is the specifc ramp up to 0.2 in volume, the previous line sets the volume at 0 at now
	gain.gain.linearRampToValueAtTime(0.2, 0.05);

	//connecting the audio graph. osc >> gain >> output
	osc.connect(gain).connect(audioCtx.destination);
	
	osc.start(now);
	osc.stop(now + 1);
});
