<p align="center">
  <img src="assets/logo.svg" alt="" width="96" />
</p>

<h1 align="center">CV Editor</h1>

<p align="center">
  <strong>One CV, one page, one click.</strong><br />
  A small editor for your CV: change it on the left, watch the A4 page update on the right, and download a PDF that both
  people and AI screeners can read.
</p>

<p align="center">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white" />
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178c6?logo=typescript&logoColor=white" />
  <img alt="Vite 8" src="https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white" />
  <img alt="Puppeteer" src="https://img.shields.io/badge/Puppeteer-PDF-40b5a4?logo=puppeteer&logoColor=white" />
  <img alt="Vitest 5" src="https://img.shields.io/badge/Vitest-5-6e9f18?logo=vitest&logoColor=white" />
</p>

<p align="center">
  <img src="docs/screenshots/editor.webp" alt="The editor: the CV's fields in a panel on the left and the finished A4 page on the right" width="900" />
</p>

<p align="center"><sub>Alex Example is made up, and so is the CV that comes with the project.</sub></p>

<p align="center">
  <a href="https://mariowork.github.io/cv-editor/"><strong>Try the live demo</strong></a><br />
  With a sample CV. Saving and the one-click PDF only work when you run it yourself.
</p>

---

## Contents

- [Why this exists](#why-this-exists)
- [What it does](#what-it-does)
- [A quick tour](#a-quick-tour)
- [Get it running](#get-it-running)
- [Updating the CV](#updating-the-cv)
  - [Where the CV lives](#where-the-cv-lives)
- [How it's built](#how-its-built)
  - [How it works](#how-it-works)
  - [Why not just print to PDF?](#why-not-just-print-to-pdf)
- [Working on the code](#working-on-the-code)

## Why this exists

My CV started as a Photoshop file. It looked good, but every new job meant moving layers around by hand. This editor
keeps that design and turns the content into plain fields.

- **The design stays put.** The page is measured in the original file's pixels, so only the words change.
- **Readable by machines too.** The PDF has real text and working links, because a CV is often read by software before
  it reaches a person.
- **Always one page.** The editor says when the content no longer fits, and can shrink the text until it does.
- **Private.** It runs on my computer and sends the CV nowhere. The content is one file, with its history in Git.

## What it does

|                         |                                                                                                        |
| ----------------------- | ------------------------------------------------------------------------------------------------------ |
| ✏️ **Live editing**     | Every change shows on the A4 page as you type.                                                         |
| 🧱 **Sections**         | Text, timelines and skill chips. Add, reorder, hide or delete them, or move one to the sidebar.        |
| 🎨 **Formatting**       | Fonts, colours, text size, photo size and how round the chips are.                                     |
| 📄 **Download PDF**     | One A4 page with real text and links, named after the person and their job title. Unsaved edits count. |
| 📏 **Fits on one page** | A warning when it doesn't, and a button that finds the largest text size that does.                    |
| ↩️ **Undo and redo**    | <kbd>Ctrl</kbd>+<kbd>Z</kbd> and <kbd>Ctrl</kbd>+<kbd>Y</kbd>. A burst of typing is one step.          |
| 💾 **Save**             | <kbd>Ctrl</kbd>+<kbd>S</kbd> writes the project's own file. The browser warns before you lose edits.   |
| 🗂️ **Other versions**   | Export and import the CV as JSON, for another language or a specific application.                      |

On a Mac, use <kbd>⌘</kbd> instead of <kbd>Ctrl</kbd>.

## A quick tour

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/sections.webp" alt="Editing a job in the Work Experience section, with unsaved changes" /></td>
    <td width="50%"><img src="docs/screenshots/formatting.webp" alt="The Formatting panel, with the page in green and other fonts" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Each job is a card: dates, title, company and one line per achievement.</sub></td>
    <td align="center"><sub>Same content, another look: fonts, colours and rounder chips.</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/overflow.webp" alt="A warning that the content does not fit on one A4 page, with a Scale text to fit button" /></td>
    <td width="50%"><img src="docs/screenshots/page.webp" alt="The finished A4 page on its own" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Too much to say? One button scales the text to fit.</sub></td>
    <td align="center"><sub>The page, as it comes out in the PDF.</sub></td>
  </tr>
</table>

## Get it running

You need **Node 26** (LTS, pinned in `.node-version`), **Yarn 1**, and
**Chrome or Edge** for the PDF.

```bash
git clone https://github.com/MarioWork/cv-editor.git
cd cv-editor
yarn
yarn dev
```

Open http://localhost:5173. It starts with a sample CV: replace it with yours. If the PDF button can't find your browser, set `CHROME_PATH` to its program file.

## Updating the CV

1. Run `yarn dev` and make the change.
2. Check that there is no "does not fit" warning.
3. **Save**, then **Download PDF**.
4. Commit `data/cv.json`, so there is a version to go back to.

Trying something for one application? **Export JSON** first, and import it again afterwards. An import counts as an
unsaved change, so nothing is overwritten until you save.

### Where the CV lives

Everything, words and formatting, is in [`data/cv.json`](data/cv.json). Uploaded photos are stored inside it. If you edit
that file by hand while the editor is open, reload the tab before saving, or Save puts the old version back.

> [!IMPORTANT]
> Your own CV holds your phone number, email and work history. If you keep it in Git, use a private repository.

## How it's built

```
data/cv.json          the CV
server/               two endpoints added to the Vite dev server
  cvFile/               reads and saves data/cv.json
  cvPdf/                turns the CV into a PDF
  lib/                  what both share: errors, checking the CV, safe file writes
src/
  application/        app-wide setup (fonts)
  common/             reusable parts: api/, components/, utils/
  pages/CvEditor/     the editor
    components/CvPage/       the A4 page
    components/EditorPanel/  the fields on the left
    hooks/                   undo, saving, shortcuts, zoom, page fit
  testUtils/          test setup and a made-up CV
  types/              the shape of cv.json, and small shared types
```

### How it works

```
                 the editor (your browser)
        fields  ─▶  undo history  ─▶  A4 page
           ▲                │
      load │           Save │           Download PDF
           │                ▼                │
           └────────  data/cv.json           ▼
                                      headless Chrome  ─▶  PDF
```

- **Loading** reads `data/cv.json` through the dev server, and checks that it is a CV.
- **Editing** never changes the current CV. Each edit makes a new copy, and those copies are what undo steps through.
- **Saving** writes a temporary file and then swaps it in, so a crash can't leave half a CV.
- **Download PDF** opens this same editor in an invisible Chrome, gives it the CV exactly as it is on your screen, and
  prints the page. What you see is what you get because it is the same page.

Save and Download PDF need `yarn dev`. A build (`yarn build`) shows the CV read-only from the bundled file, with the
browser's print dialog instead of the PDF button.

### Why not just print to PDF?

That was the first version, and it went wrong quietly. Windows' "Microsoft Print to PDF" produced a US Letter page, with
a white strip down the left, and turned the whole CV into a picture. It looked almost right, but software reading it
found no text at all.

Download PDF leaves nothing to choose: always A4, always real text, always the same result.

## Working on the code

| Command        | What it does                                           |
| -------------- | ------------------------------------------------------ |
| `yarn dev`     | The editor on http://localhost:5173                    |
| `yarn lint`    | ESLint, and a check of the formatting                  |
| `yarn format`  | Formats everything with Prettier                       |
| `yarn test`    | The tests, once (`yarn test:watch` to keep them going) |
| `yarn build`   | Checks the types and builds to `dist/`                 |
| `yarn preview` | Serves that build                                      |

Before calling a change done, check that everything is green, then download the PDF and look at it: still one page, text
you can select, links that work.

```bash
yarn lint && yarn build && yarn test
```

The structure and coding rules are in [`CLAUDE.md`](CLAUDE.md).

## License

[MIT](LICENSE)
