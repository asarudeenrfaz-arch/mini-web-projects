let todos = JSON.parse(localStorage.getItem("todos") || "[]");
let filter = "all";
const list = document.getElementById("list");

function save() { localStorage.setItem("todos", JSON.stringify(todos)); }

function render() {
  list.innerHTML = "";
  const shown = todos.filter(t =>
    filter === "all" || (filter === "done" ? t.done : !t.done));
  shown.forEach(t => {
    const li = document.createElement("li");
    if (t.done) li.className = "done";
    const span = document.createElement("span");
    span.textContent = t.text;
    span.onclick = () => { t.done = !t.done; save(); render(); };
    const del = document.createElement("button");
    del.className = "del"; del.textContent = "Delete";
    del.onclick = () => { todos = todos.filter(x => x.id !== t.id); save(); render(); };
    li.append(span, del);
    list.append(li);
  });
  const left = todos.filter(t => !t.done).length;
  document.getElementById("count").textContent =
    todos.length ? `${left} task(s) left` : "No tasks yet. Add your first one.";
}

document.getElementById("form").onsubmit = e => {
  e.preventDefault();
  const input = document.getElementById("input");
  todos.push({ id: Date.now(), text: input.value.trim(), done: false });
  input.value = ""; save(); render();
};

document.getElementById("filters").onclick = e => {
  if (!e.target.dataset.f) return;
  filter = e.target.dataset.f;
  document.querySelectorAll("#filters button").forEach(b => b.classList.toggle("on", b === e.target));
  render();
};
render();
