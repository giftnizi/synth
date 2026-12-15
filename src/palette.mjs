import {CIRCLE_OF_FIFTHS_MAJORS, CIRCLE_OF_FIFTHS_MINORS} from './chords.mjs';

//Build a chord pad of buttons. Pure function - taking what it needs, returning the element.
//Doesn't touch the container or anything outside.

function makePad(root, quality, label, onChordSelected){
	const btn = document.createElement('button');
	//document.createElement('button') - makes a <button> element that exists in memory but isn't on the page yet.
	//only when you appendChild it does it become visible
	btn.type = 'button';
	btn.className = 'chord-pad';
	btn.dataset.root = root; //this becomes <button data-root="C">
	btn.dataset.quality = quality; //becomes <button data-qaulity="major">
	//caught a typo here, qaulity was the original
	btn.textContent = label; //this is the visible test on the button
	//accidentally typed textContext instead of textContent which led to the chords not being labeled over the pad
	btn.addEventListener('click', () => onChordSelected(root, quality));
	return btn;
}
//Renders the full circle-of-fifths palette into the given container.
//calls onChordSelected(root, quality) whenever a pad is clicked.
//tthe container is passed in, not looked up
//this module doesn't know which element on the page it's rendering into.

export function renderPalette(container, onChordSelected){
	//major row: 12 buttons, one per position in circle
	CIRCLE_OF_FIFTHS_MAJORS.forEach(root =>{
		container.appendChild(makePad(root, 'major', root, onChordSelected));
	});
	//relative minors row: 12 buttons also, underneath majors
	CIRCLE_OF_FIFTHS_MINORS.forEach(root => {
		container.appendChild(makePad(root, 'minor', root + 'm', onChordSelected));
	});
}
