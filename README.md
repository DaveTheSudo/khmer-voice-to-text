# Khmer Voice to Text

បំប្លែងសំឡេងទៅជាអក្សរ — a free one-page web app that turns Khmer speech into timed subtitles and exports them as an `.srt` file.

**Live site:** https://davethesudo.github.io/khmer-voice-to-text/

## What it does

- Upload an audio or video file (MP3, WAV, M4A, OGG, MP4, MOV, WEBM), or record from the microphone.
- Two ways to transcribe:
  - **Free** (default): a Khmer speech model runs in your own browser. No key, no sign-up, and the audio never leaves your device. The page finds the pauses in the speech, so each subtitle starts and ends where someone actually speaks.
  - **Gemini**: more accurate, using your own Google Gemini API key. Long files are sent in parts of about 2½ minutes, cut at quiet moments.
- Edit every cue: play it, set its start or end to the playhead, merge, delete, or add cues by hand.
- Export `.srt` or `.txt`, or copy the SRT. Options to split long cues into two lines at Khmer word breaks, shift all times, and add a UTF-8 marker for Windows players.
- Open an existing `.srt` file to keep editing it.

## How to use

1. Open the live site and add your audio in step 1.
2. In step 2, keep **Free** selected and press **Transcribe**. The first time, the browser downloads the speech model (about 300 MB) and keeps it for next time.
3. Read through the text, check the timing against playback, then download the `.srt`.

For higher accuracy, choose **Gemini** in step 2 and paste a key from [Google AI Studio](https://aistudio.google.com/apikey). The key stays in your browser.

## Notes

- Free mode works best on a computer with a recent Chrome or Edge; it uses the graphics card when it can. Phones can be slow.
- Free mode needs the page opened from its web address, not as a file on your computer.
- The free model makes more spelling mistakes than Gemini, so proofread before exporting.
- Recording needs the page to be served over https (GitHub Pages does this).

## Credits

Free mode uses [whisper-base-khmer](https://huggingface.co/sengtha/whisper-base-khmer) by sengtha, a fine-tune of OpenAI Whisper licensed CC BY-SA 4.0 and trained with DDD-Cambodia data. It runs with [Transformers.js](https://github.com/huggingface/transformers.js).
