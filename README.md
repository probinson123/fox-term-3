# Term 3 mixtape

A learning app for Year 5: nine songs with lyrics, music videos, short lessons, games and quizzes.

It is a plain website with no build step. Open `index.html` through any web server, or host the folder with GitHub Pages.

- `index.html`, `app.js`: the app
- `topics.js`: subject text, lessons, games and quizzes
- `songs.js`: lyrics and beat data
- `play/`: the bigger games
- `songs/`, `videos/`: sound and video

"Read to me" uses the voice built into the browser or device. Progress is saved in the browser only, so it does not follow you between devices.

`update-from-project.sh` copies in the latest version of the app and adds the tag that asks search engines not to list it.
