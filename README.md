# MyCollection

MyCollection is a local-first web application for managing cultural collections:
films, TV series, comics and books.

## Run locally

Build the local Tailwind stylesheet, then start the local server:

```powershell
npm.cmd run build
npm.cmd run serve
```

Open `http://127.0.0.1:8000`. The server only listens on your computer. When
you change Tailwind utility classes, run the build command again.

## Tests

Install Node.js 20 or newer, then run:

```powershell
npm.cmd test
```

The tests use Node.js built-in tools; no extra packages need to be installed.

## Use on a phone

The app shell can be installed from a supported mobile browser and its local
interface files are cached for offline use. Publishing over HTTPS is required
for installation on a phone. Collection data stays in that browser and does not
sync to other devices; TMDB, OpenLibrary and web fonts still need an internet
connection.

## Data

Collection data and the optional TMDB API key are stored in the browser
`localStorage`. Use the JSON menu to export or import a collection backup.
