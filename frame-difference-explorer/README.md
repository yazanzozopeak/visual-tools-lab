# Frame Difference Explorer

Compare two aligned still images without uploading them. Download `index.html`, open it in a current browser, and start with **Load synthetic demo**. Then choose same-size PNG, JPEG or WebP files and adjust **Tolerance**. The orange heatmap and pixel count update together.

The tool compares visible RGB over white, not raw alpha, and downsamples the longest side to 960 pixels; small changes can disappear. It does not align or resize one image independently.

Run `node test.cjs` from this folder to check threshold boundaries and output colors. No browser build or npm dependencies are required.
