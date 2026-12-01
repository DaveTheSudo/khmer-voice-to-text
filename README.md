# Khmer Voice to Text

បំប្លែងសំឡេងទៅជាអក្សរ — a free one-page web app that turns Khmer speech into timed subtitles and exports them as an `.srt` file.

**Live site:** https://davethesudo.github.io/khmer-voice-to-text/

## What it does

- Upload an audio or video file (MP3, WAV, M4A, OGG, MP4, MOV, WEBM), record from the microphone, or try the built-in 7-second Khmer sample.
  Long recordings (2 hours and more) in MP3, WAV, M4A, MP4 or MOV are read a few minutes at a time, so they don't run out of memory; MP4/M4A/MOV use the browser's own decoder (WebCodecs, in Chrome, Edge and recent Safari and Firefox) with [mp4box.js](https://github.com/gpac/mp4box.js) (BSD-3-Clause).
- Two ways to transcribe:
  - **Free** (default): the [Krama ASR](https://huggingface.co/Nukthean/krama-asr-khmer-onnx) Khmer speech model runs in your own browser. No key, no sign-up, and the audio never leaves your device. The page finds the pauses in the speech, so each subtitle starts and ends where someone actually speaks.
  - **Gemini**: more accurate, using your own Google Gemini API key. Long files are sent in parts of about 2½ minutes, cut at quiet moments.
- Edit every cue: play it, set its start or end to the playhead, merge, delete, or add cues by hand.
- Spelling check: words that aren't in the Khmer dictionary are underlined under each cue, with suggested fixes to click. **Fix obvious spellings** applies only the clear, like-for-like fixes (with Undo), and **it's correct** adds a word to your own dictionary in the browser.
- Clean up the voice: remove background noise (fans, traffic, wind, hum) on your device with DeepFilterNet3, listen to the result, download it as a .wav for your video editor, or transcribe the cleaned voice instead.
- Free mode has two settings: **Best** (beam search plus the model's decoder, a little more accurate) and **Fast**.
- Export `.srt` or `.txt`, or copy the SRT. Options to split long cues into two lines at Khmer word breaks, shift all times, and add a UTF-8 marker for Windows players.
- Works offline: after one online visit, press **Save for offline use** (about 380 MB, once) and the site opens and transcribes without internet. It can also be installed like an app from Chrome or Edge (Install button in the address bar). Gemini mode always needs internet.
- Open an existing `.srt` file to keep editing it.

## How to use

1. Open the live site and add your audio in step 1.
2. In step 2, keep **Free** selected and press **Transcribe**. The first time, the browser downloads the speech model (about 340 MB) and keeps it for next time.
3. Read through the text, check the timing against playback, then download the `.srt`.

For higher accuracy, choose **Gemini** in step 2 and paste a key from [Google AI Studio](https://aistudio.google.com/apikey). The key stays in your browser.

## Notes

- Free mode works best on a computer with a recent Chrome, Edge or Firefox. It runs on the processor and needs about 1 GB of free memory, so phones may be slow or run out of memory.
- Free mode needs the page opened from its web address, not as a file on your computer.
- Free mode writes Khmer script only: English words come out in Khmer letters or are missed. Use Gemini for mixed Khmer-English speech, and proofread names before exporting.
- You can open audio from a link by adding `?audio=` and a direct file address to the page address. The file's server has to allow other sites to load it.
- Recording needs the page to be served over https (GitHub Pages does this).

## Credits

Free mode uses [Krama ASR](https://huggingface.co/Nukthean/krama-asr-khmer-onnx) by Nukthean (Apache-2.0; about 6% character error on the FLEURS Khmer test, as reported by its author). It runs with [ONNX Runtime Web](https://onnxruntime.ai/docs/tutorials/web/).

The spelling check uses the Khmer word list in `spell/`, built from [khmerlbdict](https://github.com/silnrsi/khmerlbdict) by SIL (MIT, see `spell/LICENSE-khmerlbdict.txt`).

Voice clean-up uses [DeepFilterNet3](https://github.com/Rikorose/DeepFilterNet) by Hendrik Schröter et al. (MIT or Apache-2.0), in the streaming ONNX form exported with torchDF, from the [kimtos-labs/denoiser-dfn3](https://huggingface.co/kimtos-labs/denoiser-dfn3) mirror.

The sample clips in `samples/` come from [sdab](https://github.com/MetythornPenn/sdab) by Metythorn Penn (Apache-2.0); `khmer-sample-noisy.wav` is the same clip with synthetic noise added.
