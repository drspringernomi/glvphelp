/* SEARCH
   Matches a question typed in plain words to the answers, people, classes, courses and partners in /content.
   Everything runs in the visitor's browser. Nothing they type is saved or sent anywhere. */
(function () {
  const G = window.GLVP;

  // Two-word ideas that should be read as one
  const PHRASES = [
    [/\bcheck(ing)?[\s-]?ins?\b/g, "checkin"], [/\bcheck(ed)? in with\b/g, "checkin"], [/\bdrop(ping|ped)?[\s-]?offs?\b/g, "dropoff"],
    [/\bdrop(ping)? (my |our )?(kids?|child|children|son|daughter|them|him|her) off\b/g, "dropoff"],
    [/\b(sign|signed|signing)[\s-]?up\b/g, "signup"], [/\b(log|logging|sign|signing|logged)[\s-]?(in|into|on)\b/g, "login"],
    [/\bcount[\s-]?days?\b/g, "countday"], [/\bsnow[\s-]?days?\b/g, "snowday"], [/\bpart[\s-]?time\b/g, "parttime"],
    [/\bfull[\s-]?time\b/g, "fulltime"], [/\bhome[\s-]?school\w*\b/g, "homeschool"], [/\bfield[\s-]?trips?\b/g, "fieldtrip"],
    [/\bco[\s-]?enroll\w*\b/g, "coenroll"], [/\bdual[\s-]?enroll\w*\b/g, "dualenroll"], [/\bearly (middle )?college\b/g, "earlycollege"],
    [/\bspecial (education|ed|needs)\b/g, "specialed"], [/\bhot[\s-]?spots?\b/g, "hotspot"], [/\bwait(ing)?[\s-]?lists?\b/g, "waitlist"],
    [/\bchat ?gpt\b/g, "chatgpt"], [/\be-?mail\b/g, "email"], [/\bm-?step\b/g, "mstep"], [/\bepi[\s-]?pens?\b/g, "epipen"],
    [/\bsign language\b/g, "asl"], [/\blate work\b/g, "latework"], [/\bfacebook\b/g, "facebook"], [/\bfinal exams?\b|\bfinals\b/g, "final exam"],
    [/\ba\.i\.|\bai\b/g, "aitool"], [/\bschool of choice\b/g, "schoolofchoice"]
  ];
  const STOP = new Set(("a an and any are as at be been but by can could did do does doing for from get gets getting go goes going got had has have having he her here him his how i if im in into is it its just let like me my need needs no not of on or our out please she should so some that the their them then there these they this to too up us was we were what whats when where which who whom whose why will with would you your yours about am know want wants tell ask happens happen else really thing things im ive dont cant wont doesnt didnt isnt hasnt havent wasnt whether also just found " +
    "child children kid kids son daughter student students family families glvp gull lake").split(" "));
  // Words families use, and the words our answers use
  const RELATED = {
    sick: "ill illness absent miss", ill: "sick absent", flu: "sick absent", absent: "miss absence sick", miss: "absent forgot", skip: "miss absent", forgot: "miss",
    laptop: "chromebook device computer", computer: "chromebook device laptop", chromebook: "device laptop computer", tablet: "device chromebook", ipad: "device chromebook", device: "chromebook laptop computer",
    fix: "broken repair tech", repair: "broken tech", crack: "broken", broke: "broken", broken: "repair tech crack",
    price: "cost fee", expensive: "cost fee", pay: "cost fee tuition", free: "cost", fee: "cost", cost: "fee price pay",
    drop: "change withdraw stop", switch: "change", swap: "change", quit: "withdraw stop leave", leave: "withdraw exit", exit: "withdraw leave", cancel: "stop close", stop: "quit cancel", remove: "drop withdraw", unenroll: "withdraw exit leave", withdraw: "drop leave exit",
    close: "weather cancel snowday", snow: "snowday weather close", snowday: "weather close", ice: "weather close", weather: "snowday close",
    phone: "call contact number", call: "contact phone number", number: "phone contact", email: "contact", reach: "contact", contact: "call phone reach",
    register: "signup enroll", signup: "register enroll", join: "enroll signup register", enroll: "signup register", apply: "enroll application",
    password: "login reset", username: "login password", login: "password", account: "login",
    teacher: "instructor", instructor: "teacher", coach: "instructor", tutor: "struggle help",
    vaccine: "immunization shot", shot: "immunization vaccine", vaccination: "immunization vaccine", immunization: "vaccine shot", waiver: "immunization",
    address: "location direction", location: "address where", direction: "address map location", map: "address location",
    vacation: "break travel absent", holiday: "break", break: "holiday", calendar: "date break schedule", travel: "vacation absent",
    lunch: "eat food meal kitchen", eat: "lunch food kitchen", food: "lunch meal eat kitchen", snack: "food eat kitchen", meal: "lunch food",
    bus: "transportation ride", ride: "transportation bus", carpool: "transportation ride",
    exam: "test final", test: "exam testing", testing: "test", quiz: "test assignment",
    fail: "struggle grade pass", behind: "struggle overwhelm late", struggle: "help fail", hard: "struggle", late: "latework deadline", latework: "late assignment",
    deadline: "due last", due: "deadline", university: "college", kcc: "college dualenroll", kvcc: "college dualenroll", wmu: "college dualenroll", kellogg: "college dualenroll",
    full: "waitlist seat", seat: "full waitlist", spot: "seat full", waitlist: "full seat",
    graduate: "graduation diploma", graduation: "diploma graduate commencement", diploma: "graduation graduate", senior: "graduation",
    bully: "harassment", mean: "bully conflict", harass: "bully", fight: "conflict discipline", vape: "discipline", vaping: "discipline",
    sport: "athletics team", athletic: "sport", team: "sport", grade: "score", score: "grade", transcript: "record", document: "paperwork", paperwork: "document form",
    counselor: "crisis mental", therapist: "crisis mental", anxious: "anxiety mental", sad: "depressed mental", depression: "depressed mental", suicidal: "suicide",
    wifi: "hotspot internet", internet: "hotspot wifi", worksheet: "assignment", homework: "assignment", stay: "dropoff", unsupervised: "dropoff",
    kit: "material supply", supply: "material", packet: "material kit", book: "material textbook", swim: "swimming", horse: "horsemanship riding", horseback: "horsemanship riding", skating: "skateboard ice", karate: "martial", gym: "gymnastics"
  };

  function stem(w) {
    if (w.length < 4 || w === "parking") return w;
    w = w.replace(/'s$|'$/, "");
    if (/ies$/.test(w) && w.length > 4) w = w.slice(0, -3) + "y";
    else if (/(ss|us|is)$/.test(w)) { /* keep */ }
    else if (/(sh|ch|x|ss|z)es$/.test(w)) w = w.slice(0, -2);
    else if (/s$/.test(w)) w = w.slice(0, -1);
    const base = w;
    if (/ing$/.test(w) && w.length > 5) w = w.slice(0, -3);
    else if (/ed$/.test(w) && w.length > 4 && !/eed$/.test(w)) w = w.slice(0, -2);
    if (w !== base) {
      if (/([bdfgmnprt])\1$/.test(w)) w = w.slice(0, -1);
      else if (/(at|iz|us|os|pir|uc|ang|ir|ak|ad|iv|ut|as)$/.test(w) && w.length > 2) w += "e";
    }
    return w;
  }
  function fold(text) {
    let s = " " + String(text).toLowerCase().replace(/[’‘]/g, "'").replace(/[*_\[\]]/g, " ").replace(/\((link:|#|https?:)[^)]*\)/g, " ") + " ";
    for (const [re, to] of PHRASES) s = s.replace(re, " " + to + " ");
    return s;
  }
  const words = text => (fold(text).match(/[a-z0-9$%']+/g) || []).map(w => w.replace(/^'+|'+$/g, "")).filter(Boolean);
  const terms = text => words(text).filter(w => !STOP.has(w.replace(/'/g, ""))).map(stem).filter(w => w && !STOP.has(w));

  // Edit distance, for spelling mistakes
  function near(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return false;
    let p2 = [], p = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const c = [i]; let low = i;
      for (let j = 1; j <= b.length; j++) {
        c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c[j] = Math.min(c[j], p2[j - 2] + 1);
        low = Math.min(low, c[j]);
      }
      if (low > max) return false;
      p2 = p; p = c;
    }
    return p[b.length] <= max;
  }

  /* ---------- Index ---------- */
  let faq, idf, vocab, people, topicName;
  function build() {
    topicName = Object.fromEntries(G.topics);
    faq = G.faq.map(f => {
      const phrases = [f.q, ...(f.also || [])].map(p => new Set(terms(p))).filter(s => s.size);
      const all = new Set([...phrases.flatMap(s => [...s]), ...terms(f.a), ...terms(topicName[f.t])]);
      return { f, phrases, all, spoken: [f.q, ...(f.also || [])].map(p => new Set(words(p))) };
    });
    const df = {};
    faq.forEach(d => d.all.forEach(w => df[w] = (df[w] || 0) + 1));
    idf = w => Math.log(1 + faq.length / (0.5 + (df[w] || 0.5)));
    vocab = new Set(Object.keys(df));
    people = Object.entries(G.contacts).map(([id, c]) => ({
      id, c, name: words(c.name).filter(w => w.length > 1), role: new Set(terms(c.role)), help: new Set([...terms(c.role), ...terms(c.helps || ""), ...terms(c.name)])
    }));
    [...G.schedule.flatMap(s => terms(s[4] + " " + s[6])), ...G.partners.flatMap(p => terms(p[0] + " " + p[2])), ...people.flatMap(p => p.name), ...G.dates.flatMap(d => terms(dateText(d)))].forEach(w => vocab.add(w));
  }
  const MONTHS = ["january jan", "february feb", "march mar", "april apr", "may", "june jun", "july jul", "august aug", "september sep sept", "october oct", "november nov", "december dec"];
  const dateText = d => d.title + " " + (d.words || "") + " " + MONTHS[+d.date.slice(5, 7) - 1] + (d.end ? " " + MONTHS[+d.end.slice(5, 7) - 1] : "");
  const DATEY = new Set("date day end last first deadline calendar coming upcoming event happening happen schedule".split(" ").map(stem));
  function correct(w) {
    if (vocab.has(w) || RELATED[w] || w.length < 5 || w === "parking" || /\d/.test(w)) return w;
    let best = null;
    for (const v of vocab) {
      if (v[0] !== w[0] || v.length < 4) continue;
      const max = w.length > 6 ? 2 : 1;
      if (near(w, v, 1)) { best = v; break; }
      if (max === 2 && !best && near(w, v, 2)) best = v;
    }
    return best || w;
  }

  /* ---------- Reading the question ---------- */
  const DAYS = [["Mon", /\bmon(days?)?\b/], ["Tue", /\btue(s|sdays?)?\b/], ["Wed", /\bwed(nesdays?|s)?\b/], ["Thu", /\bthu(rs|rsdays?|r)?\b/], ["Fri", /\bfri(days?)?\b/]];
  const ORD = { first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7, eighth: 8, ninth: 9, tenth: 10, eleventh: 11, twelfth: 12 };
  function readGrades(q) {
    let m;
    if (/\b(kindergart\w+|kinder)\b/.test(q)) return [0, 0];
    if ((m = q.match(/\b(\d{1,2})(st|nd|rd|th)?[\s-]*grade/)) || (m = q.match(/\bgrades? (\d{1,2})\b/))) { const g = +m[1]; if (g >= 1 && g <= 12) return [g, g]; }
    if ((m = q.match(/\b(first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth)[\s-]*grade/))) return [ORD[m[1]], ORD[m[1]]];
    if (/\belementary\b/.test(q)) return [0, 5];
    if (/\bmiddle school/.test(q)) return [6, 8];
    if (/\b(high school|high schooler|teen)/.test(q)) return [9, 12];
    return null;
  }
  const gradeText = g => !g ? "" : g[0] === g[1] ? (g[0] ? "grade " + g[0] : "kindergarten") : g[0] === 0 ? "grades K-" + g[1] : "grades " + g[0] + "-" + g[1];
  function gradeRange(s) {
    if (s === "all") return [0, 12];
    const p = s.split("-").map(x => x === "K" ? 0 : +x);
    return [p[0], p.length > 1 ? p[1] : p[0]];
  }
  const fits = (range, g) => !g || (range[0] <= g[1] && range[1] >= g[0]);

  // Extra words that describe each class, so "art" or "science" finds the right ones
  const KIND = [
    [/lesson|maestros/i, "music instrument"], [/paint|media|mixed up|mud|drawing|oil|confection|fabric|woodwork|american girl|crafts/i, "art craft creative"],
    [/mud/i, "clay ceramics pottery"], [/fabric/i, "sew sewing quilting"], [/confection/i, "candy cake baking cooking fondant"], [/robot|tinker|engineering|lego|rc car/i, "stem engineering technology building"],
    [/robot/i, "coding programming"], [/nature|naturalist|animal|plants|wilderness/i, "science outdoor nature"], [/fencing|martial|archery|dance/i, "sport fitness pe gym exercise"],
    [/martial/i, "karate hapkido defense"], [/asl/i, "language"], [/guitar/i, "ukulele"], [/fifty states|world connections|cultures/i, "geography history social studies"], [/puzzles/i, "game chess logic"]
  ];
  const classText = s => s[4] + " " + s[6] + " " + KIND.filter(k => k[0].test(s[4])).map(k => k[1]).join(" ");
  let classIndex;
  const CLASSY = new Set(["class", "application", "course", "lesson", "bedford", "offer", "available", "schedule", "activity", "elective", "teach", "take", "option"].map(stem));
  const GENERIC = new Set([...CLASSY, "grade", "grader", "school", "2nd", "1st", "high", "middle", "elementary", "kindergarten", "kindergartner", "kindergartener", "today", "tomorrow", "week", "day", "monday", "tuesday", "wednesday", "thursday", "friday", "online", "learn", "good", "best", "time", "semester", "find", "look", "show", "see", "list", "start", "program", "year", "old", "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "eleventh", "twelfth", "anything", "there", "around", "near", "private", "work", "schooler", "highschool", "teen", "teenager", "little", "older", "younger"].map(stem));

  function ask(query, now) {
    if (!faq) build();
    const raw = String(query || "").trim();
    const low = fold(raw);
    const typed = terms(raw).filter(w => !/^\d+(st|nd|rd|th)?$/.test(w) || +w > 12);
    const q = [...new Set(typed.map(correct))];
    const out = { query: raw, answers: [], people: [], classes: [], courses: [], partners: [], dates: [], lead: "none", day: null, grades: readGrades(low) };
    if (!raw) return out;

    for (const [d, re] of DAYS) if (re.test(low)) out.day = d;
    const names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], today = now || new Date();
    if (/\btoday\b/.test(low) && !out.day) out.dayWord = names[today.getDay()];
    if (/\btomorrow\b/.test(low) && !out.day) out.dayWord = names[(today.getDay() + 1) % 7];

    // Weighted query terms: the family's own words count fully, related words count for less
    const weight = new Map();
    q.forEach(w => weight.set(w, 1));
    q.forEach(w => (RELATED[w] || "").split(" ").filter(Boolean).map(stem).forEach(r => { if (!weight.has(r)) weight.set(r, 0.45); }));

    /* Answers */
    if (q.length) {
      const total = q.reduce((s, w) => s + idf(w), 0);
      const said = [...new Set(words(raw))];
      const cover = set => q.reduce((s, w) => {
        if (set.has(w)) return s + idf(w);
        const r = (RELATED[w] || "").split(" ").map(stem).some(x => x && set.has(x));
        return s + (r ? 0.6 * idf(w) : 0);
      }, 0) / total;
      const phraseScore = set => {
        let hit = 0, size = 0;
        set.forEach(w => { const i = idf(w); size += i; if (weight.has(w)) hit += i * weight.get(w); });
        return size ? hit / size : 0;
      };
      out.answers = faq.map(d => {
        let best = 0;
        d.phrases.forEach(p => { const a = cover(p), b = phraseScore(p); const s = a + b ? 2 * a * b / (a + b) : 0; if (s > best) best = s; });
        // Small nudge for matching the exact wording, so "who is my mentor" beats "what is a mentor"
        let same = 0;
        d.spoken.forEach(p => { const n = said.filter(w => p.has(w)).length; same = Math.max(same, n / (said.length + p.size - n)); });
        return { f: d.f, score: 0.70 * best + 0.24 * cover(d.all) + 0.06 * same };
      }).filter(a => a.score > 0.24).sort((a, b) => b.score - a.score).slice(0, 7);
      const top = out.answers.length ? out.answers[0].score : 0;
      out.answers = out.answers.filter(a => a.score >= top * 0.5);
    }
    const top = out.answers[0] ? out.answers[0].score : 0;

    /* People: by name first, then by what they help with */
    const plain = words(raw).filter(w => w.length > 2 && !STOP.has(w));
    const named = people.filter(p => p.c.email && plain.some(w => p.name.includes(w) || (w.length > 5 && p.name.some(n => n.length > 5 && near(w, n, 1)))));
    const best = Math.max(0, ...named.map(p => plain.filter(w => p.name.includes(w)).length));
    const byName = named.filter(p => plain.filter(w => p.name.includes(w)).length >= best);
    const covering = people.filter(p => p.c.covers && low.includes(p.c.covers.toLowerCase()));
    if (covering.length) { out.people = covering.map(p => p.id); out.byRole = true; }
    else if (byName.length && byName.length <= 3) out.people = byName.map(p => p.id);

    else if (q.length && top < 0.5) {
      const byRole = people.filter(p => p.c.email && q.every(w => p.role.has(w)));
      if (byRole.length && byRole.length <= 4) { out.people = byRole.map(p => p.id); out.byRole = true; }
    }

    /* Classes at Bedford */
    classIndex = classIndex || G.schedule.map(s => new Set(terms(classText(s))));
    const subject = q.filter(w => !GENERIC.has(w));
    const dayUse = out.day || (out.dayWord && /class|bedford|application|lesson|offer/.test(low) ? out.dayWord : null);
    const wantsClass = q.some(w => CLASSY.has(w));
    const scored = G.schedule.map((s, i) => ({ s, n: subject.filter(w => classIndex[i].has(w)).length }));
    const most = Math.max(0, ...scored.map(x => x.n));
    const browse = !subject.length && (dayUse || out.grades) && (wantsClass || (dayUse && q.length <= 2));
    if (most || browse) {
      out.classes = scored.filter(x => (browse || x.n === most) && (!dayUse || x.s[0] === dayUse) && fits(gradeRange(x.s[5]), out.grades)).map(x => x.s);
      if (browse && out.grades) out.classes = out.classes.filter(s => s[5] !== "all");
      out.classSubject = subject.filter(w => scored.some(x => x.n && x.n === most)).length ? raw : "";
    }
    out.classDay = dayUse;
    const strongClass = browse || (most > 0 && most >= subject.length);

    /* Courses */
    if (subject.length) {
      const hits = G.courses.map(c => {
        const t = c._t || (c._t = new Set(terms(c[0] + " " + c[2])));
        return { c, n: subject.filter(w => t.has(w)).length };
      }).filter(x => x.n === subject.length && fits([x.c[3][0], x.c[3][x.c[3].length - 1]], out.grades));
      out.courses = hits.map(x => x.c);
      out.courseSubject = typed.filter(w => !GENERIC.has(w)).join(" ");
    }

    /* Instructors and partners */
    if (subject.length) {
      out.partners = G.partners.filter(p => { const t = p._t || (p._t = new Set(terms(p.slice(0, 4).join(" ")))); return subject.every(w => t.has(w) || (RELATED[w] || "").split(" ").some(x => x && t.has(stem(x)))); });
    }
    const nameHit = plain.length && out.partners.filter(p => { const n = words(p[0]).filter(w => w.length > 2); return plain.some(w => n.includes(w)); });

    /* Dates */
    const about = q.filter(w => !GENERIC.has(w) && !DATEY.has(w));
    if (about.length) out.dates = G.dates.filter(d => { const t = new Set(terms(dateText(d))); return about.every(w => t.has(w)); });
    const month = about.length > 0 && about.every(w => MONTHS.join(" ").split(" ").includes(w));

    /* What to show first */
    const fromSchedule = out.answers[0] && ["bedford-schedule", "music-lessons", "off-site"].includes(out.answers[0].f.id);
    const asksLimit = /how many|limit|max|\bdue\b|required|have to|\b(\d|two|three|four|five) (class|course|app)/.test(low);
    if (out.people.length && (out.byRole || best >= 2 || top < 0.62)) out.lead = "people";
    else if (out.dates.length && (month || top < 0.5) && !out.classes.length) out.lead = "dates";
    else if (nameHit && nameHit.length && nameHit.length <= 3 && top < 0.5) out.lead = out.classes.length ? "classes" : "partners";
    else if (out.classes.length && strongClass && !asksLimit && (top < 0.55 || fromSchedule || (most && q.length === 1) || (browse && (out.day || wantsClass)))) out.lead = "classes";
    else if (out.partners.length && out.partners.length <= 8 && subject.length <= 2 && (top < 0.4 || (out.answers[0] && out.answers[0].f.id === "off-site"))) out.lead = "partners";
    else if (out.courses.length && top < 0.55) out.lead = "courses";
    else if (top >= 0.3) out.lead = "answers";
    else if (out.partners.length && out.partners.length < 30) out.lead = "partners";
    else if (out.courses.length) out.lead = "courses";
    else if (out.answers.length) out.lead = "answers";
    out.sure = out.lead !== "answers" || top >= 0.42;
    out.top = top;
    return out;
  }

  G.search = { ask, terms, gradeRange, gradeText, fits, build };
})();
