//this contains the piano style layout of the keyboard in lowercase. its custom made
//home row is (z, x, c, v, n, m) where the black keys are (s, d, g, h ,j)

//this covers two octaves so you can play with both hands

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
}; //was trigger happy in adding extra values forgot to put it all in quotations such that i reads as a string


//this attaches the key listerner so that when a key is pressed it calls onNotePressed(noteName).
//this module knows nothing about audio really, no octave shifting or pitching, main.mjs decides what to do with this.

export function setupKeyboard(onNotePressed) {
	window.addEventListener('keydown', (event) => {
		if (event.repeat)
		return;
		const noteName = KEY_TO_NOTE[event.key.toLowerCase()];
		if (noteName) onNotePressed(noteName);
	});
}
