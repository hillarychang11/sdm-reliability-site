# Selective Reliability in Image Classification

Project website for the Fall 2026 capstone by Hillary Chang, Ethan Chen, and Peter Le. The site summarizes SDM calibration, class-selection, corruption, and confidence-baseline experiments, with an updated report and selected saved results.

## Files

- `index.html`: project overview, research findings, and full report
- `report.html`: standalone copy of the report
- `styles.css`: shared responsive styles
- `app.js`: class-selection and corruption charts
- `assets/`: report PDF, original figures, and selected data exports

The site is static and requires no package installation or build step. To preview locally, run `python3 -m http.server 8000` from this directory and open `http://localhost:8000`.

GitHub Pages publishes the `main` branch from its root folder. `.nojekyll` keeps the files unchanged during publication.

## Data and scope

Figures and results come from research commit `39ba90e` of [sdm-cifar100-reliability](https://github.com/hillarychang11/sdm-cifar100-reliability). Paths to local training artifacts were removed from the public run inventory; numerical results are unchanged. The separate two-seed, full-100-class baseline results are labeled and are not pooled with the ten-class SDM comparison.

The chart controls display saved results; they do not fit models or calibrate thresholds. Proposed interventions are future work, not validated improvements.

The on-page report follows the revised paper supplied December 9, 2026. `assets/final-report.pdf` is the supplied PDF, unchanged.
