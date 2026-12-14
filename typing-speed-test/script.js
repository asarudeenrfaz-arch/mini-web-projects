const sentences = [
  "The quick brown fox jumps over the lazy dog while the sun sets slowly behind the hills.",
  "Practice makes progress, so write a little code every single day and keep your commits small.",
  "A good developer reads error messages carefully before searching for answers on the internet.",
  "Building real projects is the fastest way to learn how the web actually works."
];
const $ = id => document.getElementById(id);
let target, timer, left, started;

function start() {
  clearInterval(timer);
  target = sentences[Math.floor(Math.random() * sentences.length)];
  left = 60; started = false;
  $("time").textContent = 60; $("wpm").textContent = 0; $("acc").textContent = 100;
  $("input").value = ""; $("input").disabled = false; $("input").focus();
  draw("");
}

function draw(typed) {
  $("text").innerHTML = [...target].map((ch, i) => {
    const cls = i === typed.length ? "cur" : i >= typed.length ? "" : typed[i] === ch ? "ok" : "bad";
    return `<span class="${cls}">${ch}</span>`;
  }).join("");
}

function stats(typed) {
  const correct = [...typed].filter((c, i) => c === target[i]).length;
  const mins = (60 - left) / 60 || 1 / 60;
  $("wpm").textContent = Math.round(correct / 5 / mins);
  $("acc").textContent = typed.length ? Math.round((correct / typed.length) * 100) : 100;
}

$("input").oninput = () => {
  const typed = $("input").value;
  if (!started) {
    started = true;
    timer = setInterval(() => {
      left--; $("time").textContent = left; stats($("input").value);
      if (left <= 0) end();
    }, 1000);
  }
  draw(typed); stats(typed);
  if (typed.length >= target.length) end();
};

function end() { clearInterval(timer); $("input").disabled = true; stats($("input").value); }
$("restart").onclick = start;
start();
