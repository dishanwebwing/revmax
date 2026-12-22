import type { EnquiryService } from "@/lib/enquiry";
import s from "./Snapshot.module.css";
import { SnapshotForm } from "./SnapshotForm";

const SNAPSHOT_STEPS = [
  { title: "Your OTA booking data", text: "A review of the last 90 days: which channels bring bookings and what they cost." },
  { title: "Your room rate history", text: "A check for dates when rates did not reflect demand." },
  { title: "Up to three opportunities", text: "Areas for improvement, where supported by the available information." },
];

const SERVICE_STEPS = [
  { title: "We contact you", text: "We call the mobile number you provide to understand your property and priorities." },
  { title: "We agree the scope", text: "Together we confirm the records, period and departments to be reviewed." },
  { title: "You decide", text: "You choose whether to go ahead once you know what the work involves." },
];

type Props = { title?: string; intro?: string; service?: EnquiryService; headingLevel?: 1 | 2 };

export function Snapshot({
  title = "Discover what your hotel could earn.",
  intro = "The revenue snapshot is free. Share a few details and we will contact you to arrange the review.",
  service = "free-revenue-snapshot",
  headingLevel = 2,
}: Props) {
  const Heading = headingLevel === 1 ? "h1" : "h2";
  return (
    <section id="snapshot" className={`section on-lime ${s.snapshot}`} data-hides-bar>
      <div className={`wrap ${s.grid}`}>
        <div className={s.head}>
          <Heading className={s.big}>{title}</Heading>
          <p>{intro}</p>
        </div>
        <SnapshotForm initialService={service} headingLevel={headingLevel === 1 ? 2 : 3} />
        <ul className={s.list}>
          {(service === "free-revenue-snapshot" ? SNAPSHOT_STEPS : SERVICE_STEPS).map((item) => (
            <li key={item.title}>
              <strong>{item.title}</strong>
              <span className="muted">{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
