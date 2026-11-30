/* ==========================================================
   THE BRAINS. This is the file you’ll edit most.
   - QUESTIONS: what you ask.
   - CONTENT: what each answer unlocks.
   - buildBlueprint(): how answers combine into a result.
   ========================================================== */

const BOOKING_URL = "https://cal.com/your-name"; // <- swap in your Calendly / Cal.com link

const QUESTIONS = [
  { id: "who", text: "Which sounds most like you?", options: [
    { value: "business",  label: "I run a business" },
    { value: "creator",   label: "I’m building a personal brand" },
    { value: "exploring", label: "I’m figuring out what my brand could be" },
  ]},
  { id: "offer", text: "What do you have to offer?", options: [
    { value: "product",   label: "A product people can buy" },
    { value: "service",   label: "A service I do for clients" },
    { value: "expertise", label: "A skill or expertise I can teach" },
    { value: "story",     label: "My story, taste, or perspective" },
  ]},
  { id: "camera", text: "How do you feel about being on camera?", options: [
    { value: "hide",  label: "I’d rather stay off camera" },
    { value: "some",  label: "Fine in short bursts" },
    { value: "ready", label: "Comfortable, I just need direction" },
  ]},
  { id: "time", text: "How much time can you give this each week?", options: [
    { value: "low",  label: "1–2 hours" },
    { value: "mid",  label: "3–5 hours" },
    { value: "high", label: "6+ hours" },
  ]},
  { id: "goal", text: "What does success look like?", options: [
    { value: "sales",     label: "More customers and sales" },
    { value: "audience",  label: "A real, engaged audience" },
    { value: "authority", label: "Credibility and brand deals" },
  ]},
  { id: "blocker", text: "What’s getting in your way?", options: [
    { value: "ideas",       label: "I don’t know what to post" },
    { value: "consistency", label: "I can’t stay consistent" },
    { value: "confidence",  label: "I feel awkward putting myself out there" },
    { value: "clarity",     label: "I can’t pick one lane" },
  ]},
];

const CONTENT = {
  headline: {
    business:  "A TikTok plan that works for your business, not against your calendar.",
    creator:   "A recognizable angle for your brand, and a plan to build on it.",
    exploring: "A starting point for a brand you’re still shaping.",
  },
  note: {
    business:  "You already have something real to sell. The job is showing it without it eating your week.",
    creator:   "Your edge is consistency and a clear point of view. Here’s where to start.",
    exploring: "You don’t need it all figured out. You need a small, repeatable place to begin.",
  },
  pillars: {
    product:   ["Product in action (real use, not ads)", "Behind the scenes of how it’s made", "Customer results and reactions"],
    service:   ["Before-and-after client work", "Common mistakes in your industry", "A day in the life running the business"],
    expertise: ["One-minute lessons on a single idea", "Myths you’d bust in your field", "Your own process, shown step by step"],
    story:     ["The moment that started it all", "Your honest takes and opinions", "What you’re learning, in real time"],
  },
  formats: {
    hide:  ["Hands-only demos and process shots", "Voiceover with b-roll", "Text-on-screen tutorials"],
    some:  ["Short talking-head hooks (under 10 seconds), then b-roll", "Stitches and replies to comments", "Walk-and-talk clips"],
    ready: ["Talking-head explainers", "Stitches and duets with bigger accounts", "Series with a repeating title"],
  },
  cadence: {
    low:  "2 posts a week. Batch-film both in one 45-minute session, and spend the rest of your time replying to comments.",
    mid:  "3–4 posts a week. One batch-filming block, one editing block, and 15 minutes a day engaging.",
    high: "5+ posts a week, mixing a recurring series with experiments. Review what worked every Friday.",
  },
  hooks: {
    ideas:       ["“The question I get asked most about [your topic]…”", "“Here’s what [X] actually looks like day to day.”", "“I wish I’d known this before starting [thing].”"],
    consistency: ["Pick one repeating series title and reuse it weekly.", "“Part 1 of 5” style posts that make you finish what you start.", "Film three videos in one sitting, then schedule them."],
    confidence:  ["Start with a voiceover over your hands or your work.", "“Okay, I’ll say it: [mild opinion]…”", "Post a ‘first video’ and let the awkwardness be the hook."],
    clarity:     ["Test three pillars for two weeks each, then keep the one people respond to.", "“Which do you want more of: A or B?”", "Ask your comments what they came for."],
  },
  goalLine: {
    sales:     "Every third post should point to what you sell, softly.",
    audience:  "Prioritize replies and series that bring people back.",
    authority: "Lead with your sharpest opinions and best results. That’s what brands notice.",
  },
};

function buildBlueprint(a) {
  const hooks = [...CONTENT.hooks[a.blocker]];
  return {
    headline: CONTENT.headline[a.who],
    note: CONTENT.note[a.who],
    pillars: CONTENT.pillars[a.offer],
    formats: CONTENT.formats[a.camera],
    cadence: CONTENT.cadence[a.time] + " " + CONTENT.goalLine[a.goal],
    hooks,
  };
}
