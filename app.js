// 100-word latin-ish dictionary
const DICT = [
  "lorem","ipsum","dolor","sit","amet","consectetur","adipiscing","elit","sed","do",
  "eiusmod","tempor","incididunt","ut","labore","et","dolore","magna","aliqua","enim",
  "ad","minim","veniam","quis","nostrud","exercitation","ullamco","laboris","nisi","aliquip",
  "ex","ea","commodo","consequat","duis","aute","irure","in","reprehenderit","voluptate",
  "velit","esse","cillum","fugiat","nulla","pariatur","excepteur","sint","occaecat","cupidatat",
  "non","proident","sunt","culpa","qui","officia","deserunt","mollit","anim","id",
  "est","laborum","at","vero","eos","accusamus","iusto","odio","dignissimos","ducimus",
  "blanditiis","praesentium","voluptatum","deleniti","atque","corrupti","quos","quas","molestias",
  "excepturi","occaecati","cupiditate","provident","similique","mollitia","animi","laudantium",
  "totam","rem","aperiam","eaque","ipsa","quae","ab","illo","inventore","veritatis","quasi",
  "architecto","beatae"
];

const $ = (id) => document.getElementById(id);

// pick int in [min, max] inclusive
function rint(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickWord() {
  return DICT[Math.floor(Math.random() * DICT.length)];
}

function makeSentence() {
  const len = rint(8, 16);
  const words = [];
  for (let i = 0; i < len; i++) words.push(pickWord());
  // capitalize first
  words[0] = words[0][0].toUpperCase() + words[0].slice(1);
  // toss in a comma somewhere in longer ones
  if (len > 10) {
    const c = rint(3, len - 3);
    words[c] = words[c] + ",";
  }
  return words.join(" ") + ".";
}

function makeParagraph() {
  const n = rint(3, 7);
  const sents = [];
  for (let i = 0; i < n; i++) sents.push(makeSentence());
  return sents.join(" ");
}

function makeWords(n) {
  const w = [];
  for (let i = 0; i < n; i++) w.push(pickWord());
  w[0] = w[0][0].toUpperCase() + w[0].slice(1);
  return w.join(" ");
}

function generate() {
  const unit = $("unit").value;
  let count = parseInt($("count").value, 10);
  if (isNaN(count) || count < 1) count = 1;
  if (count > 50) count = 50;
  $("count").value = count;

  const wrap = $("wrap").checked;
  let out = "";

  if (unit === "words") {
    const text = makeWords(count);
    out = wrap ? `<p>${text}</p>` : text;
  } else if (unit === "sentences") {
    const parts = [];
    for (let i = 0; i < count; i++) parts.push(makeSentence());
    if (wrap) {
      // each sentence in its own p, every 4th becomes h2
      out = parts.map((s, i) => {
        const tag = (i % 4 === 3) ? "h2" : "p";
        // strip trailing dot from headings, looks weird
        const body = tag === "h2" ? s.replace(/\.$/, "") : s;
        return `<${tag}>${body}</${tag}>`;
      }).join("\n");
    } else {
      out = parts.join(" ");
    }
  } else {
    // paragraphs
    const parts = [];
    for (let i = 0; i < count; i++) parts.push(makeParagraph());
    if (wrap) {
      out = parts.map((p, i) => {
        const tag = (i % 3 === 0 && i !== 0) ? "h2" : "p";
        const body = tag === "h2" ? p.split(".")[0] : p;
        return `<${tag}>${body}</${tag}>`;
      }).join("\n\n");
    } else {
      out = parts.join("\n\n");
    }
  }

  $("preview").textContent = out;
}

function copyOut() {
  const text = $("preview").textContent;
  if (!text) return;
  navigator.clipboard.writeText(text).then(() => {
    const btn = $("copy");
    const old = btn.textContent;
    btn.textContent = "copied";
    setTimeout(() => { btn.textContent = old; }, 1200);
  });
}

$("gen").addEventListener("click", generate);
$("copy").addEventListener("click", copyOut);

// run once on load so the box isn't empty
generate();
