# Music Radar

Rankings musicales de Japón, Corea del Sur, Argentina, Brasil, China, Filipinas, Finlandia, Indonesia, México y Perú, en español, inglés y portugués, con artistas locales, fragmentos de audio y un radar de novedades.

- **`index.html` y `app.js`**: la app. No necesita servidor ni claves.
- **`idiomas.js`**: las traducciones al inglés y al portugués, y los nombres de los países.
- **`scripts/actualizar.py`**: recoge los datos. Solo usa Python estándar.
- **`scripts/subgeneros.py`**: decide qué artistas forman Power, Symphonic, Gothic y Heavy Metal. Se ejecuta a mano y guarda `datos/subgeneros.json`.
- **`.github/workflows/diario.yml`**: ejecuta el script tres veces al día y publica la web en GitHub Pages.
- **`datos/`**: lo que lee la app. `ranking` es el último Top 200 diario, `semanal` el último semanal, `dias` las reproducciones de cada día, `mensual` la suma de cada mes natural, `generos` las listas de los subgéneros de metal y las de anime y videojuegos, `fechas` el lanzamiento de sus canciones, `historial` las posiciones de los últimos 60 días y `apple` el ranking de Apple Music.

## Fuentes

Top 200 diario y semanal de Spotify a través de [kworb.net](https://kworb.net/spotify/), Apple Music (también para el ranking de China, donde no hay Spotify), iTunes, Deezer y [MusicBrainz](https://musicbrainz.org). Las portadas y los fragmentos de audio se cargan desde Apple y Deezer, no se guardan aquí.
