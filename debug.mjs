//importing the freq converter from the local ES module with synth/src
import {noteToFreq} from './src/note.mjs';

//testing to see if the note.mjs throws an error and its expected output
console.log('C4:', noteToFreq('C4')); //Expected ~261.6hz
console.log('A4:', noteToFreq('A4')); //Expected 440hz
console.log('Bb4:', noteToFreq('Bb4'));

//verifying that an invlid input throws an error
try {
	noteToFreq('C10'); //C1 isnt part of our PITCH_OFFSETS
} catch (err) {
	//error message being logged (invalid note)
	console.error('Caught expected error:', err.message);
};

try {
	noteToFreq('C#52'); //C#5 isnt part of our PITCH_OFFSETS
} catch (err) {
	//error message being logged (invalid note)
	console.error('Caught expected error:', err.message);
};

try {
	noteToFreq('C#7'); //shouldnt pass since it at octave 9 not being musically valid (traditonally)
} catch (err) {
	//error message being logged (invalid octave)
	console.error('Caught expected error:', err.message);
};

//succesfully limited the number of octaves audio can play in, 0-7
