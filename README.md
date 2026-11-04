# Khmer Voice to Text

បំប្លែងសំឡេងទៅជាអក្សរ — a one-page web app that turns Khmer speech into timed subtitles and exports them as an `.srt` file.

## What it does

- Upload an audio or video file (MP3, WAV, M4A, OGG, MP4, MOV, WEBM), or record from the microphone.
- Transcribes the speech in Khmer script with Google's Gemini API, with start and end times for each subtitle cue.
- Long files are sent in parts of about 2½ minutes, cut at quiet moments so no word is split.
- Edit every cue: play it, set its start or end to the playhead, merge, delete, or add cues by hand.
- Export `.srt` or `.txt`, or copy the SRT. Options to split long cues into two lines at Khmer word breaks, shift all times, and add a UTF-8 marker for Windows players.
- Open an existing `.srt` file to keep editing it.

## How to use

1. Create an API key in [Google AI Studio](https://aistudio.google.com/apikey).
2. Open the page, paste the key in step 1, add your audio in step 2, and press **Transcribe**.
3. Check the timing against playback, then download the `.srt`.

Your key stays in your own browser, and audio goes straight from the page to Google. Each visitor uses their own key.

## Notes

- AI timestamps are close but not frame-exact; check each cue before exporting.
- Recording needs the page to be served over https (GitHub Pages does this).
- The default model is `gemini-3.8-flash`; you can type another model ID under **Model**.
