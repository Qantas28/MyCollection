# MyCollection

MyCollection is a local-first web application for managing cultural collections:
films, TV series, comics and books.

## Run locally

Open `index.html` directly in a browser, or serve the folder with a local static
server.

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Data

Collection data and the optional TMDB API key are stored in the browser
`localStorage`. Use the JSON menu to export or import a collection backup.
