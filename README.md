# lorem-ipsum

<p align="center">
  <img src="docs/screenshot.png" width="48%"/>
  <img src="docs/screenshot-2.png" width="48%"/>
</p>

small lorem ipsum generator. paragraphs, sentences, or words. has an option to wrap the output in html tags so you can paste it straight into a mockup.

## what it does

- pick the unit: paragraphs, sentences, or words
- pick a count between 1 and 50
- optional checkbox to wrap output in `<p>` tags, with every few blocks turned into `<h2>` so the page has some shape
- preview area, copy button

word counts per sentence are picked from a small range (8 to 16) and sentences per paragraph are 3 to 7, so the output looks varied instead of all the same length.

## how to run it

just open `index.html` in a browser. no build, no server needed.

```
git clone https://github.com/secanakbulut/lorem-ipsum.git
cd lorem-ipsum
open index.html
```

## stack

vanilla html, css, js. one of each file.

## license

released under PolyForm Noncommercial 1.0.0. fine for personal use, not for resale.
