# Cineteca Personal

**Cineteca Personal** is a Windows desktop application for browsing a personal collection of locally stored films. It combines a visual movie library, Letterboxd data import, movie metadata from TMDB, and playback through VLC Media Player.

> Cineteca Personal is an independent, non-commercial personal project. It is not affiliated with Letterboxd, TMDB, or VideoLAN.

## Features

- Scan local folders and their subfolders for common video formats.
- Display a visual library with movie details and filters.
- Import personal data exported from Letterboxd in CSV format, including watched films, diary entries, ratings, watchlist entries, and reviews when those files are included in the export.
- Match films against TMDB and retrieve posters, synopses, genres, directors, runtime, original titles, and release years.
- Run a batch metadata lookup for films that are missing information. Ambiguous matches are left unresolved rather than being assigned an uncertain movie record.
- Open local video files in VLC Media Player.
- Store the library and preferences locally and export a JSON backup.

## Requirements

- Windows 10 or Windows 11.
- Node.js 22.12 or newer (Node.js 24 LTS is recommended).
- VLC Media Player for video playback.
- A TMDB API Read Access Token for poster and metadata lookup. TMDB lookup is optional; the local library and Letterboxd import can be used without it.

## Installation

1. Install Node.js from [nodejs.org](https://nodejs.org/).
2. Download or clone this repository.
3. Run `instalar.bat` to install Electron and the required dependencies.
4. Run `iniciar.bat` to launch the application.

The first installation needs an internet connection to download Electron. After installation, use `iniciar.bat` to open the application.

## First run

### 1. Add your movie folders

Use **Add folder** in the application and choose the folder containing your video files. The scan includes subfolders. The application indexes file paths; it does not move or copy your movie files.

### 2. Import Letterboxd data

Export your personal data from Letterboxd account settings, extract the downloaded ZIP, and import the relevant CSV files into Cineteca Personal. Files such as `watched.csv`, `diary.csv`, `ratings.csv`, `watchlist.csv`, and `reviews.csv` may be available depending on the export.

Cineteca Personal does **not** sign in to Letterboxd or synchronize directly with a Letterboxd account. Updates are made by importing a new export.

### 3. Configure TMDB

1. Create or sign in to a TMDB account.
2. Request API credentials in [TMDB API settings](https://www.themoviedb.org/settings/api).
3. Copy the **API Read Access Token** (not the shorter API Key).
4. In Cineteca Personal, open **Settings** and paste the token.
5. Use **Complete metadata** to search the library for missing posters and movie information.

TMDB matching uses film titles and, when available, release years. It is intentionally conservative: some films with alternate titles, unusual filenames, or ambiguous remakes may need to be matched manually.

### 4. Configure VLC if needed

Cineteca Personal tries common VLC installation paths automatically. If VLC is installed elsewhere, open **Settings** and select `vlc.exe` manually.

## Technology

- Electron
- HTML, CSS, and vanilla JavaScript
- Node.js built-in modules
- TMDB API v3 for movie metadata and images
- Letterboxd CSV export for personal diary and rating data
- VLC Media Player as an external video player

## Project structure

```text
cineteca-personal/
├── instalar.bat
├── iniciar.bat
├── package.json
├── README.md
└── src/
    ├── index.html
    ├── main.js
    ├── preload.js
    ├── renderer.js
    └── styles.css
```

## Data and privacy

The application stores its library and settings in Electron's local application-data directory on the computer. The TMDB token is stored locally in the settings file; do not share that file or commit personal tokens to this repository. Movie files remain in their original folders.

No TMDB token, Letterboxd export, movie file, or personal library database is included in this repository.

## TMDB attribution

This product uses the TMDB API but is not endorsed or certified by TMDB. Movie data and images are provided by TMDB. See [TMDB's API FAQ and attribution requirements](https://developer.themoviedb.org/docs/faq) and its [logo and attribution guidance](https://www.themoviedb.org/about/logos-attribution).

TMDB requires its approved logo and attribution notice to appear in the application when its API is used. The current application interface includes the notice; the approved TMDB logo still needs to be added to the application's credits/about area before broader distribution.

## Current scope and limitations

- Windows desktop application; no macOS or Linux packaging is provided.
- No standalone installer (`.exe`) yet; installation currently uses Node.js and the included batch files.
- Letterboxd integration is based on CSV exports, not a direct account connection.
- TMDB lookup requires the user's own API Read Access Token.
- Automatic film matching can require manual correction for ambiguous titles and filenames.
- This is an early personal-project version and has not been broadly tested across different Windows configurations.

## Non-commercial use

The application is intended for personal, non-commercial use. Use of TMDB's API and images is subject to TMDB's current terms and attribution requirements. Review those terms before redistributing or using the project commercially.
