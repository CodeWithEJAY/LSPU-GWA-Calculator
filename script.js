const G = [
    ["1.00", "99-100", "Excellent", "g"],
    ["1.25", "96-98", "Excellent", "g"],
    ["1.50", "93-95", "Very Satisfactory", "b"],
    ["1.75", "90-92", "Very Satisfactory", "b"],
    ["2.00", "87-89", "Satisfactory", "y"],
    ["2.25", "84-86", "Satisfactory", "y"],
    ["2.50", "81-83", "Fairly Satisfactory", "o"],
    ["2.75", "78-80", "Fairly Satisfactory", "o"],
    ["3.00", "75-77", "Passed", "v"],
    ["4.00", "70-74", "Conditional Failure", "v"],
    ["5.00", "69 and below", "Failed", "r"],
    ["INC", "", "Incomplete", "r"],
    ["DRP", "", "Dropped", "r"]
];

/* ---------- Helpers ---------- */
const $ = id => document.getElementById(id);
const info = v => G.find(g => g[0] === v);

function esc(s) {
    return s.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
}

function showErr(el, m) {
    el.className = "res show";
    el.innerHTML = `<span class="tag no">${m}</span>`;
}

/* ---------- Grading Table (About Section) ---------- */
$("gt").insertAdjacentHTML(
    "beforeend",
    G.map(g => `
        <tr>
            <td>${g[0]}</td>
            <td>${g[1] || "—"}</td>
            <td><span class="badge ${g[3]}">${g[2]}</span></td>
        </tr>`).join("")
);

/* ---------- Dropdown Options ---------- */
const gOpts =
    '<option value="">Select grade</option>' +
    G.map(g => `<option value="${g[0]}">${g[0]}${g[1] ? " (" + g[1] + ")" : ""} - ${g[2]}</option>`).join("");

const tOpts = ["1st Semester", "2nd Semester", "Inter-semester"]
    .map(t => `<option>${t}</option>`)
    .join("");

let ay = "";
for (let y = 2020; y <= 2031; y++) {
    ay += `<option>${y}-${y + 1}</option>`;
}

/* ---------- Semestral GWA: add subject row ---------- */
function addRow() {
    const d = document.createElement("div");
    d.className = "row";

    d.innerHTML = `
        <div>
            <label>Course Code</label>
            <input class="cc" placeholder="e.g. ITEC 101">
        </div>
        <div class="wide">
            <label>Course Description</label>
            <input class="cd" placeholder="e.g. Introduction to Computing">
        </div>
        <div>
            <label>Units</label>
            <input class="cu" type="number" min="0" step="0.5" placeholder="e.g. 3">
        </div>
        <div>
            <label>Type of Course/Subject</label>
            <select class="ct">
                <option>Major/Core</option>
                <option>GE Course</option>
                <option>PE/PATHFIT</option>
                <option>NSTP (CWTS/ROTC)</option>
                <option>SP/Thesis</option>
            </select>
        </div>
        <div>
            <label>Grade</label>
            <select class="cg">${gOpts}</select>
        </div>
        <button class="del" title="Delete subject" aria-label="Delete subject">✕</button>`;

    d.querySelector(".del").onclick = () => {
        if (document.querySelectorAll("#rows .row").length > 1) d.remove();
    };

    $("rows").appendChild(d);
}

/* ---------- Cumulative GWA: add term row ---------- */
function addC() {
    const d = document.createElement("div");
    d.className = "row c";

    d.innerHTML = `
        <div>
            <label>Term/Semester</label>
            <select class="t">${tOpts}</select>
        </div>
        <div>
            <label>Academic Year (A.Y.)</label>
            <select class="a">${ay}</select>
        </div>
        <div>
            <label>Number of Subjects</label>
            <input class="n" type="number" min="1" placeholder="e.g. 8">
        </div>
        <div>
            <label>Units</label>
            <input class="u" type="number" min="0" step="0.5" placeholder="e.g. 24">
        </div>
        <div>
            <label>Term GWA</label>
            <input class="w" type="number" min="1" max="5" step="0.01" placeholder="e.g. 1.45">
        </div>
        <button class="del" title="Delete term" aria-label="Delete term">✕</button>`;

    d.querySelector(".del").onclick = () => {
        if (document.querySelectorAll("#crows .row").length > 1) d.remove();
    };

    $("crows").appendChild(d);
}

/* ---------- Start with two rows in each calculator ---------- */
addRow();
addRow();
addC();
addC();

$("add").onclick = addRow;
$("cadd").onclick = addC;

/* ---------- Semestral GWA: Calculate ---------- */
$("calc").onclick = () => {
    const rows = [...document.querySelectorAll("#rows .row")];
    let sum = 0, units = 0, bad = [], list = "", allUnits = 0;

    for (const r of rows) {
        const code = r.querySelector(".cc").value.trim() || "(no code)";
        const u = parseFloat(r.querySelector(".cu").value);
        const g = r.querySelector(".cg").value;

        if (!(u > 0) || !g) {
            showErr($("res"), "Please fill in valid units and a grade for every subject.");
            return;
        }

        const i = info(g);
        const n = parseFloat(g);
        allUnits += u;

        // Not Dean's Lister material: INC, DRP, or grade worse than 2.00
        if (isNaN(n) || n > 2) bad.push(code + " (" + g + ")");

        // INC/DRP are not counted in the average
        if (!isNaN(n)) {
            sum += n * u;
            units += u;
        }

        list += `
            <div>
                <span>${esc(code)} · ${r.querySelector(".ct").value} · ${u}u</span>
                <span><b>${g}</b> <span class="badge ${i[3]}">${i[2]}</span></span>
            </div>`;
    }

    const res = $("res");
    res.className = "res show";

    if (!units) {
        showErr(res, "No numeric grades to compute (all INC/DRP). You do not qualify for Dean’s Lister.");
        return;
    }

    const gwa = sum / units;
    const q = !bad.length && gwa <= 1.75;

    res.innerHTML = `
        <div>${$("term").value} · ${$("year").value}</div>
        <div class="big">${gwa.toFixed(2)}</div>
        <div>GWA (${units} of ${allUnits} units counted)</div>
        <span class="tag ${q ? "ok" : "no"}">
            ${q ? "Qualifies for Dean’s Lister" : "Doesn’t qualify for Dean’s Lister"}
        </span>
        ${q ? "" : `<div class="why">${bad.length ? "Grades disqualifying: " + esc(bad.join(", ")) : "GWA is above 1.75"}</div>`}
        <div class="list">${list}</div>`;
};

/* ---------- Cumulative GWA: Calculate ---------- */
$("ccalc").onclick = () => {
    let s = 0, u = 0;

    for (const r of document.querySelectorAll("#crows .row")) {
        const x = parseFloat(r.querySelector(".u").value);
        const w = parseFloat(r.querySelector(".w").value);

        if (!(x > 0) || !(w >= 1 && w <= 5)) {
            showErr($("cres"), "Enter valid units and a term GWA (1.00–5.00) for every term.");
            return;
        }

        s += x * w;
        u += x;
    }

    const c = s / u;
    const r = Math.round(c * 100) / 100;

    let l = r <= 1.20 ? "Summa Cum Laude"
        : r <= 1.45 ? "Magna Cum Laude"
        : r <= 1.75 ? "Cum Laude"
        : "";

    $("cres").className = "res show";
    $("cres").innerHTML = `
        <div class="big">${c.toFixed(2)}</div>
        <div>Cumulative GWA (${u} units)</div>
        <span class="tag ${l ? "lh" : "no"}">
            ${l ? "Qualifies: " + l : "Doesn’t qualify for Latin Honors"}
        </span>
        <div class="why">Also requires no grade below 2.00 and no failed/dropped subjects. Confirm with the Registrar.</div>`;
};

$("burger").onclick = () => $("links").classList.toggle("open");
$("links").onclick = () => $("links").classList.remove("open");

const io = new IntersectionObserver(
    entries => entries.forEach(x => {
        if (x.isIntersecting) {
            x.target.classList.add("in");
            io.unobserve(x.target);
        }
    }),
    { threshold: 0.1 }
);

document.querySelectorAll(".fade").forEach(e => io.observe(e));