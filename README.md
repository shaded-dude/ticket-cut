# Ticket Cut

[Open Ticket Cut](https://shaded-dude.github.io/ticket-cut/)

Turn full-page movie ticket scans into cropped PNGs. Ticket Cut straightens the ticket, preserves the white paper, and can make the area around it transparent.

## Using the app

1. Choose JPEG or PNG scans, or drop a folder into the page. Use one ticket per scan.
2. Review any uncertain edges or possible duplicates. Adjust the crop or rotate the ticket if needed.
3. Enter a movie title. To apply one title to several unnamed tickets, check them and choose **Name selected**. Preview the filenames before confirming.
4. Save a PNG, ZIP, or standalone HTML gallery. Folder imports prepare a ZIP automatically after review.

## Privacy and offline use

Cropping and text recognition run in your browser. Your scans stay on your device. Enter a title manually to work offline. With **Online title lookup** enabled, Ticket Cut searches [Wikidata](https://www.wikidata.org/) using movie title text and compares release years with the ticket date locally.

### Search TMDB

Turn on **Online title lookup**. In the movie title editor, type a title in English or its original language. **Search TMDB ↗** opens the movie search on TMDB in a new tab. Copy your chosen title back into Ticket Cut.

For in-app results, select **Connect TMDB** and paste your API Read Access Token from [TMDB settings](https://www.themoviedb.org/settings/api). Ticket Cut sends it only to TMDB and keeps it in memory for the current tab. Disconnect or reload to clear it. Avoid sharing your token or committing it to the repository.

While connected, automatic matching checks saved choices first, followed by TMDB and then Wikidata if needed. Uncertain titles remain available for manual review.

For offline use, download [index.html](https://github.com/shaded-dude/ticket-cut/raw/refs/heads/main/index.html) and open it in a modern browser. The app includes the OCR engine and English language data, so it needs no local server or build step.

## Credits

This product uses the TMDB API but is not endorsed or certified by TMDB. The [TMDB logo](https://commons.wikimedia.org/wiki/File:Tmdb.new.logo.svg) is included in the app's credits.

Text recognition uses [Tesseract.js-core](https://github.com/naptha/tesseract.js-core), [Tesseract OCR](https://github.com/tesseract-ocr/tesseract), and English trained data. The bundled OCR license is included in `index.html`.
