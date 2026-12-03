# Accounting Lab — bookkeeping exercises and games

🇫🇷 [Français](README.md) · **English** · 🇪🇸 [Español](README.es.md)

Short exercises and games to practise what accounting software won't do for you: spot an error, choose and defend a method, assign a transaction to the right year, read a balance sheet.

**▶ Online: [edu-fpar.github.io/accounting-lab/en/](https://edu-fpar.github.io/accounting-lab/en/)** (computer and phone) · *prototype*

<p align="center"><img src="captures/galerie-en.jpg" alt="Webtoon, Client messages live (Max after a wrong answer), The wheel of accounts, Accounting trio, The banking app, Snapshot or film?" width="760"></p>

## 13 games, grouped by theme

Client messages live (with Max, the commentator) · Accounting trio · Webtoon · Snapshot or film? · The wheel of accounts · Expense or asset? (swipe) · The banking app (bank reconciliation) · The balance sheet scales · Cash flow plumbing · Balance sheet towers · Spot the error · Allocation bases · Year-end adjustments, touch version (slider and badges) (level 1 in English; levels 2 and 3 in French only for now).

The home page starts with the **themes** (the bakery, a small business, student life, an online fashion brand, men's football, women's football); each theme has its own page with its games and levels (`#theme/boulangerie`), the games for fun first and the classic exercises last. Student life, the fashion brand and football are adapted to UK accounting (a sole trader, a small limited company, a Championship club, a grassroots club) and to Spanish accounting; the French Football Federation theme stays in French. Settings (⚙): animations and humour (plain, fun, trash).

Two older variants remain available by direct link but are not shown on the home pages: year-end adjustments with drop-down lists (`#frise`) and client messages without the commentator (`#messages`).

## Three languages, three accounting frameworks

French (PCG), English (UK, FRS 102, £, Sage 50 default nominal codes) and Spanish (PGC 2007): contents are **adapted** to each country, not just translated. Language: selector at the top right or `?lang=en`.

## Markdown contents: themes and levels

Each game reads its questions from a markdown file (one game × one theme × one level × one language): `contenus/<lang>/<game>/<theme>-n<level>.md`. Format (in French): [docs/format-contenus/](docs/format-contenus/README.md).

- **Import** (“For teachers” section of the home page, or a game's toolbar button; the game is recognised from the `jeu:` header line): paste, pick a file or give a web address — works on phones too.
- **Direct link** to a game, theme, level and step: `?lang=en#swipe/boulangerie/1?etape=4`; content published elsewhere: `#swipe?src=https://…/my-content.md`.
- **Write with an AI**: the skill [`skill/accounting-lab-contenus`](skill/accounting-lab-contenus/SKILL.md) guides the writing and checks the file with the games' own code. See also [`llms.txt`](llms.txt).

## SCORM export

**Share → SCORM package**: one level, one game with all its levels, or a whole theme (theme page) in a SCORM 1.2 `.zip` for Moodle or any LMS — only the game is shown, progress is resumed, the score (best percentage) and pass status (≥ 50%) are reported.

## Run, edit

No installation, no dependencies: open `index.html`, or `node tools/serve.js` → http://localhost:8765/. Tools: see the French [README](README.md) and [docs/developpeurs.md](docs/developpeurs.md).

**Points to check**: the accounting choices we are not sure about are listed, each with a reference, in [docs/points-a-verifier.md](docs/points-a-verifier.md). Reply quoting the reference (e.g. `AL-UK-01`) with the hashtag **#AccountingLab**.

## Author

**François Parlant** — [edu-fpar.github.io](https://edu-fpar.github.io) (all my educational apps)

[LinkedIn](https://www.linkedin.com/in/francois-parlant/) · [Facebook](https://www.facebook.com/Edu.fpar/) · [Instagram](https://www.instagram.com/edu.fpar/) · [YouTube](https://www.youtube.com/c/enparlantdebureautiqueformezvous) · [ORCID 0009-0002-8059-6408](https://orcid.org/0009-0002-8059-6408) · [OSF](https://osf.io/user/czqkv) · [Zenodo (my publications)](https://zenodo.org/search?q=metadata.creators.person_or_org.identifiers.identifier%3A%220009-0002-8059-6408%22)

A comment, an accounting mistake, an idea for a game? Message me on LinkedIn or on the Edu.fpar Facebook Page, with **#AccountingLab**.
