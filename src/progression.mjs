export function renderGrid (container){
	for (let i=0; i<4; i++){
		const slot = document.createElement('div'); //makes a div in memory
		slot.className = 'progression-slot'; //sets the class so the CSS rule .progression-slot applies
		slot.dataset.slotIndex = i; //this writes data-slot-index=0 onto the element, same logic as found in palette.mjs
		container.appendChild(slot); //puts the slot at the end of the container. inside the loop, so it runs four times, creating four slots in order 0->3
	}
}
//keep in mind when something is droppped, event.target.dataset.slotIndex tells us which of the four slots it landed on
