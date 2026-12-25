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
      mum: "Messages", mail: "Mail", calendar: "Calendar", weather: "Weather", photos: "Photos", clock: "Clock",
      fridge: "Fridge", notes: "Notes", maps: "Maps", calculator: "Calculator", book: "Book", memos: "Voice memos",
      camera: "Camera", gym: "Gym", folder: "To do", steps: "Steps", waiting: "Waiting…", moat: "Moat", calls: "Phone", browser: "Browser", music: "Music"
    },
    home: { bar: "Home", search: "Search", now: "now", done: "Done", pages: "Pages", page: "Page {n} of {of}" },
    /* what drops in from the top */
    news: {
      instagram: "Someone you barely know posted a story.",
      tiktok: "We miss you. It has been {t}.", minute: "a minute", minutes: "{n} minutes",
      fridge: "Nothing new in here. Just so you know.",
      calendar: "Gym at 18:00. Shall we say tomorrow?",
      youtube: "Your comment from 2014 has a reply.",
      mum: "Did you eat?"
    },
    /* press an icon for long */
    remove: {
      title: "Delete “{app}”?", text: "You will reinstall it on {day}.", cancel: "Cancel", yes: "Delete",
      moat: "That is the urge talking.", fair: "Fair enough",
      back: "Installing…", again: "Welcome back. That took {n} seconds."
    },
    waiting: { title: "“Stop making apps” can’t be installed.", text: "Its developer is busy with another app.", ok: "OK" },
    off: { button: "Side button", line: "This also works.", wake: "Wake the phone" },
    days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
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
    mum: {
      name: "Mum",
      start: ["Did you eat?", "Yes", "What?"],
      replies: [
        ["Half a lemon", "That is a garnish.", "There is soup here."],
        ["Mustard", "On what?", "So, nothing."],
        ["I’m working", "On an empty stomach.", "Soup at seven."]
      ],
      end: "Now call your father."
    },
    mail: {
      title: "Inbox", unread: "{n} unread", all: "Mark all as read", zero: "Nothing to read. Enjoy it.",
      /* from, subject, what it says, time */
      rows: [
        ["Marc", "Quick question", "It has six parts.", "09:38"],
        ["The Lamp Shop", "You left a lamp in your basket", "It is still on.", "09:12"],
        ["The Lamp Shop", "The lamp misses you", "10% off. The lamp does not know.", "08:47"],
        ["Marc", "Re: Re: Re: Quick question", "Adding everyone.", "08:30"],
        ["The building", "The lift is out again", "See last week’s message. And the week before.", "07:55"],
        ["A newsletter", "You get this because you once bought a lamp", "Unsubscribing takes ten working days.", "06:00"]
      ],
      after: ["Marc", "Did you see my email?", "Just checking.", "now"]
    },
    calendar: { deep: "Deep work", lunch: "Lunch", see: "see fridge", gym: "Gym", moved: "moved {n} times" },
    weather: {
      city: "Brussels", now: "9°", sky: "Drizzle", feels: "Feels like it looks",
      high: "11°", sun: "Sun", quick: "Quick, go outside",
      rows: [["Rain", "8°"], ["Sunny, 14:10 to 14:25", "11°"], ["Drizzle", "9°"], ["Rain, sideways", "7°"], ["Same again", "7°"]]
    },
    photos: { title: "Albums", sunset: "The same sunset", blurry: "Blurry", shots: "Screenshots", parking: "Where I parked", memory: "On this day" },
    clock: {
      title: "Alarms",
      rows: [["07:00", "The plan"], ["07:05", "Also the plan"], ["07:15", "Fine"], ["07:40", "No shower"], ["08:10", "No breakfast"], ["08:40", "Run"]]
    },
    maps: { sofa: "Sofa", bed: "Bed", desk: "Desk", fridge: "Fridge", line: "11 steps. The usual traffic.", go: "Go", there: "You have arrived. Again." },
    calculator: {
      start: "days a year, at four hours a day", zero: "No.", rude: "Very mature.",
      sums: "Three sums. Moat would let you in now."
    },
    book: {
      title: "How to Finish Things", chapter: "Chapter one", turn: "Turn the page", page: "Page {n} of 412",
      since: "Since March.", look: "A personal best.", lost: "You lost your place.",
      pages: [
        "Finishing is mostly staying. Put the phone in another room. Not face down on the desk: another room. Then sit down and do the next small",
        "thing. That is the whole method. The other 399 pages are examples.",
        "Example one. A woman in Ghent finishes a jumper.",
        "Example two. The same woman, a second jumper."
      ],
      more: "Example {n}. Another jumper."
    },
    memos: {
      title: "Voice memos", play: "Play",
      rows: [["Idea, 03:12", "0:06", "like a castle. but for apps."], ["Idea, important", "0:04", "whatever you do, do not forget the"], ["Pocket", "2:14:08", "(trousers)"]]
    },
    camera: { take: "Take a picture", saved: "Saved to Blurry, {n}" },
    gym: { name: "Gym", since: "Member since January", visit: "visit", month: "€479.88 a year", each: "€479.88 a visit", check: "Check in", no: "Not from the sofa." },
    todo: { names: ["Tasks", "Tasks 2", "Do", "Do now", "Later", "Lists", "Plan", "Plan B", "Done"], item: "Find a better to-do app", last: "Buy a notebook" },
    steps: { title: "Today", thumb: "Thumb", legs: "Legs", m: "{n} m", page: "on this page", asked: "nobody asked them", walk: "Walk to the fridge" },
    battery: { title: "Batteries", phone: "iPhone", left: "Left ear", right: "Right ear", you: "You" },
    search: {
      recent: "Recent", hit: "Top hit",
      rows: [["why did i pick up my phone", "No results."], ["lemon recipes", "You need a whole lemon."], ["is mustard a vegetable", "No."], ["how to stop picking up phone", "moat"]]
    },
    calls: {
      title: "Recents", calling: "calling…", over: "Call ended, 0:04", stop: "Hang up",
      /* who, what about, when, what they say when you call back */
      rows: [
        ["Dad", "Missed", "09:02", "“I’ll get your mother.”"],
        ["Home", "Looking for this phone", "08:52", "“It is in your hand.”"],
        ["Home", "Still looking", "08:51", "“Have you tried the fridge?”"],
        ["Unknown", "About a car you do not own", "Yesterday", "“It is about your car.”"],
        ["Mum", "11 seconds", "Yesterday", "“Did you eat?”"]
      ]
    },
    browser: {
      title: "{n} tabs", close: "Close",
      tabs: ["How to read more", "Lamp, second-hand", "How long does mustard keep", "How to close tabs", "Castle for sale, Belgium", "Is soup a drink", "Gym, how to cancel", "Can a castle have wifi", "Best notebook", "Gym, how to cancel, really", "Where is the other half of a lemon", "Jumper, Ghent"]
    },
    music: { song: "Rain on a Window", by: "Eight hours", play: "Play", stop: "Pause", line: "Also playing outside." },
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
