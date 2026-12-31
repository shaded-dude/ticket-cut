# Ticket Cut

[Open Ticket Cut](https://shaded-dude.github.io/ticket-cut/)

Turn full-page movie ticket scans into cropped PNGs. Ticket Cut straightens the ticket, preserves the white paper, and can make the area around it transparent.

## Using the app

1. Choose JPEG or PNG scans, or drop a folder into the page. Use one ticket per scan.
2. Review any uncertain edges or possible duplicates. Adjust the crop or rotate the ticket if needed.
3. Enter a movie title. To apply one title to several unnamed tickets, check them and choose **Name selected**. Preview the filenames before confirming.
4. Save a PNG, ZIP, or standalone HTML gallery. Folder imports prepare a ZIP automatically after review.

## Privacy and offline use

Cropping and text recognition run in your browser. Your scans stay on your device. With **Online title lookup** enabled, Ticket Cut can send movie title text to [Wikidata](https://www.wikidata.org/). It uses the ticket date locally to compare matches. You can enter titles manually without making a lookup.

For offline use, download [index.html](https://github.com/shaded-dude/ticket-cut/raw/refs/heads/main/index.html) and open it in a modern browser. The app includes the OCR engine and English language data, so it needs no local server or build step.

## Credits

Text recognition uses [Tesseract.js-core](https://github.com/naptha/tesseract.js-core), [Tesseract OCR](https://github.com/tesseract-ocr/tesseract), and English trained data. The bundled OCR license is included in `index.html`.
