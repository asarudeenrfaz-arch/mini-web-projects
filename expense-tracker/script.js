let items = JSON.parse(localStorage.getItem("expenses") || "[]");
const $ = id => document.getElementById(id);
const rupee = n => "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 2 });

function save() { localStorage.setItem("expenses", JSON.stringify(items)); }

function render() {
  const total = items.reduce((s, x) => s + x.amount, 0);
  $("total").textContent = rupee(total);

  const byCat = {};
  items.forEach(x => byCat[x.cat] = (byCat[x.cat] || 0) + x.amount);
  $("bars").innerHTML = Object.keys(byCat).length
    ? Object.entries(byCat).map(([c, v]) =>
        `<div class="bar"><span>${c}</span><div class="fill" style="width:${(v / total) * 60}%"></div><span>${rupee(v)}</span></div>`).join("")
    : "<p>No expenses yet. Add your first one above.</p>";

  $("list").innerHTML = "";
  [...items].reverse().forEach(x => {
    const li = document.createElement("li");
    const left = document.createElement("div");
    const name = document.createElement("div");
    name.textContent = x.desc;
    const small = document.createElement("small");
    small.textContent = `${x.cat} · ${x.date}`;
    left.append(name, small);
    const right = document.createElement("div");
    right.textContent = rupee(x.amount) + " ";
    const del = document.createElement("button");
    del.textContent = "Delete";
    del.onclick = () => { items = items.filter(i => i.id !== x.id); save(); render(); };
    right.append(del);
    li.append(left, right);
    $("list").append(li);
  });
}

$("form").onsubmit = e => {
  e.preventDefault();
  items.push({ id: Date.now(), desc: $("desc").value.trim(), amount: +$("amt").value,
    cat: $("cat").value, date: new Date().toLocaleDateString("en-IN") });
  $("desc").value = ""; $("amt").value = "";
  save(); render();
};
render();
