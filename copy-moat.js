/* Moat page copy (24 Dec 2026). Every word on moat.html lives here, the phone's included.
   Names, messages, counts, the block and the time on the phone are invented demo data (listed in products/moat/DESIGN.md). */
window.COPY = window.COPY || {};
Object.assign(window.COPY, {
  moat: {
    title: "Moat",
    skip: "Go to the phone",
    name: "Moat",

    /* the surface */
    top: {
      one: "Don’t fight", two: "the urge.", three: "Moat it.",
      line: "Moat closes the apps you keep opening without meaning to.",
      small: "For iPhone",
      phone: "An iPhone you can use"
    },
    /* the drawbridge */
    bridge: {
      title: "Raise the drawbridge.",
      line: "To get back in you hold a button, wait, or do three sums.",
      hold: "Hold to cross",
      down: "The bridge is down.",
      up: "The bridge is up again."
    },
    /* under water */
    sink: {
      title: "Instagram can’t swim.",
      line: "Close it by hand, for an hour, on a schedule, at a place, or after a daily limit."
    },
    /* the diving bell */
    bell: {
      heading: "Read your messages without ending up in Reels.",
      line: "Lite opens Instagram without the parts you switched off.",
      aria: "Instagram’s messages, and nothing else",
      title: "Messages",
      rows: [
        ["Noor", "Friday, seven, my place?"],
        ["Mum", "Did you eat?"],
        ["Tom", "The keys are under the pot"],
        ["Climbing", "Lena: who has the rope"],
        ["Sam", "ok"],
        ["Dad", "Call me when you can"]
      ]
    },
    /* the bottom */
    foot: { credit: "Designed and built by Rayane El Metni.", back: "Back to the bench" },

    /* ---------- on the phone ---------- */
    apps: {
      instagram: "Instagram", tiktok: "TikTok", youtube: "YouTube", x: "X",
      crux: "crux", coach: "case coach", drive: "Drive", glossary: "Glossary", matrix: "Matrix", stakes: "stakes",
      fridge: "Fridge", notes: "Notes", moat: "Moat"
    },
    home: {
      bar: "Home", search: "Search",
      note: "Someone you barely know posted a story.", now: "now"
    },
    tabs: { today: "Today", liteapps: "Lite", insights: "Insights" },
    block: {
      name: "Deep work", why: "You set this time aside for work that matters.",
      close: "Close", lite: "Open lite", unblock: "Unblock…"
    },
    today: {
      hand: "Try a blocked app", play: "Start 30 minutes",
      shut: "on, hold to open", open: "open for now, tap to close", off: "off, tap to close the apps"
    },
    hold: { stay: "Stay focused", label: "Hold to open" },
    lite: {
      back: "Back", open: "Open", hide: "Hide", options: "Options", limits: "Limits", daily: "Daily time", off: "Off", min: "{n} min", stop: "Stop after",
      close: "Close", reload: "Reload",
      reels: "Reels", explore: "Explore", stories: "Stories", messages: "Messages", suggested: "Suggested",
      shorts: "Shorts", home: "Home", related: "Related", comments: "Comments", foryou: "For you", live: "Live",
      pause: "Pause", grey: "Gray"
    },
    insights: {
      stopped: "Stopped", unblocked: "Unblocked", resisted: "Resisted", unblocks: "Unblocks", focus: "Focus", min: "m",
      days: ["S", "M", "T", "W", "T", "F", "S"]
    },
    feed: {
      names: ["your story", "noor", "tom.v", "lena", "sam"],
      suggested: "Suggested for you", live: "LIVE", explore: "Explore", following: "Following", foryou: "For you", back: "Back to the feed"
    },
    fridge: {
      title: "Half a lemon, mustard.", mustard: "mustard",
      once: "Checked once.", twice: "Checked twice. Same lemon.", more: "Checked {n} times. Same lemon."
    },
    notes: {
      title: "App ideas",
      one: "app that stops me opening apps", done: "done, see dock",
      two: "app that stops me making apps"
    },
    own: {
      open: "Open its page",
      day: "FRI 6 NOV", term: "latency", also: "Also", alias: "LAG, RESPONSE TIME",
      ask: "So, where would you start?",
      drive: "Knowledge check for teams",
      glossary: "Tech terms in plain English",
      matrix: "Ranks workshop ideas into a roadmap",
      stakes: "Deadlines with a real consequence"
    },
    /* read out by a screen reader when the screen changes */
    say: {
      home: "Home screen",
      blocked: "{app} is closed. {block} is on.",
      feed: "{app} is open for five minutes.",
      today: "Moat, Today. {left} left.",
      hold: "Hold to open"
    }
  }
});
