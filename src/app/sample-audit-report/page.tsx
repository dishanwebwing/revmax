import { Download } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { formatINR } from "@/lib/format";
import { AUDIT_AREAS, SAMPLE_FINDINGS, SAMPLE_TOTAL } from "@/lib/sample-report";
import { SITE } from "@/lib/site";
import s from "./report.module.css";

export const metadata: Metadata = {
  title: "Sample Hotel Audit Report",
  description: "See the format of a RevMax hotel audit report, with illustrative findings on pricing, OTA commission, food costs and billing.",
  alternates: { canonical: "/sample-audit-report/" },
};

const ACTIONS = [
  "Set separate weekend rates and review them every week.",
  "Offer returning guests a simple way to book direct.",
  "Match kitchen tickets with POS bills at every shift close.",
  "Require a manager’s approval and a reason for each cancelled bill.",
  "Pay vendor invoices only after matching them to goods received.",
];

export default function SampleReportPage() {
  return (
    <div className={s.page}>
      <nav className={s.bar} aria-label="Report">
        <Link href="/#sample-report" className="btn btn-sm btn-line">Back to website</Link>
        <a href="/revmax-sample-audit-report.pdf" download className="btn btn-sm btn-dark">
          Download PDF <Download size={18} aria-hidden="true" />
        </a>
      </nav>
      <main className={s.sheet}>
        <div className={s.top}>
          <Logo />
          <h1>Sample hotel audit report</h1>
          <p className="mt-4">Example property: 40 rooms, 3-star, one restaurant. Period: one month.</p>
        </div>
        <p className={s.notice}>Every figure in this report is illustrative. It shows the format of an audit and is not a client result.</p>
        <div className={s.body}>
          <section>
            <h2>Summary</h2>
            <p className={s.total}>{formatINR(SAMPLE_TOTAL)}</p>
            <p className="muted">Estimated monthly value of the five findings below, before the cost of fixing them.</p>
          </section>
          <section>
            <h2>Findings</h2>
            <table>
              <thead><tr><th scope="col">Finding</th><th scope="col">Monthly estimate</th></tr></thead>
              <tbody>
                {SAMPLE_FINDINGS.map((row) => (
                  <tr key={row.area}>
                    <th scope="row">{row.finding}<small>{row.area}: {row.working}</small></th>
                    <td>{formatINR(row.amount)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot><tr><th scope="row">Total</th><td>{formatINR(SAMPLE_TOTAL)}</td></tr></tfoot>
            </table>
          </section>
          <section>
            <h2>Recommended actions</h2>
            <ol className={s.actions}>{ACTIONS.map((a) => <li key={a}>{a}</li>)}</ol>
          </section>
          <section>
            <h2>What a full audit covers</h2>
            <p>{AUDIT_AREAS.join(". ")}.</p>
          </section>
          <section>
            <h2>Talk to us</h2>
            <p>{SITE.name}, {SITE.base}. Call <a href={SITE.phoneHref} className="underline">{SITE.phone}</a>.</p>
          </section>
        </div>
      </main>
    </div>
  );
}
