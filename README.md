# J-POP RADAR

Rankings musicales de Japón, Corea del Sur, Finlandia y Perú, con artistas locales, fragmentos de audio y un radar de novedades.

- **`index.html` y `app.js`**: la app. No necesita servidor ni claves.
- **`scripts/actualizar.py`**: recoge los datos. Solo usa Python estándar.
- **`.github/workflows/diario.yml`**: ejecuta el script dos veces al día y publica la web en GitHub Pages.
- **`datos/`**: lo que lee la app. `ranking` es el último Top 200, `historial` las posiciones de los últimos 60 días y `apple` el ranking de Apple Music.

## Corregir el origen de un artista

En la app, abre «Origen de los artistas» al final de la página. Para que el cambio valga en todos los dispositivos, copia el texto que ofrece y pégalo en [`datos/origenes.json`](datos/origenes.json). Ese archivo manda sobre MusicBrainz.

## Fuentes

Top 200 diario de Spotify a través de [kworb.net](https://kworb.net/spotify/), Apple Music, iTunes, Deezer y [MusicBrainz](https://musicbrainz.org). Las portadas y los fragmentos de audio se cargan desde Apple y Deezer, no se guardan aquí.

## Probarla en un ordenador

```
python3 -m http.server 8000
```

Y abre `http://localhost:8000`.
