# Live Auction Portal

A professional, responsive front-end auction platform built for the Data Alcott Systems Web Development Internship.

> This is a browser-only demonstration. Authentication and authorization are not production security, and chat/notifications are local to the browser rather than cross-device real-time services.

## Project Overview

Live Auction Portal lets users browse auction schedules, join auction rooms, place bids, track bidder activity, communicate through a local demo chat and review auction reports. The application uses HTML, CSS and Vanilla JavaScript with LocalStorage persistence and Chart.js analytics.

## Features

- Bidder registration, login, logout and password recovery UI
- First-time administrator setup and front-end role/session checks
- Auction dashboard with live, upcoming and completed items
- Search, category/status filters and auction sorting
- Auction countdown, bid validation, bid history and winner declaration
- Quick bids and custom bid amounts
- Bidder registration and activity dashboard
- Local demo chat with timestamps
- Bid, outbid, winner and announcement notifications
- Administrator auction create/edit/delete/start/stop/extend controls
- Bidder, category and announcement management
- Chart.js bar, line and doughnut reports
- CSV export and printable reports
- Persistent dark mode and responsive layouts

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- Font Awesome
- Google Fonts
- Chart.js
- Browser LocalStorage

No backend, database, PHP, Python, Node.js, React or Vue is required.

## Project Structure

```text
Live-Auction-Portal/
|-- index.html
|-- login.html
|-- register.html
|-- forgot.html
|-- bidder-dashboard.html
|-- bidder-registration.html
|-- auction-room.html
|-- schedule.html
|-- chat.html
|-- notifications.html
|-- admin.html
|-- admin-setup.html
|-- reports.html
|-- css/
|   |-- style.css
|   |-- dashboard.css
|   |-- auction.css
|   |-- auth.css
|   `-- responsive.css
|-- js/
|   |-- storage.js
|   |-- app.js
|   |-- auth.js
|   |-- dashboard.js
|   |-- bidding.js
|   |-- schedule.js
|   |-- bidder-dashboard.js
|   |-- chat.js
|   |-- notifications.js
|   |-- admin.js
|   `-- reports.js
|-- assets/
|   |-- images/
|   `-- icons/
|-- README.md
`-- .gitignore
```

## Installation Instructions

1. Clone or download the repository.
2. Open the `Live-Auction-Portal` folder in VS Code.
3. Install the VS Code **Live Server** extension, or use any static web server.

## How to Run

### VS Code Live Server

1. Open `index.html`.
2. Right-click in the editor.
3. Select **Open with Live Server**.

### Static server alternative

From the project folder:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`. Python is only a local static-server option; no application backend is used.

## Demo Data

Eight auctions are seeded on first load. Auction, bid, account, chat, notification and preference data are stored under `liveAuction.*` LocalStorage keys.

To test:

1. Register through `register.html`, then sign in.
2. Open an auction and submit a bid at or above the displayed minimum next bid.
3. Invalid/lower/equal bids should be rejected.
4. Refresh the page to verify LocalStorage persistence.
5. Open `admin.html`; if no administrator is configured, complete the local first-time setup.

## Screenshots

Add evaluation screenshots to `assets/images/screenshots/` and link them below.

- Dashboard: *(add screenshot)*
- Auction Room: *(add screenshot)*
- Admin Panel: *(add screenshot)*
- Reports: *(add screenshot)*

## Internship Details

- Company: Data Alcott Systems
- Project: Live Auction Portal
- Internship Task ID: `WD-AUC-004`
- Student Code: `DAS-AUC-004`
- Internship task link: [https://www.freeinternships.in/blog/](https://www.freeinternships.in/blog/)

## GitHub Repository

https://github.com/subaramd24cs/Live-Auction-Portal

## Deployment

### Netlify

Drag the project folder into Netlify or connect the GitHub repository. Set the publish directory to the project root and leave the build command empty.

### Vercel

Import the GitHub repository and configure it as a static HTML project with the project root as the source directory.
