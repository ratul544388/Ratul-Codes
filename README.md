# Ratul Codes

The portfolio is a standalone React 19 and TypeScript app built with Vite, Tailwind CSS 4 and GSAP. All eight project covers, the selected logo, the transparent portrait, and locally bundled typography are included. No ChatGPT login or API key is needed.

## 1. Run in VS Code

1. Back up your current project and extract the ZIP first. If you already have a private .env.local, copy it separately into the new folder so your Make.com setup is retained. In VS Code open the **ratul-codes** folder containing `package.json`.
2. Use Node.js 24 with npm. The minimum supported version for this project is Node.js 22.13.
3. Open **Terminal → New Terminal** and run these commands from the project folder.

```sh
npm ci
npm run dev
```

Open the Local URL printed by Vite. Keep the terminal running. To stop it, press Ctrl+C. On Windows, if PowerShell blocks npm scripts, select Command Prompt as the terminal profile or run `npm.cmd ci` and `npm.cmd run dev`.

### Check the build

```sh
npm test
npm run build
npm run preview
```

The build type-checks the client and generates `dist/`. Vite serves both `/` and `/work`. Opening the HTML file directly skips the Vite server and contact API.

## 2. Edit the portfolio

| What to change | Location |
| --- | --- |
| Project names, links, categories, descriptions, email and WhatsApp | `src/projects.ts` |
| Logo shown in header and footer | `public/images/ratul-codes-logo.webp` (a luminance-to-alpha filter preserves the chosen logo and makes the dark pixels transparent) |
| Code icon beside About Me and favicon | `src/intro.tsx` and `public/favicon.svg` |
| Hero, About copy, portrait parallax and marquee | `src/intro.tsx` |
| Transparent portrait | `public/images/ratul-portrait.png` |
| Hero lighting and color tokens | `src/globals.css` |
| Header, navigation and large footer text | `src/navigation.tsx` |
| Gallery, filters and stagger animation | `src/gallery.tsx` |
| Skills, availability, contact form and email button | `src/services.tsx` |
| Tailwind theme, component styling, breakpoints and motion | `src/globals.css` and utility classes in the TSX files |
| Homepage and gallery titles | `index.html` and `src/main.tsx` |

The homepage shows entries marked `featured: true`. The archive builds its filter list from the platform names in the project array. To add a project, copy an entry, assign a unique URL-friendly ID and put its cover at `public/images/<id>.webp`. Keep the cover at 4:3 for the featured grid. The four additional screenshots use per-project styles near `.site-shot`. To use an already composed cover for a nonfeatured entry, remove its screenshot styling in the Project component.

The new hero uses the supplied transparent portrait. Michroma and Poppins are bundled from Fontsource; marquee brand icons come from Simple Icons. Reduced-motion preferences are respected.

## Booking a call (free individual Cal.com account)

1. Create your own account at https://cal.com/ and set your timezone and weekly availability.
2. Connect your calendar and set up a 15- or 30-minute event type with Google Meet, Cal Video or Zoom as your meeting location, depending on your preferences and connected account.
3. Copy the event's public booking URL. In the project root, add it to `.env.local` as `VITE_BOOKING_URL=https://cal.com/your-username/your-event` (replace the example with your real link).
4. Restart Vite. Set the same public environment variable in your hosting project and redeploy. The Schedule Call button scrolls to the new section; Choose a time opens the real live booking page. Until configured, Request a time opens your existing WhatsApp instead. This app never invents available slots.
5. Test a real booking, confirmation and cancellation in your calendar before launch.

## 3. Contact form

### Local testing

No configuration is needed. Both Vite dev and preview use SQLite in `.data/layerkite.sqlite` by default. Submit the form and open another terminal in the same folder to view local submissions.

```sh
npm run inquiries
```

The database is created locally and excluded from Git. The original hosted site's inbox and test data are separate. The form validates fields on the server, checks a hidden spam field and uses a unique ID to prevent duplicate saves on retry. It has no public inbox endpoint. The email and WhatsApp links open the visitor’s apps directly.

### Optional hosted inbox on Netlify or Vercel

Both hosting configurations include a server function at `/api/contact`. **Without a database configured on the host**, the form asks the visitor to send a prefilled email draft using their mail app. This path does not save the submission. To save inquiries automatically, set up a Neon PostgreSQL database.

1. Run the contents of `server/schema.sql` once in your Neon SQL editor.
2. Add your Neon connection string as the server environment variable `DATABASE_URL` in your hosting project. Make it available to functions and redeploy. Keep secrets out of source control and never use a `VITE_` prefix for the connection string.
3. To test against Neon from your computer, copy `.env.example` to `.env.local`, set the same variable and restart Vite. This replaces local SQLite writes with live database writes.
4. Submit a test inquiry on your deployment. Inspect the inbox in the Neon SQL editor using the query below.

```sql
SELECT created_at, name, email, message
FROM inquiries
ORDER BY created_at DESC;
```

Database saves do not trigger email notifications. If a configured database is unavailable, the form keeps the message visible and offers a retry. Consider rate limiting at your host before running a public campaign.

## 4. Deploy from GitHub

Push the contents of this folder with `package.json` at the repository root. Commit the lockfile. Leave the local database, environment files, dependencies and build output out of Git.

- **Netlify** — Import the repository. The included `netlify.toml` sets the publish directory to `dist`, configures the contact function and handles direct visits to `/work`.
- **Vercel** — Import the repository as a Vite project. The included `vercel.json` handles the gallery route. Keep `api/contact.js` in the project root's API folder.
- **Both hosts** — Use Node.js 24, the build command `npm run build` and output directory `dist`. Deploy the repository so the host packages the functions along with the static files. A static-only upload of `dist` omits the contact API.

After deploying, refresh `/work` directly, try all filters, test the Projects link back to the homepage, check the contact delivery mode and verify the live project URLs. The VWA1 project currently points to a Wix Studio preview address.



The public email is now ratulcodes@gmail.com. If your Make scenario forwards the webhook to Gmail, update its fixed recipient manually and test. The existing webhook source identifier (LayerKite) and database filename are intentionally retained for backward compatibility.
