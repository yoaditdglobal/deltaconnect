/* =========================================================
   DELTA CONNECT — EVENTS LIST
   ---------------------------------------------------------
   This is the only file you need to edit to add, change or
   remove an event. Each event is one { ... } block.

   Events sort themselves by date. Once an event's date has
   passed it moves from "Upcoming" to "Past events" on its own.

   Fields
     title      Event name.
     type       "in-person" or "online".
     date       "YYYY-MM-DD". Used for sorting and for upcoming/past.
     dateLabel  Optional. Replaces the date shown on the card,
                e.g. "Spring 2027" when the exact date isn't fixed.
     time       Optional, e.g. "17:30 – 21:00" or "12:00 – 12:45 GMT".
     location   Venue for in-person, or platform for online
                (e.g. "Online · Zoom").
     summary    One or two sentences on what it's about.
     link       Registration URL (Eventbrite, webinar platform...).
                Leave "" and the card's button jumps to the
                "Join the community" form instead.
     linkLabel  Optional button text. Default: "Register".
     recording  Optional. For past online events: a replay link.
     image      Optional. Picture shown on the past-event card,
                e.g. "assets/img/my-webinar.png" (put the file in
                assets/img/). imageAlt describes it for screen
                readers; imagePosition nudges the crop ("50% 40%").
     placeholder  true shows a yellow "Placeholder" badge so a
                sample can't be mistaken for a real event.
                Delete the line once the details are real.
   ========================================================= */
window.DELTA_CONNECT_EVENTS = [
  {
    title: "Delta Connect Live × Shopify: Black Friday buyers to lifetime subscribers",
    type: "online",
    date: "2026-11-04",
    time: "14:00 – 14:45 GMT",
    location: "Online · live webinar",
    summary: "Hannah Johnson, Senior Customer Success Manager at Shopify, on what Shopify saw working for subscription brands this peak and how to keep the customers Black Friday brings in.",
    link: "https://deltaconnectlive.netlify.app/",
    recording: "https://deltaconnectlive.netlify.app/",
    image: "assets/img/live-shopify-webinar.png",
    imageAlt: "Hannah Johnson from Shopify presenting, with Dani Mechlowitz and Suri Leitner from Delta Fulfilment",
    imagePosition: "50% 40%"   // trims the YouTube bars off this screenshot
  },
  {
    title: "Delta Connect Live: what's working after peak",
    type: "online",
    date: "2027-01-21",
    time: "12:00 – 12:45 GMT",
    location: "Online · live session",
    summary: "A 45-minute live session with founders and operators on what this peak taught them, and what they're changing for 2027. Bring your questions.",
    link: "",
    placeholder: true
  },
  {
    title: "Delta Connect Live: growing beyond your own site",
    type: "online",
    date: "2027-02-25",
    time: "12:00 – 12:45 GMT",
    location: "Online · live session",
    summary: "Marketplaces, retail and wholesale: how consumer brands are adding channels without breaking their operation.",
    link: "",
    placeholder: true
  },
  {
    title: "Delta Connect Summit — Spring 2027",
    type: "in-person",
    date: "2027-04-22",
    dateLabel: "Spring 2027",
    time: "Evening · details soon",
    location: "Venue TBC",
    summary: "Our next evening for the Delta Connect community: a short keynote, a fireside chat with a founder, then food, drinks and conversation.",
    link: "",
    linkLabel: "Register interest",
    placeholder: true
  }
];
