# RevMax Hospitality Advisors website

Next.js (App Router), TypeScript and Tailwind CSS.

```
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint && npm run typecheck && npm test
```

## Enquiry form

Copy `.env.example` to `.env.local` and set `ENQUIRY_WEBHOOK_URL`. Each enquiry is validated on the server and sent there as JSON.
Until it is set, the form tells visitors that sending failed. It never shows a false success.
Hosting must run Node.js, because the form uses a server route.

## Where things are

- `src/lib/site.ts`: business facts, services, navigation and FAQ text
- `src/lib/calculator.ts`: calculator formulas (tested in `tests/`)
- `src/lib/sample-report.ts`: illustrative report figures. After changing them, print `/sample-audit-report/` to PDF and replace `public/revmax-sample-audit-report.pdf`
- `src/app/globals.css`: colours, type scale and buttons
- `public/art/`: illustrations. 01 to 08 are cut from the supplied sheets. 09 to 11 were drawn for this project
