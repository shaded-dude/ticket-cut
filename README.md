# Ticket Cut

[Open Ticket Cut](https://shaded-dude.github.io/ticket-cut/)

Turn full-page movie ticket scans into cropped PNGs. Ticket Cut straightens the ticket, preserves the white paper, and can make the area around it transparent.

## Using the app

1. Choose JPEG or PNG scans, or drop a folder into the page. Use one ticket per scan.
2. Review any uncertain edges or possible duplicates. Adjust the crop or rotate the ticket if needed.
3. Enter a movie title. To apply one title to several unnamed tickets, check them and choose **Name selected**. Preview the filenames before confirming.
4. Save a PNG, ZIP, or standalone HTML gallery. Folder imports prepare a ZIP automatically after review.

## Privacy and offline use

Cropping and text recognition run in your browser. Your scans stay on your device. Leave **Online title lookup** off to enter titles manually. You can also download [index.html](https://github.com/shaded-dude/ticket-cut/raw/refs/heads/main/index.html) and open it in a modern browser without a local server.

### Search TMDB

Turn on **Online title lookup**. Ticket Cut checks saved choices, then searches its online TMDB index as it reads each ticket. It compares release years to the ticket date and uses clear matches in filenames. You can also type part of a movie's English or original title to see suggestions right in the editor. No TMDB account or API token is needed.

The browser fetches numbered groups of titles from GitHub Pages and ranks them on your device. If a printed title is uncertain, Ticket Cut sends the title text to Wikidata as a backup. Typing in the editor checks the TMDB index. Select **Wikidata** to send a typed search there.

### Data updates

The Pages workflow builds the index on pushes and is scheduled to refresh it daily. It joins [TMDB daily movie exports](https://developer.themoviedb.org/docs/daily-id-exports) with TMDB metadata from [alanvourch/tmdb-movies-daily-updates](https://www.kaggle.com/datasets/alanvourch/tmdb-movies-daily-updates) under the [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0). Ticket Cut selects titles and years, computes ranking weights and groups entries for search. Source downloads stay on the build runner. A failed refresh leaves the last successful site available. Coverage of translated and alternate titles may differ from live TMDB search.

## Credits

This product uses the TMDB API but is not endorsed or certified by TMDB. The [TMDB logo](https://commons.wikimedia.org/wiki/File:Tmdb.new.logo.svg) is included in the app's credits.

Text recognition uses [Tesseract.js-core](https://github.com/naptha/tesseract.js-core), [Tesseract OCR](https://github.com/tesseract-ocr/tesseract), and English trained data. The bundled OCR license is included in `index.html`.
