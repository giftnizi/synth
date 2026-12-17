NB: use python3 -m http.server 8000 within /synth in order to start the server required for this project

NOVEMBER 2026
28 Nov reviewing work, checking improvements and understanding the files we have
29 Nov i decided to add the option of control within the index html file. this gives us leverage on choosing which type of sign wave should pllay over just a button
30 Nov focused on adjusting how the audio sounds a bit, like the adsr of the sound

DECEMBER 2026
01 Dec considering the option of using the keyboard within index to play keys instead of a single audioCtx, may tackle later
02 Dec succesfully debuged the errors that arose when typing out the code
🪅🪅🪅🪅 it works 🎊🎊🎊 alright time to get some sleep, see you next time
03 Dec today i decided to take a break and study a bit more of the code, exploring ideas
04 Dec checked the logic within notes.mjs and noticed that C#9 parses, will change that eventually.
05 Dec succesfully limited the amount of octaves. will clean up comments later
06 Dec add a draft look at the synth, and the drop downs. it looks alright really, nothing much. clean up on comments will come later
07 Dec functional octave switcher, will proabably added logic that allows the user to see how many octaves they have shifted
07 Dec decided to perform a separation of concerns
08 Dec refactoring the project
09 Dec further refactor and clean up before next phase
10 Dec the final refactor, havent tested it, couldve pushed broken code
10 Dec this time it works caught a few errors but i also noticed that i forgot to remove the onClick logic, after removing it from the newly made main.mjs, it works fine

11 Dec brainstorming and realizing 
	1). Play button not using octaveOffset: Right now in main.mjs, clicking Play always plays 'A4' (onPlayClick: () => playNote('A4', currentConfig())), while keyboard notes go through shiftNoteOctave
		It works today, so you only care if you expect the Play button to follow the -1 / 0 / +1 octave toggle too
	2). Envelope hold line in engine.mjs: In playNote, you have gain.gain.setValueAtTime(peakGain, releaseStart) right after linearRampToValueAtTime(peakGain, now + attack)
		Because attack (0.02) is much shorter than releaseStart (now + 0.97), it sounds fine right now—it's just worth knowing how Web Audio schedules ramps if you ever make attack longer or want a smooth sustain curve.
	3). Octave range (0–7): note.mjs clamps octaves to 0–7.
		With your current keys (C3–B4) and -1 / +1 shift (C2–B5), you stay comfortably inside 0–7
		It only becomes relevant later if a chord or octave shift tries to go below 0 or above 7
	
12 Dec added chords.mjs, exported PITCH_OFFSET logic works, used the following node logic to debug for error
	node --input-type=module -e "import('./src/chords.mjs').then(m => console.log(m.getChordNotes('C', 'major', 4), m.getChordNotes('A', 'minor', 4), m.getChordNotes('G', 'maj7', 3)))"

13 Dec spent most of my time realizing that subtle adjustments or additions to the refactored codebase now means that switching through and debugging can cause a chain effect, especially on modules that depend on others
	i also completed playbutton to be affected by octaveOffset, i will try and figure out how to do so with chords, it didnt work on the first few attempts, i wont stress it tonight

14 Dec deciding on building the chords for generation and picking, looking into thr available options and how it would affect my project

15 Dec noticed that when trying to build chords for generation picking, we could use a palette which would use the circle of fifths we establihsed in chords.mjs issue was the minor variation had an apppended "m" on its root
	which is an issue because a root is actually just the note itself, so instead i removed the m. after all we could add the "qaulity" which is the state of major or minor	

15 Dec what palette does is it Reads the two circle arrays, builds 24 buttons (12 majors + 12 relative minors), wires each one to a callback, and appends them into a container you give it.
	it is now fully functional and works as it should, yet, it is not complete. second phase and third may integrate an engine

16 Dec within gitignore i have a chords_idea.md file which contains the journey of this project.
	i have reached stage 3 of 7 and potentially more. step 4 now shifts into how i want to structure the interface a bit
	to which i have concluded, for mobile it would be cool to drag and drop chords. after doing some researcch, i noticedd it wasnt as simple, because there is no pointer within mobile
	but there is a solution, and its been used before. i will be looking into it and seeing how i can get it working with the chords i have, essentially creating a progression grid that is both pointer and touch accessible with typescript

17 Dec ive figured out that creating progression.mjs will have the job to render 4 empty slot divs. its smaller than what palette.mjs now does.
	using the similar logic to palette uses appendChlid after creatinga button, we will be creating a div

17 Dec ran into a few issues here like that the console was clean rendering nothing. which meant that something wasnt importing. i realized that i had typed getElementById() instead of createElement() for the 'div'.
	which is why nothing errored loud, and so when i debugged for it, i struggled. until i read line for line. after the fix there was an output with document.querySelectorAll('.progression-slot').length using the browser console
	but there was no visual indication. i keep making these small typos like writing fashed instead of dashed. it works now. a clean branch.

	.
GIT LOGS BELOW

- 
- 2026-12-12 (0c11aa7): 12-DEC-2026 ---finally fixed all the code, was typos everywhere, i am only human
- 2026-12-12 (0c1cbe1): 12-DEC-2026 ---exports PITCH_OFFSET to be imported in chords.mjs
- 2026-12-12 (4004d33): 12-DEC-2026 ---now ignores the debug for src/chords.mjs
- 2026-12-12 (567b671): 12-DEC-2026 ---added intervals map and fixed a few typo errors, comments explaining logic
- 2026-12-12 (bc9095c): 12-DEC-2026 ---this is used to build a chord, basic logic for circle of fifths
- 2026-12-11 (22d8f00): 11-DEC-2026 ---updated to keep in mind the possible friction points that may occur with further changes
- 2026-12-10 (fba089d): 10-DEC-2026 ---Refactor complete, now the code has multiple clean modules that can be updated individually in relations to the DOM and src/main.mjs
- 2026-12-10 (b07ad1b): 10-DEC-2026 ---touched up a few lines that were missing paranthesis after debugging for why th refactor broke
- 2026-12-10 (02c4749): 10-DEC-2026 ---removed the old onClick logic from main that conflicted with the ui interaction and import modules
- 2026-12-10 (9038c9a): 10-DEC-2026 ---extracted the ui elements from main. now main is the piece together, clean
- 2026-12-10 (e6d4f28): 10-DEC-2026 ---refactor of the ui anad its interactions from src/main.mjs
- 2026-12-09 (a0f2180): 09-DEC-2026 ---this file now contains all the keyboard related logic and information (relative to the notes on a piano) for future use
- 2026-12-09 (25a1a6b): 09-DEC-2026 ---transfered over the KEY_TO_NOTE logic and keydown event listener into src/keyboard.mjs
- 2026-12-09 (b1e85b8): 09-DEC-2026 ---NOTES.md now includes the last updated changes for the past 3 days
- 2026-12-09 (1c3b4ec): 09-DEC-2026 ---updated to incclude the removal of debug.mjs, only using the file locally
- 2026-12-09 (5ea92da): 09-DEC-2026 ---removed debug.mjs, felt it was redundant for the viewers to see
- 2026-12-08 (b397f90): 08-DEC-2028 ---refactor: extract audio engine from main into engine.mjs
- 2026-12-08 (8e17e99): 08-DEC-2026 ---engine.mjs becomes pure audio and its logic, tested without a page
- 2026-12-08 (e1add16): 03-DEC-2026 ---readjusted main to place logic within engine.mjs the point of the whole refactor in one sentence: modules that don't need to know something, shouldn't
- 2026-12-08 (cd60d0b): 08-DEC-2026 ---first addition of an extracted concern
- 2026-12-08 (0c9d7a1): 08-DEC-2026 ---main.mjs is being updated to not be as cluttered, by using separation of concerns
- 2026-12-07 (2eecf16): 07-DEC-2026 ---this now includes the updated div and its style property/id from index
- 2026-12-07 (12a334b): 07-DEC-2026 ---included all the logic into the octave shifter with the newly added export function shiftNoteOctave
- 2026-12-07 (6cd7781): 07-DEC-2026 ---added the link between the style.css and the export of shiftNoteOctave created in note.mjs
- 2026-12-07 (67f8bea): 07-DEC-2026 ---updated index to include a div class giving us the option of hearing notes in 3 octave ranges
- 2026-12-07 (7ef5772): 07-DEC-2026 ---updated to include files to be ignored
- 2026-12-06 (11a803e): 06-DEC-2026 ---just an idea jotted in the markdown for the night, will be resting early this time
- 2026-12-06 (d7d2eba): 06-DEC-2026 ---index.html was linked to the css, check for comments to see how that was done
- 2026-12-06 (ee4a0f9): 06-DEC-2026 ---decided to add a simple css addition to the project, it looks alright, may get better as time goes by
- 2026-12-05 (4cb2dbc): 05-DEC-2026 ---updated NOTES.md with an idea for the future, mainly about typos and comment clearing
- 2026-12-05 (ab0b3ef): 05-DEC-2026 ---was able to succesfully add a limit to what  octaves play, from 0-7
- 2026-12-05 (9bdf5fe): 05-DEC-2026 ---tested to see if the code is limited to 7 octaves
- 2026-12-04 (01663d5): 04-DEC-2026 ---first readme
- 2026-12-04 (a33c7de): 4-DEC-2026 ---updated to include the idea of limiting how many octaves can be played, may not persue idea, undecided
- 2026-12-04 (e54d258): 04-DEC-2026 ---was debugging some values of src/notes.mjs
- 2026-12-03 (843188e): 03-DEC-2026 ---taking time to review code and see what i can gather
- 2026-12-02 (15b032c): 02-DEC-2026 ---it works, keys an everything. ╭( ๐_๐)╮
- 2026-12-02 (29ed495): 02-DEC-2026 ---not sure what to do next with this project, updated NOTES.md with the completed task
- 2026-12-02 (daeae9e): 02-DEC-2026 ---found debug info on devtools informing me of certain errors like missing a comma. i should pay more atttention to such things
- 2026-12-02 (e9a3ecc): 02-DEC-2026 ---found the chain broken, fixed the chain but the audio still does not play
- 2026-12-02 (83a2e7f): 02-DEC-2026 ---presumably finished mapping the keys to play sound within the browser, will be testing more thoroughly
- 2026-12-02 (53ace14): 02-DEC-2026 ---cleaning up main.mjs moving the filter presets outside of the click handler and using setvalue for the freq, before attempting to wireup keyboard
- 2026-12-01 (c5271db): 01-DEC-2026 ---updated NOTES.md to include all recent changes, and potential ideas for project moving forward
- 2026-12-01 (65de1bb): 01-DEC-2026 ---succesfuly adjusted main by branching the filterPreset to filter-type, now drop down options on page have audible change and different preset filters
- 2026-12-01 (b4fbf7f): 01-DEC-2026 ---noticed a typo which prevented main from linking to index, changed from filer-type -> filter-type
- 2026-12-01 (84fa9a8): 1-DEC-2026 ---added the biquadFilter and connected, currently only lowpass works, drop down still ineffective
- 2026-12-01 (c54ab7a): 01-DEC-2026 ---added a drop down menu for filter types, will work in main.mjs to provide audioble change
- 2026-11-30 (12ffbfc): 29-NOV-2026 ---reverted gitignore changes since the ignored files were removed from the repo
- 2026-11-30 (6aad54e): 30-NOV-2026 ---updated package.json which pointed to the wrong main
- 2026-11-30 (056220c): 30-NOV-2026 ---actually removed the redundant files, such as before..txt and debug...txt
- 2026-11-30 (df793e4): 30-NOV-2026 ---removing files, unnecesary to public view, mainly old code such as before-waveform.txt and debugCode.txt
- 2026-11-30 (38fc6a6): 30-NOV-2026 ---updated NOTES.md with git log commit messages of the day
- 2026-11-30 (bdaeda7): 30-NOV-2026 ---audioCtx had no output because of a clumsy typo. checked verified and works. issue was gain.gain.linearRampToValueAtTime(0, + releaseEnd) with the plus sign
- 2026-11-30 (6bbcadb): 30-NOV-2026 ---decided to make the envelope of audioCtx more adjustable by the now available const attack, release, duration
- 2026-11-30 (a3237b7): 30-NOV-2026 ---decided to use linearRampToValueAtTime method on AudioParam to fade in the audio at the start
- 2026-11-29 (2198749): 29-NOV-2026 cleaned up the repo handling the deleted: src/notes.js (now src/note.mjs)
- 2026-11-29 (696c255): 29-NOV-2026 the before...txt contains the previously used index code without the updated drop down menu
- 2026-11-29 (40c69b8): 29-NOV-2026 ---succesfuly updated and linked both main and index with the drop down menu functioning as expected
- 2026-11-29 (d5688d7): 29-NOV-2026 ---updated the code a bit to link the drop down menu, and added the option of selection of osc type in (osc.type = waveSelect.value)
- 2026-11-29 (e0e555c): 29-NOV-20226 ---added a waveform selector (drop down menu) to the index.html
- 2026-11-28 (d500141): 28-NOV-2026 ---decided to update the NOTES.md file today with just the bit of review
- 2026-11-27 (4b89de1): 27-NOV-2026 ---updated NOTES.md to include the git log of todays commits. will be updating index or src/main.mjs tomorrow
- 2026-11-27 (713d84a): 27-NOV-2026 ---we have an audio output, the server plays on 8000 using python3 in terminal
- 2026-11-27 (c8bc02f): 27-NOV-2026 this is part of main.mjs prior to updating the file in an attempt to output audio (debugCode...txt)
- 2026-11-27 (e92e3d6): 27-NOV-2026 ---updated the index.html file to attempt wiring the main.mjs and have sound output
- 2026-11-26 (c591331): Learnt how to use gitlog to update the NOTES.md file within the terminal
- 2026-11-25 (7ff63c0): testing wether the notes.mjs code works and is clean, added comments to explain what is going on
- 2026-11-25 (e85ac67): updated the NOTES.md file with the entire commit message pulled from githob
- 2026-11-25 (8566b41): DATE: 25-NOV-2026 ---updated from calculating using middle C to A4, because 440hz is A4 and C4 is 261.6255... Hz which isnt pretty to type
- 2026-11-25 (e83d9a9): DATE: 25-NOV-2026 ---added comments to new code. the code concerns throwing errors when the input is invalid
- 2026-11-18 (c83f0a8): 11/18/2026 added an array of keys such that the math used to play notes could have a mathemetical frequency conversion since strings isnt math
- 2026-11-18 (413a49d): 18/11/2026 added untracked files
- 2026-11-18 (4d7db89): 18/11/2026 sorted the ESmodule esxtension file type for both index and main (.mjs)
- 2026-10-22 (b2180ba): "created a note.js file, and modified the main.js file (linking them)"
- 2026-10-22 (5c1948d): notes: day 1 setup and next steps
- 2026-10-22 (871364f): init: empty page + notes
