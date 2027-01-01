# Ticket Cut

[Open Ticket Cut](https://shaded-dude.github.io/ticket-cut/)

Turn full-page movie ticket scans into cropped PNGs. Ticket Cut straightens the ticket, preserves the white paper, and can make the area around it transparent.

## Using the app

1. Choose JPEG or PNG scans, or drop a folder into the page. Use one ticket per scan.
2. Review any uncertain edges or possible duplicates. Adjust the crop or rotate the ticket if needed.
3. Enter a movie title. To apply one title to several unnamed tickets, check them and choose **Name selected**. Preview the filenames before confirming.
4. Optionally choose **Auto-relocate text** to preview corrected print on a ticket, or check several scans and choose **Style selected**.
5. Save a PNG, ZIP, or HTML gallery. Folder imports prepare a ZIP automatically after review.

## Movie posters in the gallery

Leave **Use ticket details** on, enable **Online title lookup**, then choose **Save gallery**. Ticket Cut pairs each matched film with its TMDB poster. If two movies share a name, use **Change** and select the TMDB result with the right release year before saving. To include a selection, check those tickets and choose **Gallery**.

Open the saved HTML file with an internet connection. It contains your ticket images and requests the linked posters directly from TMDB. No API token is required. Unmatched tickets and those with unavailable posters appear on their own. Galleries saved with online lookup off contain tickets only.

Choose **Tickets only** to hide the posters, or open a card to see the ticket at full size. **Save ticket PNG** downloads just the ticket. The gallery file contains your scans, so share it only with people who should see them.

## Correcting and styling the print

A small built-in model locates printed fields on supported cinema tickets and helps the OCR reader recheck uncertain text. Reading a ticket for a filename leaves its picture unchanged.

**Auto-relocate text** shows the original beside a proposed layout. Check the movie, theatre, seat, date and showtime under **Ticket text**. The editor can also combine a supported print that runs across two adjoining stubs. If it cannot locate the labels, it skips the scan.

Use **Text styling** to adjust all values or just one field. Choose a font, weight, size, spacing, color, alignment and position, or turn on thermal print. Auto-fit and label locking start on. Clear labels retain their original pixels, and covered ones are redrawn in place. Turning off auto-fit can allow overlaps.

**Save as…** stores formatting presets in this browser, without scans or ticket values. **Style selected** shares formatting while each ticket keeps its own text. Review the selection with **Prev** and **Next**. Only **Apply** changes the images. Use **Restore original text** to undo a ticket’s changes. Adjusting its crop or rotation also resets placement.

Keep the original scan for reference. OCR can make mistakes, and damaged or overlapping QR codes may remain unreadable.

## Privacy and offline use

Cropping and text recognition run in your browser. Your scans stay on your device. Leave **Online title lookup** off to enter titles manually. You can also download [index.html](https://github.com/shaded-dude/ticket-cut/raw/refs/heads/main/index.html) and open it in a modern browser without a local server.

### Search TMDB

Turn on **Online title lookup**. Ticket Cut checks saved choices, then searches its online TMDB index as it reads each ticket. It compares release years to the ticket date and uses clear matches in filenames. You can also type part of a movie's English or original title to see suggestions right in the editor. No TMDB account or API token is needed.

The browser fetches numbered groups of titles from GitHub Pages and ranks them on your device. If a printed title is uncertain, Ticket Cut sends the title text to Wikidata as a backup. Typing in the editor checks the TMDB index. Select **Wikidata** to send a typed search there.

### Data updates

The Pages workflow builds the index on pushes and is scheduled to refresh it daily. It joins [TMDB daily movie exports](https://developer.themoviedb.org/docs/daily-id-exports) with TMDB metadata from [alanvourch/tmdb-movies-daily-updates](https://www.kaggle.com/datasets/alanvourch/tmdb-movies-daily-updates) under the [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0). Ticket Cut selects titles, release years and poster paths, computes ranking weights and groups entries for search. Source downloads stay on the build runner. A failed refresh leaves the last successful site available. Coverage of translated and alternate titles may differ from live TMDB search.

## Credits

This product uses the TMDB API but is not endorsed or certified by TMDB. The [TMDB logo](https://commons.wikimedia.org/wiki/File:Tmdb.new.logo.svg) is included in the app's credits.

Text recognition uses [Tesseract.js-core](https://github.com/naptha/tesseract.js-core), [Tesseract OCR](https://github.com/tesseract-ocr/tesseract), and English trained data. The bundled OCR license is included in `index.html`.
