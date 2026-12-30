/* PAGES
   Draws the site from the files in /content. You shouldn't need to change this file to update an answer. */
(function () {
  const G = window.GLVP, S = G.search;
  const $ = id => document.getElementById(id);
  const view = $("view"), box = $("q");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const faqById = Object.fromEntries(G.faq.map(f => [f.id, f]));
  const DAY = { Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday", Sat: "Saturday", Sun: "Sunday" };
  const MONTH = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  /* ---------- Text helpers ---------- */
  const url = l => G.links[l] || l;
  function href(target) {
    if (target.startsWith("link:")) return url(target.slice(5));
    return /^(#|https?:)/.test(target) ? target : "#ask";
  }
  // Answers allow only **bold**, [links](...), "- " lists, "1. " lists and paragraphs
  const inline = s => esc(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, t, h) => `<a href="${href(h)}">${t}</a>`)
    .replace(/\b(\d{3}-\d{3}-\d{4})\b/g, '<a href="tel:+1$1">$1</a>');
  function prose(text) {
    let html = "", list = "", item = "";
    const closeItem = () => { if (item) { html += item + "</li>"; item = ""; } };
    const close = () => { closeItem(); if (list) { html += `</${list}>`; list = ""; } };
    text.trim().split("\n").forEach(line => {
      const b = line.match(/^- (.*)/), n = line.match(/^\d+\. (.*)/);
      if (b || n) {
        const kind = b ? "ul" : "ol";
        if (list !== kind) { close(); list = kind; html += `<${kind}>`; }
        closeItem(); item = "<li>" + inline((b || n)[1]);
      } else if (!line.trim()) { close(); }
      else { close(); html += `<p>${inline(line)}</p>`; }
    });
    close();
    return html;
  }
  const time = t => { let [h, m] = t.split(":").map(Number); const p = h >= 12 ? "pm" : "am"; h = h % 12 || 12; return h + ":" + String(m).padStart(2, "0") + " " + p; };
  const span = (a, b) => { const x = time(a), y = time(b); return x.slice(-2) === y.slice(-2) ? x.slice(0, -3) + " to " + y : x + " to " + y; };
  const gradeWord = g => g === "all" ? "Private lessons" : /-/.test(g) ? "Grades " + g : "Grade " + g;
  const say = t => { $("status").textContent = ""; setTimeout(() => $("status").textContent = t, 60); };

  /* ---------- Pieces ---------- */
  function person(id) {
    const c = G.contacts[id];
    return `<li><b>${esc(c.name)}</b><span>${esc(c.role)}</span>` +
      (c.phone ? `<a href="tel:+1${c.phone}">${c.phone}</a>` : "") + (c.phone && c.email ? "<br>" : "") +
      (c.email ? `<a href="mailto:${c.email}">${c.email}</a>` : "") + "</li>";
  }
  const people = ids => `<ul class="people">${ids.map(person).join("")}</ul>`;
  const links = f => f.links ? `<div class="go">${f.links.map(l => `<a class="btn" href="${esc(url(l[1]))}">${esc(l[0])}</a>`).join("")}</div>` : "";
  const after = (f, h = "h3") => links(f) +
    (f.who ? `<div class="help"><${h}>Who can help</${h}>${people(f.who)}</div>` : "") +
    `<p class="src">From: ${esc(f.src)}</p>` +
    `<button class="textbtn" type="button" data-copy="${f.id}">Copy a link to this answer</button>`;
  const answer = f => `<article class="answer"><h1>${esc(f.q)}</h1><div class="prose">${prose(f.a)}</div>${after(f, "h2")}</article>`;
  const row = f => `<details><summary>${esc(f.q)}</summary><div class="body"><div class="prose">${prose(f.a)}</div>${after(f)}</div></details>`;
  const rows = list => `<div class="rows">${list.map(row).join("")}</div>`;

  function classTable(list, showDay) {
    let html = "", day = "";
    const head = '<table><thead><tr><th scope="col">Time</th><th scope="col">Application</th><th scope="col">For</th><th scope="col">Room</th><th scope="col">Instructor</th></tr></thead><tbody>';
    list.forEach(s => {
      if (s[0] !== day) { if (day) html += "</tbody></table>"; day = s[0]; html += (showDay ? `<h2 class="day">${DAY[day]}</h2>` : "") + head; }
      html += `<tr><td class="when">${span(s[1], s[2])}</td><td class="what"><b>${esc(s[4])}</b>${s[7] ? `<small>${esc(s[7])}</small>` : ""}</td><td class="g">${gradeWord(s[5])}</td><td class="r" data-pre="${/^\d/.test(s[3]) ? "Room " : ""}">${esc(s[3])}</td><td class="who">${esc(s[6])}</td></tr>`;
    });
    return html + (day ? "</tbody></table>" : "");
  }
  const gradeList = g => { const t = g.map(x => x || "K"); return g.length === 1 ? (g[0] ? "Grade " + g[0] : "Kindergarten") : `Grades ${t[0]}-${t[t.length - 1]}`; };
  function courseRow(c) {
    const open = c[4] ? "Full-time students only" : "Open to part-time and full-time";
    const extra = [c[6] ? "Michigan Merit Curriculum" + (c[6] === "Yes" ? "" : ": " + c[6].replace("VPAA", "Visual, performing or applied arts")) : "", c[7] ? "NCAA approved" : ""].filter(Boolean).join(". ");
    return `<details><summary><span>${esc(c[0])}<span class="meta">${gradeList(c[3])}, ${esc(c[2])}, ${esc(c[5].toLowerCase())}</span></span></summary><div class="body"><p class="prose">${esc(c[8])}</p><p class="src">${open}. Taught through ${esc(G.platforms[c[1]])}.${extra ? " " + extra + "." : ""} Catalog page ${c[9]}.</p></div></details>`;
  }
  function partnerItem(p) {
    const site = p[4] ? `<a href="https://${esc(p[4])}">${esc(p[4].replace(/^www\./, ""))}</a>` : "";
    const where = [p[3], p[6] && !/online/i.test(p[3]) ? "online option" : ""].filter(Boolean).join(", ");
    return `<li><b>${esc(p[0])}</b>${esc(p[2])}<small>${esc(where || "Ask the office for the location")}</small>${site}</li>`;
  }
  const partnerList = l => `<ul class="partners">${l.map(partnerItem).join("")}</ul>`;

  /* ---------- Dates ---------- */
  const LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  function upcoming(list) {
    const t = new Date(), today = new Date(t.getFullYear(), t.getMonth(), t.getDate());
    return list.filter(d => parse(d.end || d.date) >= today);
  }
  function dayText(d) {
    const a = parse(d.date), z = d.end && parse(d.end), m = x => MONTH[x.getMonth()];
    return !z ? `${m(a)} ${a.getDate()}` : a.getMonth() === z.getMonth() ? `${m(a)} ${a.getDate()}-${z.getDate()}` : `${m(a)} ${a.getDate()} to ${m(z)} ${z.getDate()}`;
  }
  const dateList = (list, full) => `<ul class="dates${full ? " full" : ""}">${list.map(d => {
    const extra = (full ? [d.when, d.note] : [d.when && d.when.length < 40 ? d.when : ""]).filter(Boolean);
    return `<li><time datetime="${d.date}">${dayText(d)}${full && !d.end ? `<small>${DAY[["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][parse(d.date).getDay()]]}</small>` : ""}</time><span>${d.ask ? `<a href="#q-${d.ask}">${esc(d.title)}</a>` : esc(d.title)}${extra.map(x => `<small>${esc(x)}</small>`).join("")}</span></li>`;
  }).join("")}</ul>`;
  function datesPage() {
    const list = upcoming(G.dates), months = [...new Set(list.map(d => d.date.slice(0, 7)))];
    view.innerHTML = `<h1 class="lede">Dates, ${G.site.schoolYear}</h1>
      <p class="note intro">Weekly check-ins are due every Friday at noon. Community partners may follow their own dates.</p>` +
      (months.length ? months.map(k => `<h2 class="day">${LONG[+k.slice(5) - 1]} ${k.slice(0, 4)}</h2>${dateList(list.filter(d => d.date.startsWith(k)), true)}`).join("") : `<p class="note">New dates haven't been added yet. Check the GLVP calendar.</p>`) +
      `<div class="go" style="margin-top:28px"><a class="btn" href="${url("glvpCalendar")}">Open the GLVP calendar</a><a class="btn" href="${url("applCal2")}">2nd semester application calendar</a><a class="btn" href="${url("districtCalendar")}">District calendar</a></div>
      <p class="src">Dates checked against the GLVP calendar on ${G.site.reviewed}. The calendar has the latest changes.</p>`;
  }

  /* ---------- Home ---------- */
  function comingUp() {
    const next = upcoming(G.dates);
    if (!next.length) return "";
    return `<section><h2>Coming up</h2>${dateList(next.slice(0, 6))}<a class="more" href="#dates">See all dates</a></section>`;
  }
  const side = () => `<aside class="side" aria-label="Dates and phone numbers">
    <section class="weekly"><h2>Check-ins are due Friday at noon</h2><p>Mentors post a new one in GLOBE every Wednesday.</p><a href="#q-checkin-how">How check-ins work</a></section>
    ${comingUp()}
    <section class="call"><h2>Talk to a person</h2>
      <p>Part-time and Bedford<br><a href="tel:+1269-548-3430">269-548-3430</a></p>
      <p>Full-time<br><a href="tel:+1269-548-3411">269-548-3411</a></p>
      <p><a href="#contacts">Find the right person</a></p></section></aside>`;
  function home(openTopic) {
    view.innerHTML = `<div class="cols"><div>
      <h2 class="lede">Questions families ask most</h2>${rows(G.popular.map(id => faqById[id]))}
      <h2 class="lede" style="margin-top:48px">All ${G.faq.length} answers by topic</h2>
      <div class="rows">${G.topics.map(([id, name]) => {
        const list = G.faq.filter(f => f.t === id);
        return `<details class="topic" id="topic-${id}"${id === openTopic ? " open" : ""}><summary><span>${esc(name)}</span><small>${list.length} answers</small></summary>${rows(list)}</details>`;
      }).join("")}</div></div>${side()}</div>`;
  }

  /* ---------- Search results ---------- */
  function results(query) {
    const r = S.ask(query), a = r.answers, blocks = [];
    const top = (lead, text) => lead ? `<h1>${text}</h1>` : `<h2>${text}</h2>`;
    const callOffice = `<p>You can also call <a href="tel:+1269-548-3430">269-548-3430</a> (part-time and Bedford) or <a href="tel:+1269-548-3411">269-548-3411</a> (full-time), or see <a href="#contacts">who to contact</a>.</p>`;
    const classes = lead => {
      if (!r.classes.length) return "";
      const label = "Applications at Bedford" + (r.classDay ? " on " + DAY[r.classDay] : "") + (r.grades ? " for " + S.gradeText(r.grades) : "");
      const list = lead ? r.classes : r.classes.slice(0, 5);
      return `<section class="${lead ? "answer" : "block"}">${top(lead, label)}${classTable(list, !r.classDay)}<p class="src">${G.scheduleYear} schedule. Check open seats in the <a href="${url("applSchedules")}">live schedule</a>.${list.length < r.classes.length ? ` ${r.classes.length - list.length} more in the <a href="#schedule">Bedford schedule</a>.` : ""}</p></section>`;
    };
    const courses = lead => {
      if (!r.courses.length || (!lead && r.courses.length > 60)) return "";
      const n = lead ? 10 : 4;
      return `<section class="${lead ? "answer" : "block"}">${top(lead, `${r.courses.length === 1 ? "1 course" : r.courses.length + " courses"} matching "${esc(r.courseSubject || query)}"`)}<div class="rows">${r.courses.slice(0, n).map(courseRow).join("")}</div>${r.courses.length > n ? `<button class="btn" style="margin-top:16px" type="button" data-courses="${esc(r.courseSubject || "")}" data-grade="${r.grades && r.grades[0] === r.grades[1] ? r.grades[0] : ""}">See all ${r.courses.length} courses</button>` : ""}</section>`;
    };
    const partners = lead => {
      if (!r.partners.length || (!lead && r.partners.length > 40)) return "";
      const n = lead ? 12 : 4;
      return `<section class="${lead ? "answer" : "block"}">${top(lead, "Instructors and partners")}${partnerList(r.partners.slice(0, n))}${r.partners.length > n ? `<p class="src">${r.partners.length - n} more on the <a href="#partners">Instructors</a> page.</p>` : ""}</section>`;
    };
    const person = lead => r.people.length ? `<section class="${lead ? "answer" : "block"}">${top(lead, r.people.length === 1 ? esc(G.contacts[r.people[0]].name) : "People who can help")}${people(r.people)}</section>` : "";
    const dates = lead => {
      const list = upcoming(r.dates);
      return list.length ? `<section class="${lead ? "answer" : "block"}">${top(lead, "Dates")}${dateList(list, true)}<p class="src">From the <a href="${url("glvpCalendar")}">GLVP calendar</a> and Student Handbook. <a href="#dates">See all dates</a>.</p></section>` : "";
    };
    const more = list => list.length ? `<section class="block"><h2>Related questions</h2>${rows(list.map(x => x.f))}</section>` : "";

    let count = "";
    if (r.lead === "none") {
      blocks.push(`<section class="answer"><h1>No match for "${esc(query)}"</h1><div class="prose"><p>Try fewer words, or a different word for the same thing. For example, "absent" or "Chromebook."</p>${callOffice}</div></section><section class="block"><h2>Questions families ask most</h2>${rows(G.popular.map(id => faqById[id]))}</section>`);
      count = "No match found";
    } else if (r.lead === "answers") {
      r.dates = r.dates.length > 4 ? [] : r.dates.filter(d => d.ask !== a[0].f.id); // don't repeat a date the answer already gives
      if (r.sure) blocks.push(answer(a[0].f), person(false), dates(false), more(a.slice(1, 5)));
      else blocks.push(`<section class="answer"><h1>We may not have an answer for that yet</h1><div class="prose"><p>${callOffice.replace(/^<p>You can also call|<\/p>$/g, m => m === "</p>" ? "" : "For a sure answer, call")}</p></div></section><section class="block"><h2>Closest answers</h2>${rows(a.slice(0, 5).map(x => x.f))}</section>`);
      if (r.classes.length && r.classes.length < 25) blocks.push(classes(false));
      if (r.classes.length || r.partners.length < 12) blocks.push(partners(false));
      count = r.sure ? "Top answer: " + a[0].f.q : "No exact answer. Showing the closest ones.";
    } else {
      const draw = { people: person, dates, classes, courses, partners };
      const order = [r.lead, ...["people", "dates", "classes", "partners", "courses"].filter(k => k !== r.lead)];
      order.forEach((k, i) => { if (k !== "people" || i === 0) blocks.push(draw[k](i === 0)); });
      const rel = a.filter(x => x.score > 0.4).slice(0, 4);
      if (rel.length) blocks.splice(1, 0, more(rel));
      count = { people: "Showing contact details", dates: "Dates found", classes: r.classes.length + " applications found", courses: r.courses.length + " courses found", partners: r.partners.length + " partners found" }[r.lead];
    }
    view.innerHTML = `<div class="cols"><div>${blocks.join("")}</div>${side()}</div>`;
    say(count);
  }

  /* ---------- Who to contact ---------- */
  const pick = { program: "", need: "" };
  function contacts() {
    const radios = (name, list, value) => `<div class="picks">${list.map(([v, t]) => `<label><input type="radio" name="${name}" value="${v}"${v === value ? " checked" : ""}><span>${esc(t)}</span></label>`).join("")}</div>`;
    const groups = [...new Set(Object.values(G.contacts).map(c => c.group))];
    view.innerHTML = `<h1 class="lede">Who to contact</h1><p class="note intro">Choose your program and what you need. For most questions, your mentor is the best first stop.</p>
      <fieldset><legend>We're in this program</legend>${radios("program", G.programs, pick.program)}</fieldset>
      <fieldset style="margin-top:22px"><legend>We need help with</legend>${radios("need", G.needs.map(n => [n.id, n.label]), pick.need)}</fieldset>
      <div id="router" aria-live="polite"></div>
      <h2 class="lede" style="margin-top:56px">Buildings</h2>
      <ul class="people">${G.places.map(p => `<li><b>${esc(p.name)}</b><span>${esc(p.note)}</span><span style="color:inherit">${esc(p.address)}</span><a href="tel:+1${p.phone}">${p.phone}</a><br><a href="${url(p.map)}">Open a map</a></li>`).join("")}</ul>
      <h2 class="lede" style="margin-top:56px">Staff directory</h2>
      ${groups.filter(g => g !== "Offices").map(g => `<h3 class="sub">${esc(g)}</h3>${people(Object.keys(G.contacts).filter(k => G.contacts[k].group === g))}`).join("")}
      <p class="src">Looking for a teacher or mentor? Use the <a href="${url("mentorDirectory")}">teachers and mentors directory</a>.</p>`;
    view.querySelectorAll("input[type=radio]").forEach(i => i.addEventListener("change", () => { pick[i.name] = i.value; route2(); if (pick.need && $("router").getBoundingClientRect().bottom > innerHeight) $("router").scrollIntoView({ block: "nearest" }); }));
    route2();
  }
  function route2() {
    const n = G.needs.find(x => x.id === pick.need), out = $("router");
    if (!n) { out.innerHTML = ""; return; }
    const shared = Array.isArray(n.people);
    const ids = shared ? n.people : n.people[pick.program];
    out.innerHTML = `<section class="result"><h2>${esc(n.label)}</h2><ol class="steps">${n.steps.map(s => `<li>${inline(s)}</li>`).join("")}</ol>` +
      (ids ? (ids.length ? people(ids) : "") : `<p style="margin-top:16px"><strong>Choose your program above to see the right person.</strong></p>`) +
      (n.link ? `<div class="go"><a class="btn" href="${esc(url(n.link[1]))}">${esc(n.link[0])}</a></div>` : "") + "</section>";
  }

  /* ---------- Shared filter bits ---------- */
  const gradeOptions = v => `<option value="">Any grade</option>` + Array.from({ length: 13 }, (_, i) => `<option value="${i}"${String(i) === String(v) ? " selected" : ""}>${i ? "Grade " + i : "Kindergarten"}</option>`).join("");
  const has = (text, q) => { const t = text.toLowerCase(); return q.toLowerCase().split(/\s+/).filter(Boolean).every(w => t.includes(w) || (w.length > 4 && w.endsWith("s") && t.includes(w.slice(0, -1)))); };

  /* ---------- Bedford schedule ---------- */
  const sched = { day: "", grade: "", kind: "" };
  function schedule() {
    view.innerHTML = `<h1 class="lede">Bedford schedule, ${G.scheduleYear}</h1>
      <p class="note intro">Applications run in both semesters unless marked. Your student needs a matching virtual course for each one, and a parent or caregiver stays in the building.</p>
      <div class="filters"><fieldset><legend>Day</legend><div class="picks">${[["", "All"], ["Mon", "Mon"], ["Tue", "Tue"], ["Wed", "Wed"], ["Thu", "Thu"]].map(([v, t]) => `<label><input type="radio" name="day" value="${v}"${v === sched.day ? " checked" : ""} aria-label="${v ? DAY[v] : "All days"}"><span>${t}</span></label>`).join("")}</div></fieldset>
      <label class="half">Grade<select id="sgrade">${gradeOptions(sched.grade)}</select></label>
      <label class="half">Type<select id="skind"><option value="">All applications</option><option value="class"${sched.kind === "class" ? " selected" : ""}>Group applications only</option><option value="lesson"${sched.kind === "lesson" ? " selected" : ""}>Private lessons only</option></select></label></div>
      <p class="count" id="scount" role="status"></p><div id="slist"></div>
      <div class="go" style="margin-top:28px"><a class="btn" href="${url("applSchedules")}">Check open seats in the Parent Menu</a><a class="btn" href="${url("applCal2")}">2nd semester application calendar</a></div>`;
    const draw = () => {
      const g = sched.grade === "" ? null : [+sched.grade, +sched.grade];
      const list = G.schedule.filter(s => (!sched.day || s[0] === sched.day) && S.fits(S.gradeRange(s[5]), g) && (!sched.kind || (sched.kind === "lesson") === (s[5] === "all")));
      $("scount").textContent = list.length ? `${list.length} ${list.length === 1 ? "listing" : "listings"}` : "";
      $("slist").innerHTML = list.length ? classTable(list, true) : `<p class="note">Nothing matches. Try another day or grade.</p>`;
    };
    view.querySelectorAll("[name=day]").forEach(i => i.addEventListener("change", () => { sched.day = i.value; draw(); }));
    $("sgrade").addEventListener("change", e => { sched.grade = e.target.value; draw(); });
    $("skind").addEventListener("change", e => { sched.kind = e.target.value; draw(); });
    draw();
  }

  /* ---------- Course finder ---------- */
  const cf = { q: "", grade: "", subject: "", who: "", ncaa: false, n: 25 };
  function courses() {
    const subjects = [...new Set(G.courses.map(c => c[2]))].sort();
    view.innerHTML = `<h1 class="lede">Course finder, ${G.site.schoolYear}</h1>
      <p class="note intro">All ${G.courses.length} listings from the approved catalog. Part-time students choose from nonessential (elective) courses.</p>
      <div class="filters"><label>Keyword<input type="search" id="cq" value="${esc(cf.q)}" autocomplete="off"></label>
      <label class="half">Grade<select id="cgrade">${gradeOptions(cf.grade)}</select></label>
      <label class="half">Subject<select id="csub"><option value="">Any subject</option>${subjects.map(s => `<option${s === cf.subject ? " selected" : ""}>${esc(s)}</option>`).join("")}</select></label>
      <label>Program<select id="cwho"><option value="">Any program</option><option value="part"${cf.who === "part" ? " selected" : ""}>Open to part-time</option><option value="full"${cf.who === "full" ? " selected" : ""}>Full-time only</option></select></label>
      <label class="check"><input type="checkbox" id="cncaa"${cf.ncaa ? " checked" : ""}>NCAA approved</label></div>
      <p class="count" id="ccount" role="status"></p><div id="clist"></div>`;
    const draw = () => {
      const list = G.courses.filter(c => (!cf.q || has(c[0] + " " + c[2] + " " + c[8], cf.q)) && (cf.grade === "" || c[3].includes(+cf.grade)) && (!cf.subject || c[2] === cf.subject) && (!cf.who || (cf.who === "full") === !!c[4]) && (!cf.ncaa || c[7]));
      if (cf.q) { const name = c => has(c[0], cf.q) ? 0 : 1; list.sort((a, b) => name(a) - name(b)); }
      $("ccount").textContent = list.length ? `${list.length} ${list.length === 1 ? "course" : "courses"}` : "";
      $("clist").innerHTML = list.length ? `<div class="rows">${list.slice(0, cf.n).map(courseRow).join("")}</div>${list.length > cf.n ? `<button class="btn" id="cmore" type="button" style="margin-top:18px">Show ${Math.min(50, list.length - cf.n)} more</button>` : ""}` : `<p class="note">No courses match. Try a different keyword or clear a filter.</p>`;
      const m = $("cmore"); if (m) m.addEventListener("click", () => { const at = cf.n; cf.n += 50; draw(); const next = view.querySelectorAll("#clist summary")[at]; if (next) next.focus(); });
    };
    const on = (id, key, ev) => $(id).addEventListener(ev, e => { cf[key] = e.target.type === "checkbox" ? e.target.checked : e.target.value; cf.n = 25; draw(); });
    on("cq", "q", "input"); on("cgrade", "grade", "change"); on("csub", "subject", "change"); on("cwho", "who", "change"); on("cncaa", "ncaa", "change");
    draw();
  }

  /* ---------- Instructors and partners ---------- */
  const pf = { q: "", area: "", bedford: false, online: false };
  function partnersPage() {
    view.innerHTML = `<h1 class="lede">Instructors and community partners</h1>
      <p class="note intro">For phone numbers and email addresses, sign in to the Parent Menu and open Instructional Staff Show.</p>
      <div class="filters"><label>Keyword or city<input type="search" id="pq" value="${esc(pf.q)}" autocomplete="off"></label>
      <label>Area<select id="parea"><option value="">All areas</option>${G.areas.map(([v, t]) => `<option value="${v}"${v === pf.area ? " selected" : ""}>${esc(t)}</option>`).join("")}</select></label>
      <label class="check"><input type="checkbox" id="pbed"${pf.bedford ? " checked" : ""}>Meets at Bedford</label>
      <label class="check"><input type="checkbox" id="ponl"${pf.online ? " checked" : ""}>Online option</label></div>
      <p class="count" id="pcount" role="status"></p><div id="plist"></div>
      <div class="go" style="margin-top:28px"><a class="btn" href="${url("staffShow")}">Open Instructional Staff Show</a><a class="btn" href="${url("applNearMe")}">Applications Near Me</a></div>`;
    const draw = () => {
      const list = G.partners.filter(p => (!pf.q || has(p.slice(0, 4).join(" "), pf.q)) && (!pf.area || p[1] === pf.area) && (!pf.bedford || p[5]) && (!pf.online || p[6]));
      $("pcount").textContent = list.length ? `${list.length} ${list.length === 1 ? "listing" : "listings"}` : "";
      $("plist").innerHTML = list.length ? partnerList(list) : `<p class="note">Nothing matches. Try a different word or clear a filter.</p>`;
    };
    $("pq").addEventListener("input", e => { pf.q = e.target.value; draw(); });
    $("parea").addEventListener("change", e => { pf.area = e.target.value; draw(); });
    $("pbed").addEventListener("change", e => { pf.bedford = e.target.checked; draw(); });
    $("ponl").addEventListener("change", e => { pf.online = e.target.checked; draw(); });
    draw();
  }

  /* ---------- Moving between pages ---------- */
  const PAGES = { contacts: ["Who to contact", contacts], dates: ["Dates", datesPage], schedule: ["Bedford schedule", schedule], courses: ["Course finder", courses], partners: ["Instructors", partnersPage] };
  function show(focus) {
    const h = location.hash.slice(1);
    let name = "ask", title = "";
    if (PAGES[h]) { name = h; title = PAGES[h][0]; PAGES[h][1](); }
    else if (h.startsWith("q-") && faqById[h.slice(2)]) {
      const f = faqById[h.slice(2)], near = G.faq.filter(x => x.t === f.t && x !== f).slice(0, 5);
      title = f.q;
      view.innerHTML = `<div class="cols"><div>${answer(f)}<section class="block"><h2>More about ${esc(G.topics.find(t => t[0] === f.t)[1].replace(/^(?!GLOBE|Count|College)./, c => c.toLowerCase()))}</h2>${rows(near)}</section></div>${side()}</div>`;
    }
    else if (box.value.trim() && !h.startsWith("topic-")) { results(box.value); title = box.value.trim(); }
    else home(h.startsWith("topic-") ? h.slice(6) : "");
    document.body.classList.toggle("compact", name !== "ask" || !!title);
    box.placeholder = document.body.classList.contains("compact") && innerWidth < 620 ? "Ask a question" : "Type it the way you'd say it";
    document.title = (title ? title + " | " : "") + "GLVP Answers";
    document.querySelectorAll("nav a").forEach(a => a.dataset.view === name ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    if (h.startsWith("topic-") && $(h)) $(h).scrollIntoView();
    else if (focus) { window.scrollTo(0, 0); $("main").focus({ preventScroll: true }); }
  }
  function search(jump) {
    if (location.hash && location.hash !== "#ask") history.replaceState(null, "", "#ask");
    show(false);
    if (jump && box.value.trim()) { box.blur(); $("main").scrollIntoView({ block: "start" }); $("main").focus({ preventScroll: true }); }
  }
  let wait;
  box.addEventListener("input", () => { clearTimeout(wait); wait = setTimeout(() => search(false), 160); });
  $("askform").addEventListener("submit", e => { e.preventDefault(); clearTimeout(wait); search(true); });
  $("examples").innerHTML = G.examples.map(x => `<button type="button">${esc(x)}</button>`).join("");
  $("examples").addEventListener("click", e => { if (e.target.tagName === "BUTTON") { box.value = e.target.textContent; search(true); } });
  document.addEventListener("click", e => {
    const c = e.target.closest("[data-copy]"), k = e.target.closest("[data-courses]"), home = e.target.closest('a[href="#ask"]');
    if (c) {
      const link = location.href.split("#")[0] + "#q-" + c.dataset.copy;
      const done = t => { c.textContent = t; say(t); };
      if (navigator.clipboard) navigator.clipboard.writeText(link).then(() => done("Link copied"), () => done(link)); else done(link);
    }
    if (k) { Object.assign(cf, { q: k.dataset.courses, grade: k.dataset.grade, subject: "", who: "", ncaa: false, n: 25 }); location.hash = "courses"; }
    if (home) { box.value = ""; if (location.hash === "#ask" || !location.hash) { e.preventDefault(); show(true); } }
  });
  window.addEventListener("hashchange", () => { if (location.hash !== "#main") show(true); });

  $("draft").hidden = !G.site.draft;
  $("foot").textContent = `${G.site.schoolYear} school year. Staff last checked these answers on ${G.site.reviewed}.`;
  show(false);
})();
