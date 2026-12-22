[النسخة العربية](README.ar.md)

# Visual Tools Lab

Small standalone browser demos for editing, layout, accessibility, and data.

## Getting started

Download the repository ZIP, extract it, and open a tool's `index.html` in your browser. Opening the file link on GitHub shows its source, not the running tool. Try the included synthetic examples first. The tools are designed to run locally without external dependencies; full cross-browser compatibility has not been verified.

## Tools

- [alpha-footprint](alpha-footprint/index.html) Inspect PNG alpha coverage and bounds.
- [beat-marker-lab](beat-marker-lab/index.html) Map editing beats from BPM and swing.
- [contrast-studio](contrast-studio/index.html) Compare text and background contrast.
- [csv-column-spotlight](csv-column-spotlight/index.html) Inspect selected columns in a CSV.
- [day-block-map](day-block-map/index.html) Visualize schedule blocks and overlaps.
- [easing-track-lab](easing-track-lab/index.html) Compare spatial easing along a timeline.
- [json-shape-map](json-shape-map/index.html) Summarize the structure of JSON.
- [keyframe-step-lab](keyframe-step-lab/index.html) Scrub a custom timeline of holds and ramps.
- [line-diff-board](line-diff-board/index.html) Compare additions and removals by line.
- [local-contact-sheet](local-contact-sheet/index.html) Lay out local images on a contact sheet.
- [mirror-pixel-studio](mirror-pixel-studio/index.html) Draw a symmetric pixel pattern.
- [number-bin-lab](number-bin-lab/index.html) Visualize how values fall into intervals.
- [paired-dot-plot](paired-dot-plot/index.html) Compare before and after values.
- [palette-from-pixels](palette-from-pixels/index.html) Extract a palette from image pixels.
- [reframe-anchor-lab](reframe-anchor-lab/index.html) Preview a video crop and its anchor.
- [script-rhythm-map](script-rhythm-map/index.html) Visualize script pacing.
- [sprite-grid-planner](sprite-grid-planner/index.html) Plan sprite frame coordinates and gutters.
- [storyboard-time-map](storyboard-time-map/index.html) Map shots along a video timeline.
- [subtitle-overlap-map](subtitle-overlap-map/index.html) Find overlapping subtitles.
- [synthetic-zone-counter](synthetic-zone-counter/index.html) Count synthetic shapes entering a zone.
- [vertical-safe-zone](vertical-safe-zone/index.html) Check vertical frame margins.
- [wav-peak-map](wav-peak-map/index.html) Visualize WAV audio peaks.

## Tests and prototype status

Run `node audit-regression.cjs` in the repository root: the baseline covers 20 tool suites and 225 logic assertions. Sprite Grid Planner and Keyframe Step Lab have separate logic checks; those are not included in the baseline count. Node logic and simulated UI checks are not real browser results.

[Frame Difference Explorer](frame-difference-explorer/README.md) is a README-only prototype, not a working tool or part of the counts.

## Related ZoZoPeak projects | مشاريع ZoZoPeak المرتبطة

- [Button Evolution — interactive UI gallery](https://github.com/yazanzozopeak/button-evolution)
- [Frame Window Calculator — video frames and FPS](https://github.com/yazanzozopeak/frame-window-calculator)
- [Public project directory | دليل جميع المشاريع العامة](https://github.com/yazanzozopeak/zozopeak-tools-showcase/blob/main/PROJECTS.md)

## Licensing

Publication and open-source licensing are separate. No open-source license has been added to this repository.
