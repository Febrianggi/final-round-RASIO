# Changelog

**English** · [Bahasa Indonesia](CHANGELOG.id.md)

Commit-by-commit change history and modified files in this repository (newest first).

Status legend: `A` Added · `M` Modified · `D` Deleted · `R` Renamed

## Contents

- [2026-12-18: Coalesce dashboard resize redraws](#2026-12-18-coalesce-dashboard-resize-redraws)
- [`ce945be` (2026-12-16): Manage files location](#ce945be-2026-12-16-manage-files-location)
- [`f571845` (2026-12-14): Add MIT License](#f571845-2026-12-14-add-mit-license)
- [`91829f2` (2026-12-12): Distinguish school intercept and random slope variance](#91829f2-2026-12-12-distinguish-school-intercept-and-random-slope-variance)
- [`f622f9b` · 2026-12-07 — Overhaul bilingual changelogs with navigation and annotated file lists](#f622f9b-2026-12-07-overhaul-bilingual-changelogs-with-navigation-and-annotated-file-lists)
- [`5c2d7db` · 2026-12-06 — Add bilingual per-commit changelogs and link from READMEs](#5c2d7db-2026-12-06-add-bilingual-per-commit-changelogs-and-link-from-readmes)
- [`808da1e` · 2026-11-30 — Fix swapped axis title on horizontal Simulator contribution chart](#808da1e-2026-11-30-fix-swapped-axis-title-on-horizontal-simulator-contribution-chart)
- [`61d6e8b` · 2026-11-26 — Reorganize bilingual README around findings, dashboard guide, and local run steps](#61d6e8b-2026-11-26-reorganize-bilingual-readme-around-findings-dashboard-guide-and-local-run-steps)
- [`b6875ed` · 2026-11-24 — Add analysis notebook and data, document how to reproduce](#b6875ed-2026-11-24-add-analysis-notebook-and-data-document-how-to-reproduce)
- [`a0bdc4c` · 2026-11-24 — Align dashboard with Python notebook and add Indonesian README](#a0bdc4c-2026-11-24-align-dashboard-with-python-notebook-and-add-indonesian-readme)
- [`872ade5` · 2026-11-06 — Upload initial README](#872ade5-2026-11-06-upload-initial-readme)
- [`3680612` · 2026-10-08 — Upload initial HTML dashboard](#3680612-2026-10-08-upload-initial-html-dashboard)

---

## 2026-12-18: Coalesce dashboard resize redraws

The overview redraws its 900 points only when the canvas dimensions change during resize. The dashboard remains a single HTML file.

### What changed

- **`src/app.js`** Schedule at most one resize check per frame and skip hidden views.

### Changed files (5)

- `M` `index.html` — Embed the new application and declare a local favicon.
- `A` `src/app.js` — Schedule at most one resize check per frame and skip hidden views.
- `A` `src/build.py` — Rebuild the inline script from the source file.
- `M` `docs/CHANGELOG.md` — Record the changes and link the previous commit.
- `M` `docs/CHANGELOG.id.md` — Record the changes and link the previous commit.

## `ce945be` (2026-12-16): Manage files location

Organized root files into `docs/` (Indonesian README and changelogs), `data/` (`Final Round Data.xlsx`), and `notebooks/` (`FINAL_RASIO.ipynb`), updating notebook local data lookup and README links.

### Changed files (8)

- `M` `README.md` — Updated relative links and repository structure
- `R` `Final Round Data.xlsx` -> `data/Final Round Data.xlsx` — Moved from `Final Round Data.xlsx` to `data/Final Round Data.xlsx`
- `R` `CHANGELOG.id.md` -> `docs/CHANGELOG.id.md` — Moved from `CHANGELOG.id.md` to `docs/CHANGELOG.id.md`
- `M` `docs/CHANGELOG.id.md` — Backfilled previous commit hash and recorded file reorganization
- `R` `CHANGELOG.md` -> `docs/CHANGELOG.md` — Moved from `CHANGELOG.md` to `docs/CHANGELOG.md`
- `M` `docs/CHANGELOG.md` — Backfilled previous commit hash and recorded file reorganization
- `R` `README.id.md` -> `docs/README.id.md` — Moved from `README.id.md` to `docs/README.id.md`
- `R` `FINAL_RASIO.ipynb` -> `notebooks/FINAL_RASIO.ipynb` — Moved from `FINAL_RASIO.ipynb` to `notebooks/FINAL_RASIO.ipynb`

---

## `f571845` (2026-12-14): Add MIT License

Added an MIT License for the code, so others may reuse it as long as the copyright notice stays with it. Both READMEs now have a License section, which also says that data, images, and libraries from other sources keep their own terms.

### Changed files (5)

- `A` `LICENSE` — MIT License text with the copyright holders
- `M` `README.md` — Added the License section and listed `LICENSE` in the repository structure
- `M` `README.id.md` — Same changes in Indonesian
- `M` `CHANGELOG.md` — Backfilled the previous commit hash and added this entry
- `M` `CHANGELOG.id.md` — Same changes in Indonesian

---

## `91829f2` (2026-12-12): Distinguish school intercept and random slope variance

The 62% ratio compares M3 with M1. M4 depends on standardized study time.

### What changed

- **Method (`FINAL_RASIO.ipynb`)** Compute the random slope variance function and its ratio at mean study time.
- **Interpretation (`index.html`)** Describe the Levene result without asserting equality of residual variances.

### Changed files (6)

- `M` `CHANGELOG.id.md` — Record this revision and link the preceding commit.
- `M` `CHANGELOG.md` — Record this revision and link the preceding commit.
- `M` `FINAL_RASIO.ipynb` — Compute the random slope variance function and its ratio at mean study time.
- `M` `README.id.md` — Compute the random slope variance function and its ratio at mean study time. Describe the Levene result without asserting equality of residual variances.
- `M` `README.md` — Compute the random slope variance function and its ratio at mean study time. Describe the Levene result without asserting equality of residual variances.
- `M` `index.html` — Describe the Levene result without asserting equality of residual variances.

## `f622f9b` (2026-12-07): Overhaul bilingual changelogs with navigation and annotated file lists

Overhauled both changelogs into structured commit-by-commit documentation with clickable Table of Contents navigation, narrative overviews, change breakdowns, and annotated changed-file lists.

### What changed

- **Table of Contents & anchor consistency (`CHANGELOG.md`, `CHANGELOG.id.md`):** Added `Contents` / `Daftar Isi` sections at the top with single-hyphen anchors matching every `## ` commit heading.
- **Narrative summaries & file explanations (`CHANGELOG.md`, `CHANGELOG.id.md`):** Added plain-word overviews, `What changed` / `Ringkasan perubahan` bullets for multi-file commits, and concise explanations for every changed file.

### Changed files (2)

- `M` `CHANGELOG.id.md` — Overhauled Indonesian changelog with Table of Contents, narrative summaries, and per-file annotations
- `M` `CHANGELOG.md` — Overhauled English changelog with Table of Contents, narrative summaries, and per-file annotations

---

## `5c2d7db` (2026-12-06): Add bilingual per-commit changelogs and link from READMEs

Added bilingual per-commit changelogs (`CHANGELOG.md` and `CHANGELOG.id.md`) recording the six prior commits and linked them from both READMEs.

### What changed

- **Initial bilingual changelogs (`CHANGELOG.md`, `CHANGELOG.id.md`):** Documented every commit from initial dashboard upload through the Simulator axis fix.
- **README cross-links (`README.md`, `README.id.md`):** Added changelog links to both English and Indonesian documentation.

### Changed files (4)

- `A` `CHANGELOG.id.md` — Created initial per-commit Indonesian changelog
- `A` `CHANGELOG.md` — Created initial per-commit English changelog
- `M` `README.id.md` — Linked `CHANGELOG.id.md` from Indonesian README
- `M` `README.md` — Linked `CHANGELOG.md` from English README

---

## `808da1e` (2026-11-30): Fix swapped axis title on horizontal Simulator contribution chart

Corrected the swapped x- and y-axis titles on the horizontal variance contribution bar chart inside the Simulator tab in `index.html`.

### Changed files (1)

- `M` `index.html` — Swapped horizontal bar chart axis labels back to the right axes in the Simulator tab

---

## `61d6e8b` (2026-11-26): Reorganize bilingual README around findings, dashboard guide, and local run steps

Restructured both `README.md` and `README.id.md` to highlight key multilevel modeling findings first, document all 12 dashboard tabs and Simulator controls, and provide clear local HTTP server instructions.

### What changed

- **Findings-first README structure (`README.md`, `README.id.md`):** Brought research questions, M1–M4 model comparison tables, robustness checks, and recommendations to the top.
- **Dashboard & local run guide (`README.md`, `README.id.md`):** Added a grouped guide to the 12 dashboard tabs, Simulator controls, limitations, and `python -m http.server 8000` setup.

### Changed files (2)

- `M` `README.id.md` — Reorganized Indonesian README around key findings, 12-tab guide, and local run steps
- `M` `README.md` — Reorganized English README around key findings, 12-tab guide, and local run steps

---

## `b6875ed` (2026-11-24): Add analysis notebook and data, document how to reproduce

Added the Python multilevel analysis notebook and underlying Excel dataset to the repository, and documented step-by-step reproduction instructions in both READMEs.

### What changed

- **Analysis notebook & dataset (`FINAL_RASIO.ipynb`, `Final Round Data.xlsx`):** Added the `statsmodels` `MixedLM` notebook and the 900-student, 30-school survey workbook.
- **Reproduction docs (`README.md`, `README.id.md`):** Documented Python package dependencies and notebook execution steps in English and Indonesian.

### Changed files (4)

- `A` `FINAL_RASIO.ipynb` — Added Jupyter notebook running M1–M4 `MixedLM` models, robustness checks, and diagnostics
- `A` `Final Round Data.xlsx` — Added raw 900-student, 30-school survey dataset
- `M` `README.id.md` — Added Python reproduction steps and dataset/notebook links in Indonesian
- `M` `README.md` — Added Python reproduction steps and dataset/notebook links in English

---

## `a0bdc4c` (2026-11-24): Align dashboard with Python notebook and add Indonesian README

Aligned the embedded model estimates in `index.html` with the Python `statsmodels` `MixedLM` notebook outputs (including M4 variances `tau00 = 1.876` and `sigma^2 = 0.365`), updated `README.md`, and created `README.id.md`.

### What changed

- **Dashboard calculation alignment (`index.html`):** Updated embedded M4 variance figures and model outputs to match the Python notebook.
- **Bilingual README setup (`README.md`, `README.id.md`):** Added the `English · Bahasa Indonesia` switcher, updated `README.md` tables to match `MixedLM` estimates, and created `README.id.md`.

### Changed files (3)

- `A` `README.id.md` — Created Indonesian README explaining the multilevel analysis and dashboard
- `M` `README.md` — Updated model tables to match Python `MixedLM` outputs and added Indonesian language link
- `M` `index.html` — Synchronized embedded M4 variance and dashboard values with the Python notebook

---

## `872ade5` (2026-11-06): Upload initial README

Added `README.md` summarizing the two-level linear mixed model analysis of 900 students across 30 schools, covering variance decomposition, student/school predictors, and the random slope for study hours.

### Changed files (1)

- `A` `README.md` — Added initial English README documenting the two-level mixed model analysis

---

## `3680612` (2026-10-08): Upload initial HTML dashboard

Uploaded the initial self-contained interactive HTML dashboard (`index.html`) for exploring the mathematics achievement multilevel analysis.

### Changed files (1)

- `A` `index.html` — Uploaded initial self-contained HTML dashboard with inline Chart.js and styles
