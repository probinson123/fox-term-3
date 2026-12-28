# Fox’s Year 5, Term 3

A learning app for Year 5: 19 songs with lyrics, music videos, short lessons, games and quizzes.

It is a plain website with no build step. Open `index.html` through any web server, or host the folder with GitHub Pages.

- `index.html`, `app.js`: the app
- `topics.js`: subject text, lessons, games and quizzes
- `terms.js`: the menu of years and terms; add a term's address here to open it
- `songs.js`: lyrics and beat data
- `carddata.js`, `cardpics.js`, `cards.js`: flash card text, pictures and how the cards work
- `play/`: the bigger games
- `videos/`: lessons and music videos (songs play the sound of their videos)
- `apple-touch-icon.png`: the iPhone Home Screen icon, drawn in `app-icon.svg`
- `downloads/`: every song in one zip, made by `song-covers.js` and `pack-songs.py`

"Read to me" uses the voice built into the browser or device. Progress is saved in the browser only, so it does not follow you between devices.

`update-from-project.sh` copies in the latest version of the app adds the tag that asks search engines not to list it, and runs `build-page.py`. That puts the code and fonts inside `index.html`, so the page still opens where a filter such as Screen Time blocks everything else, and stamps a new version so that an ordinary refresh shows the update.

The fonts, Lexend and Unbounded, are used under the SIL Open Font License in `fonts/`.
