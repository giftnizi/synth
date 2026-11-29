NB: use python3 -m http.server 8000 within /synth in order to start the server required for this project

28 Nov reviewing work, checking improvements and understanding the files we have

29 Nov i decided to add the option of control within the index html file. this gives us leverage on choosing which type of sign wave should pllay over just a button

30 Nov focused on adjusting how the audio sounds a bit, like the adsr of the sound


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
