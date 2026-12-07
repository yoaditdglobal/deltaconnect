# Delta Connect — Events Page

The live site is a plain static page hosted on **Netlify**, which auto-deploys
every push to the `main` branch of this repo. No build step.

```
index.html          the page (copy and layout)
assets/events.js    THE EVENTS LIST: edit this to add / change events
assets/site.css     styles
assets/site.js      renders the events, handles the join form
assets/img/         photos and logos
assets/fonts/       self-hosted fonts
guests.html         invite-only RSVP page for the July 2026 Summit (bundled export)
__forms.html        tells Netlify which forms exist (rsvp, community)
```

## Add or change an event

Open `assets/events.js` and add a block like this to the list:

```js
{
  title: "Delta Connect Live: your topic",
  type: "online",                 // or "in-person"
  date: "2027-03-18",             // YYYY-MM-DD
  time: "12:00 – 12:45 GMT",
  location: "Online · Zoom",      // or the venue
  summary: "One or two sentences on what it's about.",
  link: "https://www.eventbrite.co.uk/e/..."   // registration page
},
```

- Events sort by date and move from **Upcoming** to **Past events** by
  themselves once the date has passed.
- No registration link yet? Leave `link: ""` and the button sends people to
  the "Get invited" form.
- `placeholder: true` shows a yellow "Placeholder" badge. Remove it once the
  event is real.

## Sign-ups

The "Get invited" form is a Netlify Form called **community**. Submissions show
in Netlify under *Forms → community* (set up email notifications there).

## Preview locally

```bash
npx serve .
```

## Ship an update

Commit and push to `main` (or open a pull request and merge it). Netlify
rebuilds and the new version is live in ~1–2 minutes. `./ship.sh` does the
commit and push in one go.

## Rolling back

Every version is kept in git history:

```bash
git revert HEAD && git push
```
