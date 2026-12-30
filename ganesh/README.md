# Ganesh Tambale | Portfolio

Extract the ZIP and open index.html in a modern browser. No installation, build or API key is required.

For a local web server, open a terminal in the extracted folder and run `py -m http.server 8000 --bind 127.0.0.1` on Windows or `python3 -m http.server 8000 --bind 127.0.0.1` on macOS or Linux. Visit http://127.0.0.1:8000/ and press Ctrl+C in the terminal to stop the server.

## Speaking portrait

Select **Play my intro** below Ganesh’s face. The 49-second introduction uses a pre-rendered portrait animation and an AI-generated male English narration. It includes Ganesh’s education, his role at Indovate Technologies and three projects. The site needs no speech service, device voice or microphone.

The play button pauses and resumes the video. The square resets it. The text icon opens the transcript and pauses playback. Switching tabs also pauses playback. With reduced motion enabled, the audio plays over the still portrait.

## Editing

- Keep introduction.mp4, voice.js and the silhouette path in index.html together. The animated outline is timed to this exact video. To use a different rectangular video, remove the silhouette clipping rule and disable the pose updates in voice.js.
- The text in .speech-text is a transcript. Changing it does not change the recorded voice. The portfolio page text, project summaries, education and contact details are in index.html.
- style.css controls the layout, typography, colors, image framing and responsive breakpoints.
- script.js contains the project details, project URLs, navigation, email copy button and animations.
- portrait.webp is the original headshot. If you replace it, adjust the silhouette in index.html to fit the new image or remove the clip-path rule from .portrait .face in style.css.
- Ganesh-Tambale-Resume.pdf is the downloadable resume. Keep this filename when replacing the PDF or update both links in index.html.
- portfolio.svg and mark.svg are the title artwork and site icon. The fonts folder includes the local fonts and their licenses.

## Hosting

Upload the contents of this folder to a static host with index.html at the site root. Keep the fonts directory intact. No server-side application is needed. Email links open the visitor's email app.

Before publishing publicly, review the contact details in the page and PDF. The original headshot is included in full. Keep voice.js and introduction.mp4 alongside index.html when deploying to GitHub Pages.
