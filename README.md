# ABOT Website

The static website is in [`ABOT_Website/abot/`](ABOT_Website/abot/):

- `ABOT_Website/abot/index.html` is the entry point.
- `ABOT_Website/abot/css/styles.css` contains the monochrome theme and responsive layout.
- `ABOT_Website/abot/js/app.js` handles routing, rendering, shared UI, and form actions.
- `ABOT_Website/abot/js/data.js` provides the local seed data.
- `ABOT_Website/abot/js/pages/` contains one renderer per page.
- `ABOT_Website/abot/css/figma-pages.css` styles the Figma buyer pages: Home, Market, Product Details, Farming Tips, My Orders, and Checkout.
- `ABOT_Website/abot/assets/images/` is for the logo, hero image, and product photos.

Open `ABOT_Website/abot/index.html` in a browser to run the site. Application data is stored in browser local storage.

## Database and Entity Framework Core

- Database: SQL Server (login.db), created with login-database.sql in SSMS.
- Tables: Users, Products, Orders, Guides, Announcements.
- Data access: Entity Framework Core through the LoginDb DbContext, registered in Program.cs and injected into the controllers.
- Connection string: ConnectionStrings:LoginDb in appsettings.json.
