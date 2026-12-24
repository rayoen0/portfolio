/* Every word on case-coach.html. The page carries the same words as a fallback: a missing entry here never leaves a hole.
   Cases, names and figures are invented. */
window.COPY = window.COPY || {};
window.COPY.coach = {
  title: "case coach: practise case interviews out loud",
  description: "Practise case interviews out loud. Claire asks, you answer, and afterwards you do the weak part again.",
  skip: "Skip to the desk",
  name: "case coach",
  clock: "Time into the interview: ",

  asking: {
    what: "Practise case interviews out loud.",
    line1: "A regional brewer wants its lager in supermarkets.",
    line2: "Where would you start?",
    button: "Answer"
  },
  listening: {
    what: "You could say something like this:",
    line1: "“I’d first find out how much lager supermarkets here sell. Then I’d check what the brewer still earns on a litre once the supermarket has taken its cut.”",
    line2: "",
    button: "Done"
  },
  next: {
    what: "Practise case interviews out loud.",
    line1: "Good, so how much do they sell,",
    line2: "going by this chart?",
    button: "Open exhibit"
  },

  handover: "“Take your time with this one.”",
  exhibit: {
    title: "Lager sold in the region", unit: "Million litres a year",
    a: "Supermarkets", b: "Cafés and bars", c: "Restaurants", d: "Night shops"
  },

  notes: {
    title: "Go in?", a: "how much do they sell", b: "our share", c: "what we earn per litre",
    litres: "120m litres", share: "× 5% share", shareIs: "= 6m", price: "× €0.90 a litre", priceIs: "= €54m",
    fix: "€5.4m", end: "so yes, go in"
  },

  debrief: {
    title: "Hire? Not yet.",
    where: "Your sum came out ten times too high, and you built your answer on it.",
    a: "Opening", b: "Chart", c: "Sum", d: "Answer", at: "14:20",
    button: "Do that part again"
  },

  drills: {
    label: "Drills",
    framework: {
      name: "Framework",
      ask: "A chain of 40 gyms gained members, yet profit fell. Why?",
      a: "revenue per member", b: "cost per site", c: "competition", cFix: "who?", dFix: "one-off costs?",
      score: "3", fix: "Say which one you’d check first, and why."
    },
    sizing: {
      name: "Sizing",
      ask: "How many e-bikes are sold a year in a country of 12 million?",
      a: "12m ÷ 2.4 per home = 5m", b: "× 20% own one = 1m", c: "÷ 6 years = 170,000",
      low: "120,000", high: "250,000",
      fix: "In range, but you only counted people replacing theirs. Add new buyers."
    },
    charts: {
      name: "Charts",
      ask: "Which channel grew fastest?",
      title: "Cider sold, €m", from: "2022", to: "2025",
      r1: "Supermarkets", r2: "Bars", r3: "Off-licences", r4: "Online",
      a: "online, 3 to 9: tripled", aFix: "so what?",
      score: "4", fix: "Say what it means: even tripled, online is only €9m of €131m."
    },
    exhibits: {
      name: "Exhibits",
      ask: "What does this say about the client’s costs?",
      title: "Per truck per year, €", h1: "Diesel", h2: "Hybrid",
      r1: "Purchase, over 10 years", r2: "Fuel", r3: "Maintenance", r4: "Total",
      a: "€5,000 more to buy", b: "€6,000 less to run", bFix: "what would you do?",
      score: "3", fix: "Switching saves €1,000 per truck. Say that, then look for bigger savings."
    },
    synthesis: {
      name: "Synthesis",
      ask: "The CEO walks in. What do you recommend?",
      f1: "Supermarket sales: €40m to €56m", f2: "Margin per crate: €4.10, in bars €7.80", f3: "Two chains asked to stock it",
      a: "yes, supermarkets first", b: "two chains want it", c: "sales there up 40%", cFix: "the risk?",
      score: "4", fix: "End on the risk: you earn less per crate there than in bars."
    },
    fit: {
      name: "Fit",
      ask: "Tell me about a time you led a group without being in charge.",
      a: "we disagreed on a survey", b: "I spoke to each of them", c: "to hear what was wrong", cFix: "and then?",
      score: "2", fix: "Finish the story: say what changed, and by how much."
    },
    maths: {
      name: "Maths",
      ask: "Revenue is €48m and the margin is 15%. What is the profit?",
      field: "The profit, in millions of euros",
      check: "Check", again: "Try again", empty: "Type a number first.",
      almost: "That is only 10%.", wrong: "Not that one.", right: "Right",
      s1: "10% of 48 = 4.8", s2: "5% is half: 2.4", s3: "now add the two", s3done: "4.8 + 2.4 = 7.2"
    },
    outOf: " out of 5"
  },

  credit: "Designed and built by Rayane El Metni. Cases, names and figures are invented.",
  back: "Back to the bench"
};
