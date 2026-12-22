import { Check, Download } from "lucide-react";
import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";
import { formatINR } from "@/lib/format";
import { AUDIT_AREAS, SAMPLE_CAVEAT, SAMPLE_FINDINGS, SAMPLE_TOTAL } from "@/lib/sample-report";
import s from "./Report.module.css";

export function Report() {
  return (
    <section id="sample-report" className={`section on-dark ${s.report}`}>
      <div className={`wrap ${s.grid}`}>
        <div className={s.copy}>
          <h2 className="h-section" data-reveal>See what an audit can reveal.</h2>
          <p className="muted mt-4 max-w-[31em]" data-reveal>
            Each finding explains what happened, how the amount was estimated and what to do next. A full audit can cover:
          </p>
          <ul className={s.areas} data-reveal>
            {AUDIT_AREAS.map((area) => (
              <li key={area}><Check size={19} strokeWidth={2.5} aria-hidden="true" />{area}</li>
            ))}
          </ul>
          <div className={s.actions}>
            <Link href="/sample-audit-report/" className="btn btn-lime">View sample report <Arrow /></Link>
            <a href="/revmax-sample-audit-report.pdf" download className="btn btn-lime-line">
              Download PDF <Download size={19} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className={s.paperWrap} data-reveal>
          <div className={s.paper}>
            <span className={s.tag}>Illustrative figures, not a client result</span>
            <h3 className="h-sub">Monthly findings</h3>
            <p className="muted">Example: 40-room, 3-star hotel</p>
            <table>
              <caption className="sr-only">Illustrative audit findings with estimated monthly amounts</caption>
              <thead className="sr-only">
                <tr><th scope="col">Finding</th><th scope="col">Estimated monthly amount</th></tr>
              </thead>
              <tbody>
                {SAMPLE_FINDINGS.map((row) => (
                  <tr key={row.area}>
                    <th scope="row">{row.finding}<small>{row.working}</small></th>
                    <td>{formatINR(row.amount)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr><th scope="row">Total to investigate</th><td>{formatINR(SAMPLE_TOTAL)}</td></tr>
              </tfoot>
            </table>
            <p className={s.caveat}>{SAMPLE_CAVEAT}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
