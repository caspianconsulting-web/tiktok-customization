/* UI wiring. You shouldn’t need to touch this much. */
const $ = (id) => document.getElementById(id);
const screens = ["intro", "quiz", "gate", "results", "contact"];
const answers = {};
let step = 0;
let leadEmail = "";

function show(name) {
  screens.forEach((s) => $("screen-" + s).classList.toggle("is-active", s === name));
  window.scrollTo({ top: 0 });
}

function renderQuestion() {
  const q = QUESTIONS[step];
  $("q-text").textContent = q.text;
  $("bar").style.width = (step / QUESTIONS.length) * 100 + "%";
  $("back").hidden = step === 0;
  const box = $("q-options");
  box.innerHTML = "";
  q.options.forEach((opt) => {
    const b = document.createElement("button");
    b.className = "option" + (answers[q.id] === opt.value ? " is-selected" : "");
    b.textContent = opt.label;
    b.onclick = () => {
      answers[q.id] = opt.value;
      step++;
      step < QUESTIONS.length ? renderQuestion() : show("gate");
    };
    box.appendChild(b);
  });
}

function fillList(id, items) {
  const ul = $(id);
  ul.innerHTML = "";
  items.forEach((t) => { const li = document.createElement("li"); li.textContent = t; ul.appendChild(li); });
}

function renderResults() {
  const r = buildBlueprint(answers);
  $("r-headline").textContent = r.headline;
  $("r-note").textContent = r.note;
  fillList("r-pillars", r.pillars);
  fillList("r-formats", r.formats);
  $("r-cadence").textContent = r.cadence;
  fillList("r-hooks", r.hooks);
  $("book-link").href = BOOKING_URL;
  show("results");
}

/* TODO: send this to your email tool / Google Sheet / backend
   (Formspree, Mailchimp, etc.). For now it just logs, so the
   flow works with no server. Every lead has a "source" so you
   can tell where the email came from. */
function saveLead(lead) {
  console.log("Lead:", lead);
}

// Nav
$("nav-home").onclick = () => show("intro");
$("nav-logo").onclick = (e) => { e.preventDefault(); show("intro"); };
$("nav-contact").onclick = () => show("contact");

// Intro: collect email, then start quiz
$("start-form").onsubmit = (e) => {
  e.preventDefault();
  leadEmail = $("start-email").value.trim();
  saveLead({ source: "quiz-start", email: leadEmail });
  step = 0;
  renderQuestion();
  show("quiz");
};

$("back").onclick = () => { if (step > 0) { step--; renderQuestion(); } };
$("restart").onclick = () => { Object.keys(answers).forEach((k) => delete answers[k]); show("intro"); };

// Gate: name, then results
$("lead-form").onsubmit = (e) => {
  e.preventDefault();
  saveLead({ source: "quiz-complete", email: leadEmail, name: $("name").value.trim(), answers: { ...answers } });
  renderResults();
};

// Contact page
$("contact-form").onsubmit = (e) => {
  e.preventDefault();
  saveLead({ source: "contact", email: $("c-email").value.trim(), message: $("c-msg").value.trim() });
  $("contact-form").reset();
  $("c-thanks").hidden = false;
};
