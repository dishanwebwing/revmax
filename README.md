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

Fields sent: `type`, `submissionId`, `submittedAt`, `fullName`, `hotelName`, `location`, `roomCount`, `mobile`, `service` (name),
`serviceId`, `propertyType` (empty if not chosen). `type` is always `free-revenue-snapshot`, as before, so use `serviceId` to sort enquiries.
A retry repeats the same `submissionId`, which lets the receiver ignore duplicates.

Any enquiry link can preselect a service: `/contact/?service=hotel-auditing#enquiry`. The values are in `src/lib/enquiry.ts`.

## Search engines

Addresses ending in `.vercel.app` are sent `X-Robots-Tag: noindex`. For staging on another host set `SITE_NOINDEX=true`.
Never set it on production. The rules are in `next.config.ts`.

## Where things are

- `src/lib/site.ts`: business facts, services, navigation and FAQ text
- `src/lib/service-pages.ts`: text of the seven service pages
- `src/lib/enquiry.ts`: enquiry services, form headings and validation
- `src/lib/calculator.ts`: calculator formulas and limits (tested in `tests/`)
- `src/lib/sample-report.ts`: illustrative report figures. After changing them, print `/sample-audit-report/` to PDF and replace `public/revmax-sample-audit-report.pdf`
- `src/app/(site)/`: all pages that share the header and footer
- `src/app/globals.css`: colours, type scale, spacing and buttons
- `public/art/`: illustrations. 01 to 08 are cut from the supplied sheets. 09 to 11 were drawn for this project
