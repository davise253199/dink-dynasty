# Dink Dynasty Booking Website — Setup

## Booking connection — COMPLETE

This build is already connected to your live court reservation page:

`https://cal.com/dinkdynasty/court`

You do **not** need to edit the Cal.com link before publishing.

This site is designed to run with **no recurring website or booking-software cost** using a free Cal.com individual account plus free static hosting.

## 1. Create the free booking calendar

1. Create a Cal.com individual account.
2. Create an event type named **Court Reservation**.
3. Suggested starting settings:
   - Duration: **60 minutes** (change this to whatever you want).
   - Price/payment: **none**.
   - Location: your court address, or instructions you want included in the confirmation.
   - Booking questions: name and email are enough to start; optionally add mobile number and number of players.
4. Set your normal weekly court availability.
5. Use **Date overrides** whenever a particular day's hours need to be different.

Example: normal Saturday availability can be 9 AM–6 PM, but you can override one Saturday to 1–4 PM or close it completely.

## 2. Cal.com connection

Already configured. The live booking calendar uses:

```js
calLink: "dinkdynasty/court",
```

Only change this later if you rename your Cal.com username or event URL.

## 3. Edit the public court details

The top of `config.js` also lets you change:

- Court name
- Booking headline
- Location wording
- Contact email
- Temporary announcements

No HTML knowledge is required for those common changes.

## 4. Owner controls

Open `admin.html` and bookmark it. It contains direct links to:

- Availability
- Bookings
- Court reservation/event settings
- Calendar connections

`admin.html` does not contain your Cal.com password. Cal.com will require you to sign in before making changes.

## 5. Suggested court rules

The public page currently includes these editable starter rules:

1. Reserve before arriving.
2. Cancel promptly if plans change.
3. Court-safe athletic shoes; no food or glass on the playing surface.
4. Respect the property and your reserved start/end time.
5. Leave the court clean.

Edit these directly in `index.html` if you want different rules.

## 6. Free hosting option — GitHub Pages

GitHub Pages can host a static site from a public repository on GitHub Free.

Basic process:

1. Create a GitHub account.
2. Create a public repository such as `dink-dynasty`.
3. Upload all files from this website folder.
4. In the repository, open **Settings → Pages**.
5. Deploy from the `main` branch / root folder.
6. GitHub will give you a public `github.io` address.

A custom `.com` domain is optional and normally costs money, but the hosting itself can remain free.

## Recommended Cal.com owner workflow

- Set broad normal weekly hours once.
- Use **Date overrides** for one-off changes.
- Add personal/calendar conflicts as needed so booked time disappears automatically.
- Review upcoming court reservations from Cal.com's Bookings page.
- If someone cancels, the slot returns to availability.

## Website files

- `index.html` — public website
- `styles.css` — design and responsive layout
- `config.js` — easy site settings / Cal.com link
- `app.js` — booking embed logic
- `admin.html` — private owner shortcut page (not password protected)
- `assets/` — Dink Dynasty logo / favicon assets
