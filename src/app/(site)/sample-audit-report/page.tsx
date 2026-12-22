import { ArrowLeft, Download } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { formatINR } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { AUDIT_AREAS, SAMPLE_CAVEAT, SAMPLE_FINDINGS, SAMPLE_TOTAL } from "@/lib/sample-report";
import { SITE } from "@/lib/site";
import s from "./report.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Sample Hotel Audit Report",
  description: "View the format of a RevMax hotel audit report, with illustrative findings on room pricing, OTA commission, food costs and billing.",
  path: "/sample-audit-report/",
});

export default function SampleReportPage() {
  return (
    <div className={s.page}>
      <nav className={s.bar} aria-label="Report">
        <Link href="/" className="btn btn-sm btn-line"><ArrowLeft size={18} aria-hidden="true" /> Back to home</Link>
        <a href="/revmax-sample-audit-report.pdf" download className="btn btn-sm btn-dark">
          Download PDF <Download size={18} aria-hidden="true" />
        </a>
      </nav>
      <article className={s.sheet}>
        <div className={s.top}>
          <Logo />
          <h1>Sample hotel audit report</h1>
          <p>Example property: 3-star hotel with 40 rooms and one restaurant. Review period: one month.</p>
        </div>
        <p className={s.notice}>Every figure in this report is illustrative. It shows the format of an audit and is not a client result.</p>
        <div className={s.body}>
          <section>
            <h2>Summary</h2>
            <p className={s.total}>{formatINR(SAMPLE_TOTAL)}</p>
            <p>Estimated monthly value of the five findings, before the cost of corrective action.</p>
            <p className={s.caveat}>{SAMPLE_CAVEAT}</p>
          </section>
          <section>
            <h2>Findings</h2>
            <table>
              <thead><tr><th scope="col">Finding</th><th scope="col">Monthly estimate</th></tr></thead>
              <tbody>
                {SAMPLE_FINDINGS.map((row) => (
                  <tr key={row.area}>
                    <th scope="row">
                      {row.finding}
                      <span>{row.detail}</span>
                      <small>Basis: {row.working}</small>
                    </th>
                    <td>{formatINR(row.amount)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot><tr><th scope="row">Total to investigate</th><td>{formatINR(SAMPLE_TOTAL)}</td></tr></tfoot>
            </table>
          </section>
          <section>
            <h2>Recommended actions</h2>
            <ol className={s.actions}>
              {SAMPLE_FINDINGS.map((row) => <li key={row.area}><strong>{row.area}:</strong> {row.action}</li>)}
            </ol>
          </section>
          <section>
            <h2>What a full audit can cover</h2>
            <ul className={s.areas}>{AUDIT_AREAS.map((area) => <li key={area}>{area}</li>)}</ul>
            <p className={s.caveat}>ADR is average daily rate. RevPAR is revenue per available room. OTA is online travel agency.</p>
          </section>
          <section className={s.contact}>
            <h2>Discuss your hotel</h2>
            <p>
              {SITE.name}, {SITE.city}, {SITE.state}. Call <a href={SITE.phoneHref}>{SITE.phone}</a>.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
