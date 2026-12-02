// shared js (all pages)
const $ = (s) => document.querySelector(s);
const SLOTS = ["09:00", "10:00", "11:30", "14:00"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const STATUS = ["Pending", "Confirmed", "Arrived", "Completed", "No-show", "Cancelled"];
const UP = ["Pending", "Confirmed", "Arrived"];
const DEAD = ["Cancelled", "No-show"];
const param = (k) => new URLSearchParams(location.search).get(k);
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => "&#" + c.charCodeAt(0) + ";");

const dayStr = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};
const weekday = (s) => new Date(s + "T12:00").getDay();
const nice = (s) => new Date(s + "T12:00").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
const t12 = (t) => new Date("2000-01-01T" + t).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
const nextWeekday = (k) => {
  let i = 0;
  while (k > 0) if (![0, 6].includes(weekday(dayStr(++i)))) k--;
  return dayStr(i);
};

const seed = () => ({
  next: 100,
  me: null,
     docs: [
    { id: 1, name: "Dr. Sarah Essam", spec: "Cardiology", exp: 12, fee: 60, room: "Room 204", days: [1, 2, 3, 4, 5], hours: "all", on: 1, bio: "Consultant cardiologist focused on heart health checks and long-term care." },
    { id: 2, name: "Dr. Diaa Alawady",spec:"General medicine" , exp: 9, fee: 40, room: "Room 101", days: [1, 2, 3, 4, 5], hours: "all", on: 1, bio: "Family doctor for check-ups, common illnesses and preventive care." },
    { id: 3, name: "Dr. Farah Gamal", spec: "Dermatology", exp: 7, fee: 55, room: "Room 108", days: [1, 3, 5], hours: "all", on: 1, bio: "Treats skin, hair and nail conditions for adults and children." },
    { id: 4, name: "Dr. Shahd Nehad", spec: "Orthopedics", exp: 6, fee: 70, room: "Room 305", days: [2, 4], hours: "all", on: 1, bio: "Orthopedic surgeon for joint, bone and sports injuries." },
    { id: 5, name: "Dr. Youssef Hisham", spec: "Neurology", exp: 10, fee: 65, room: "Room 110", days: [1, 2, 3, 4, 5], hours: "all", on: 1, bio: "Neurology specialist focused on brain and nervous system health." },
  ],
  pats: [
    { id: 1, name: "Alex Morgan", email: "alex.morgan@email.com" },
    { id: 2, name: "Mia Johnson", email: "mia.johnson@email.com" },
    { id: 3, name: "Ethan Taylor", email: "ethan.taylor@email.com" },
    { id: 4, name: "Daniel Lee", email: "daniel.lee@email.com" },
    { id: 5, name: "Sophie Evans", email: "sophie.evans@email.com" },
  ],
  appts: [
    { id: 1, pid: 1, did: 1, date: nextWeekday(1), time: "10:00", st: "Confirmed", type: "Consultation", note: "" },
    { id: 2, pid: 1, did: 3, date: nextWeekday(3), time: "14:00", st: "Confirmed", type: "Consultation", note: "" },
    { id: 3, pid: 1, did: 2, date: dayStr(-14), time: "09:00", st: "Cancelled", type: "Check-up", note: "" },
    { id: 4, pid: 1, did: 2, date: dayStr(-10), time: "10:00", st: "Completed", type: "Check-up", note: "" },
    { id: 5, pid: 1, did: 1, date: dayStr(-25), time: "11:30", st: "Completed", type: "Follow-up", note: "" },
    { id: 6, pid: 4, did: 1, date: dayStr(0), time: "09:00", st: "Completed", type: "Heart health check", note: "" },
    { id: 7, pid: 5, did: 1, date: dayStr(0), time: "10:00", st: "Completed", type: "Consultation", note: "" },
    { id: 8, pid: 2, did: 1, date: dayStr(0), time: "11:30", st: "Arrived", type: "Follow-up", note: "" },
    { id: 9, pid: 3, did: 1, date: dayStr(0), time: "14:00", st: "Confirmed", type: "Consultation", note: "" },
    { id: 10, pid: 2, did: 2, date: nextWeekday(2), time: "11:30", st: "Pending", type: "Consultation", note: "" },
  ],
});

let db = JSON.parse(localStorage.wc || "null") || seed();
const save = () => (localStorage.wc = JSON.stringify(db));
const updates = [
  { id: 1, name: "Dr. Sarah Essam", spec: "Cardiology", exp: 12 },
  { id: 2, name: "Dr. Diaa ALawady", spec: "General medicine", exp: 9 },
  { id: 3, name: "Dr. Farah Gamal", spec: "Dermatology", exp: 7 },
  { id: 4, name: "Dr. Shahd Nehad", spec: "Orthopedics", exp: 6 },
];
updates.forEach((v) => { const d = db.docs.find((x) => Number(x.id) === v.id); if (d) Object.assign(d, v); });
if (!db.docs.some((d) => d.name === "Dr. Youssef Hisham")) {
  const id = db.docs.some((d) => Number(d.id) === 5) ? Math.max(...db.docs.map((d) => Number(d.id) || 0)) + 1 : 5;
  db.docs.push({ id, name: "Dr. Youssef Hisham", spec: "Neurology", exp: 10, fee: 65, room: "Room 110", days: [1, 2, 3, 4, 5], hours: "all", on: 1, bio: "Neurology specialist focused on brain and nervous system health." });
}
db.next = Math.max(Number(db.next) || 1, ...db.docs.map((d) => (Number(d.id) || 0) + 1));
save();
const doc = (id) => db.docs.find((d) => d.id == id);
const pat = (id) => db.pats.find((p) => p.id == id);

const role = document.body.dataset.role;
const allowed = !role || (db.me && db.me.role === role);
if (!allowed) location.replace("login-page.html");
if (allowed && db.me && $("#who")) $("#who").textContent = db.me.name;
if ($("#logout")) $("#logout").onclick = () => { db.me = null; save(); };

const docCard = (d) => `<div class="car"><h4>${esc(d.spec)}</h4><h2>${esc(d.name)}</h2><p>${d.exp} years of experience</p><button type="button" onclick="location.href='doctor-profile.html?id=${d.id}'">View profile</button></div>`;
const statusOptions = (cur) => STATUS.map((s) => `<option ${s === cur ? "selected" : ""}>${s}</option>`).join("");
const pickDoc = () => doc(param("id")) || db.docs.find((x) => x.on) || db.docs[0];
const byTime = (a, b) => (a.date + a.time).localeCompare(b.date + b.time);

const apRows = (list) => list.map((a) => `
  <tr>
    <td>${esc(pat(a.pid)?.name)}</td><td>${esc(doc(a.did)?.name)}</td><td>${nice(a.date)}, ${t12(a.time)}</td>
    <td><select data-st="${a.id}">${statusOptions(a.st)}</select></td>
  </tr>`).join("") || '<tr><td colspan="4">No appointments.</td></tr>';
const statusChange = (draw) => (document.onchange = (e) => {
  const a = db.appts.find((x) => x.id == e.target.dataset.st);
  if (a) { a.st = e.target.value; save(); draw(); }
});

const pages = {
  // login page js
  login() {
    $("#reset").onclick = () => { localStorage.removeItem("wc"); location.reload(); };
    $("form").onsubmit = (e) => {
      e.preventDefault();
      const r = e.submitter.dataset.role;
      const p = db.pats.find((x) => x.email === $("#email").value.trim());
      if (r === "patient" && !p) return ($("#err").textContent = "No patient account with that email. Please sign up.");
      const doctor = doc(1) || db.docs[0] || { id: 1, name: "Dr. Sarah Essam" };
      db.me = r === "patient" ? { role: r, id: p.id, name: p.name }
            : r === "doctor" ? { role: r, id: doctor.id, name: doctor.name }
            : { role: r, id: 0, name: "Jamie Miller" };
      save();
      location.href = r + "-dashboard.html";
    };
  },

  // signup page js
  signup() {
    $("form").onsubmit = (e) => {
      e.preventDefault();
      const email = $("#e").value.trim();
      if (db.pats.some((p) => p.email === email)) return ($("#err").textContent = "That email already has an account.");
      const p = { id: db.next++, name: $("#n").value.trim(), email, phone: $("#ph").value };
      db.pats.push(p);
      db.me = { role: "patient", id: p.id, name: p.name };
      save();
      location.href = "patient-dashboard.html";
    };
  },

  // patient dashboard page js
  pdash() {
    const mine = db.appts.filter((a) => a.pid === db.me.id);
    $("#name").textContent = db.me.name.split(" ")[0];
    $("#nUp").textContent = mine.filter((a) => UP.includes(a.st)).length;
    $("#nDone").textContent = mine.filter((a) => a.st === "Completed").length;
    $("#docs").innerHTML = db.docs.filter((d) => d.on).slice(0, 2).map(docCard).join("");
  },

  // doctors list page js
  doctors() {
    const draw = () => {
      const q = $("#q").value.toLowerCase().trim(), s = $("#spec").value;
      const list = db.docs.filter((d) => d.on && d.name.toLowerCase().includes(q) && (!s || d.spec === s));
      $("#count").textContent = list.length + " doctor(s) available";
      $("#list").innerHTML = list.map(docCard).join("") || '<p class="muted">No doctors match.</p>';
    };
    $("#q").oninput = draw;
    $("#spec").onchange = draw;
    draw();
  },

  // doctor profile page js
  profile() {
    const d = pickDoc();
    if (!d) return location.replace("doctors-list.html");
    $("#spec").textContent = d.spec;
    $("#name").textContent = $("#name2").textContent = d.name;
    $("#avatar").textContent = d.name.replace(/^Dr\.\s*/i, "").split(" ").map((w) => w[0]).join("").slice(0, 2);
    $("#bio").textContent = d.bio;
    $("#exp").textContent = d.exp + " years of experience";
    $("#fee").textContent = "$" + d.fee;
    $("#room").textContent = d.room;
    $("#days").textContent = d.days.map((i) => DAYS[i]).join(", ");
    $("#book").href = "appointment-booking.html?id=" + d.id;
  },

  // appointment booking page js
  booking() {
    const re = db.appts.find((a) => a.id == param("re"));
    let d = pickDoc(), dates = [], times = [], date, time = "";
    if (!d) return location.replace("doctors-list.html");
    $("#pname").textContent = db.me.name;
    if (re) {
      $("#title").textContent = "Reschedule Appointment";
      $("#ok").textContent = "Confirm new time";
      $("#bspec").disabled = $("#bdoc").disabled = true;
    }

    const taken = (s, t) => db.appts.some((a) => a.did === d.id && a.date === s && a.time === t && !DEAD.includes(a.st) && a !== re);
    const draw = () => {
      $("#dname").textContent = d ? d.name : "No doctor selected";
      $("#dinfo").textContent = d ? d.spec + ", Wellcare Medical Center" : "";
      $("#room").textContent = d ? d.room : "";
      $("#dates").innerHTML = dates.map((s) =>
        `<input class="pick-input" type="radio" name="d" id="d${s}" value="${s}" ${s === date ? "checked" : ""}>` +
        `<label for="d${s}">${nice(s)}</label>`).join("") || '<p class="muted">No dates available.</p>';
      $("#times").innerHTML = times.map((t) =>
        `<input class="pick-input" type="radio" name="t" id="t${t}" value="${t}" ${taken(date, t) ? "disabled" : ""} ${t === time ? "checked" : ""}>` +
        `<label for="t${t}">${t12(t)}</label>`).join("");
      $("#sDate").textContent = date ? nice(date) : "Not selected";
      $("#sTime").textContent = time ? t12(time) : "Not selected";
      $("#ok").disabled = !time;
    };
    const pick = (x) => {
      d = x; dates = []; time = "";
      for (let i = 0; x && dates.length < 5 && i < 21; i++) if (x.days.includes(weekday(dayStr(i)))) dates.push(dayStr(i));
      times = x ? SLOTS.filter((t) => x.hours === "all" || (x.hours === "am") === (t < "12")) : [];
      date = dates[0];
      draw();
    };
    const fillDocs = () => {
      const list = db.docs.filter((x) => x.on && (!$("#bspec").value || x.spec === $("#bspec").value));
      $("#bdoc").innerHTML = list.map((x) => `<option value="${x.id}" ${d && x.id === d.id ? "selected" : ""}>${esc(x.name)}</option>`).join("") || "<option>No doctors</option>";
      return list;
    };
    document.onchange = (e) => {
      const n = e.target;
      if (n.id === "bspec") { const list = fillDocs(); return pick(list.find((x) => d && x.id === d.id) || list[0]); }
      if (n.id === "bdoc") return pick(doc(n.value));
      if (n.name === "d") { date = n.value; time = ""; }
      if (n.name === "t") time = n.value;
      draw();
    };

    $("#ok").onclick = () => {
      const clash = db.appts.some((a) => a.pid === db.me.id && a.date === date && a.time === time && !DEAD.includes(a.st) && a !== re);
      if (clash) return ($("#err").textContent = "You already have an appointment at that time. Please choose another slot.");
      if (re) Object.assign(re, { date, time, st: "Confirmed" });
      else db.appts.push({ id: db.next++, pid: db.me.id, did: d.id, date, time, st: "Confirmed", type: "Consultation", note: "" });
      save();
      location.href = "my-appointments.html";
    };
    $("#bspec").value = d.spec;
    fillDocs();
    pick(d);
  },

  // my appointments page js
  mine() {
    const card = (a) => `
      <div class="card row appt">
        <div>
          <h3 class="dn">${esc(doc(a.did)?.name || "Doctor removed")}</h3>
          <div>${nice(a.date)}, <b class="time">${t12(a.time)}</b></div>
          <div class="muted" style="margin: 0">${doc(a.did)?.spec || ""}, ${a.type}</div>
          <span class="st ${a.st.toLowerCase()}">${a.st}</span>
        </div>
        ${UP.includes(a.st) ? `<div>
          <a class="btn s" href="appointment-booking.html?id=${a.did}&re=${a.id}">Reschedule</a>
          <button class="btn d" data-cancel="${a.id}">Cancel appointment</button>
        </div>` : ""}
      </div>`;
    const draw = () => {
      const mine = db.appts.filter((a) => a.pid === db.me.id).sort(byTime);
      for (const [id, list] of [["p-up", UP], ["p-done", ["Completed"]], ["p-cancel", DEAD]])
        $("#" + id).innerHTML = mine.filter((a) => list.includes(a.st)).map(card).join("") || '<p class="muted">Nothing here yet.</p>';
    };
    document.onclick = (e) => {
      const a = db.appts.find((x) => x.id == e.target.dataset.cancel);
      if (a && confirm("Cancel this appointment? This frees the time slot.")) { a.st = "Cancelled"; save(); draw(); }
    };
    draw();
  },

  // doctor dashboard page js
  ddash() {
    const d = doc(db.me.id) || {};
    $("#day").value = dayStr(0);
    const draw = () => {
      const list = db.appts.filter((a) => a.did === db.me.id && a.date === $("#day").value).sort(byTime);
      $("#sTotal").textContent = list.length;
      $("#sDone").textContent = list.filter((a) => a.st === "Completed").length;
      $("#sLeft").textContent = list.filter((a) => UP.includes(a.st)).length;
      $("#rows").innerHTML = list.map((a) => `
        <tr>
          <td>${t12(a.time)}</td>
          <td>${esc(pat(a.pid)?.name)}</td>
          <td>${a.type}</td>
          <td><select data-st="${a.id}">${statusOptions(a.st)}</select></td>
          <td><input data-note="${a.id}" value="${esc(a.note)}" placeholder="Add notes" /></td>
        </tr>`).join("") || '<tr><td colspan="5">No appointments on this day.</td></tr>';
    };
    $("#day").onchange = draw;
    document.onchange = (e) => {
      const a = db.appts.find((x) => x.id == (e.target.dataset.st || e.target.dataset.note));
      if (!a) return;
      if (e.target.dataset.st) a.st = e.target.value; else a.note = e.target.value;
      save(); draw();
    };
    document.querySelectorAll(".days input").forEach((c) => (c.checked = (d.days || []).includes(+c.value)));
    $("#hours").value = d.hours || "all";
    $("#saveAv").onclick = () => {
      const picked = [...document.querySelectorAll(".days input:checked")].map((c) => +c.value);
      if (!picked.length) return alert("Pick at least one working day.");
      d.days = picked; d.hours = $("#hours").value; save();
      alert("Availability saved.");
    };
    draw();
  },

  // admin dashboard page js
  adash() {
    let editing = 0;
    const draw = () => {
      $("#aDocs").textContent = db.docs.filter((d) => d.on).length;
      $("#aToday").textContent = db.appts.filter((a) => a.date === dayStr(0)).length;
      $("#aPats").textContent = db.pats.length;
      $("#aSpecs").textContent = new Set(db.docs.map((d) => d.spec)).size;
      $("#docRows").innerHTML = db.docs.map((d) => `
        <tr>
          <td>${esc(d.name)}</td><td>${d.spec}</td><td>${d.days.map((i) => DAYS[i]).join(", ")}</td>
          <td>${d.on ? "Active" : "Inactive"}</td>
          <td><button class="btn s" data-edit="${d.id}">Edit</button> <button class="btn d" data-del="${d.id}">Delete</button></td>
        </tr>`).join("");
      $("#apRows").innerHTML = apRows([...db.appts].sort(byTime));
      $("#patRows").innerHTML = db.pats.map((p) => `
        <tr>
          <td>${esc(p.name)}</td><td>${esc(p.email)}</td>
          <td><button class="btn s" data-pedit="${p.id}">Edit</button> <button class="btn d" data-pdel="${p.id}">Remove</button></td>
        </tr>`).join("");
    };

    $("#docForm").onsubmit = (e) => {
      e.preventDefault();
      let name = $("#dn").value.trim();
      if (!/^Dr\./i.test(name)) name = "Dr. " + name;
      if (db.docs.some((d) => d.id !== editing && d.name.toLowerCase() === name.toLowerCase())) return alert("This doctor already exists.");
      const v = { name, spec: $("#ds").value, fee: +$("#df").value, on: +$("#dOn").value };
      if (editing) Object.assign(doc(editing), v);
      else db.docs.push({ ...v, id: db.next++, exp: 5, room: "Room " + (100 + db.next), days: [1, 2, 3, 4, 5], hours: "all", bio: "Experienced " + v.spec.toLowerCase() + " specialist at Wellcare Medical Center." });
      editing = 0; e.target.reset(); $("#formTitle").textContent = "Add doctor"; save(); draw();
    };

    document.onclick = (e) => {
      const t = e.target.dataset;
      if (t.edit) {
        const d = doc(t.edit); editing = d.id;
        $("#dn").value = d.name; $("#ds").value = d.spec; $("#df").value = d.fee; $("#dOn").value = d.on;
        $("#formTitle").textContent = "Edit doctor"; $("#dn").focus();
      }
      if (t.del && confirm("Delete this doctor? Their appointments are removed too.")) {
        db.docs = db.docs.filter((d) => d.id != t.del); db.appts = db.appts.filter((a) => a.did != t.del);
      }
      if (t.pedit) {
        const p = pat(t.pedit);
        p.name = prompt("Patient name:", p.name) || p.name;
        p.email = prompt("Patient email:", p.email) || p.email;
      }
      if (t.pdel && confirm("Remove this patient? Their appointments are removed too.")) {
        db.pats = db.pats.filter((p) => p.id != t.pdel); db.appts = db.appts.filter((a) => a.pid != t.pdel);
      }
      if (t.edit || t.del || t.pedit || t.pdel) { save(); draw(); }
    };
    statusChange(draw);
    draw();
  },
};

// shared js (starts the page)
if (allowed) pages[document.body.dataset.page]?.();
