# Post-quantum security course

An interactive, self-paced course in 80 lessons: *Post-Quantum Cryptography & AI-Era Cybersecurity: From Fundamentals to Research Depth*. It runs in the browser, with a course tree on the left, an animated scene of the system in the center and the lesson text on the right.

![The course page open at Lesson 11.1, with the course tree, an animated scene and the text of the step](preview.png)

Every full lesson takes one concrete system through the same ten steps: scenario, initial state, data flow, trust boundaries, threat model, attack, failure, mathematical defense, standards, and a knowledge check with a hidden answer.

## Status

| # | Module | Lessons | Written in full |
|---|---|---|---|
| 1 | Cryptography in Daily and AI Life | 4 | 4 |
| 2 | Symmetric Ciphers, Hashes and Integrity | 6 |  |
| 3 | Public-Key Cryptography Foundations | 5 |  |
| 4 | Secure Web Connections and PKI | 7 |  |
| 5 | Authentication, Identity and Sessions | 5 |  |
| 6 | Software, Supply Chain and Memory Safety | 6 |  |
| 7 | Financial, Blockchain and Ledger Security | 5 |  |
| 8 | Critical Infrastructure and Cyber-Physical Recovery | 7 |  |
| 9 | AI Security and Autonomous Trust Boundaries | 7 |  |
| 10 | Quantum Computing and Cryptanalytic Threat Models | 9 |  |
| 11 | Mathematical Foundations of Post-Quantum Cryptography | 7 | 7 |
| 12 | NIST PQC Standards and Implementation Engineering | 6 |  |
| 13 | Enterprise PQC Migration and Automated Discovery | 6 |  |
| | **Total** | **80** | **11** |

All 80 titles and learning objectives are in place. A lesson that is written in full also has an animated scene, a hands-on lab and a self-check. The Reading Room lists 26 books, standards and papers in five tracks, each paired with lessons.

## Open the course

Get a copy with **Code > Download ZIP**, or with Git:

```
git clone https://github.com/mainakbagui/PQC-course.git
cd PQC-course
```

Browsers do not let a page load its lessons straight from disk, so start a small local server in this folder:

```
python -m http.server 8000 --directory docs
```

Then open <http://localhost:8000>. On macOS and Linux the command may be `python3`. Your progress is saved in the browser you use.

To read everything in one file instead, open [curriculum.md](curriculum.md). It holds the syllabus, the Reading Room and every lesson written so far.

## What is where

| Path | Contents |
|---|---|
| `docs/` | The course page: `index.html`, `app.js` (navigation and progress), `scene.js` (animation), `art.js` (drawings), `labs.js` (labs) and `app.css` |
| `docs/lessons/` | One Markdown file for each written lesson |
| `examples/` | The Python programs behind the worked examples |
| `tools/` | The scripts that build `docs/course.json`, the scenes and `curriculum.md` |
| `tests/` | Checks of the numbers, the lessons, the labs and the layout |

`docs/course.json` and `curriculum.md` are generated. Change `tools/syllabus.py` or the lesson files, then build again.

## Add a lesson

1. Write `docs/lessons/mNN-lNN.md` in the shape of an existing lesson: a `scene` block, ten sections that start with `## Step N:`, two asides with hidden answers, one lab button, and a Step 10 with a hidden answer and four "What You Learned" items.
2. Describe its scene in a script such as `tools/scenes2.py`. The comment at the top of `docs/scene.js` explains the format. Add the lab to `docs/labs.js`.
3. Build:

```
python tools/syllabus.py
python tools/scenes1.py
python tools/scenes2.py
node tools/curriculum.mjs
```

After `npm install`, `node tools/contact-sheet.cjs m11-l2` puts the ten scenes of a lesson into one picture, which makes overlapping labels easy to spot.

## Run the checks

```
pip install numpy
python tests/numbers.py

npm install
npx playwright install chromium
npm test
```

`tests/numbers.py` recomputes worked numbers, confirms that the text states them, and runs every Python block in the lessons. `npm test` opens every written lesson in a browser, compares the labs of Lessons 11.2 to 11.7 with the text, and looks for broken formulas and for content that sticks out at four screen widths.

## Accuracy

Standards, sizes and dates were checked on 29 December 2026 and will age. FIPS 206 (FN-DSA), for example, had no public draft on that day. The small parameters in the labs and examples make the mathematics visible and give no security, so do not use this code to protect data.

## License

The course is under the [MIT License](LICENSE). The files in `docs/vendor/` keep their own licenses: KaTeX and markdown-it are under the MIT License, and the KaTeX fonts are under the SIL Open Font License 1.1. Their notices are in [docs/vendor/LICENSES.txt](docs/vendor/LICENSES.txt). The page also loads Source Sans 3, Source Serif 4 and Source Code Pro from Google Fonts.
