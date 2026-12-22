import s from "./Snapshot.module.css";
import { SnapshotForm } from "./SnapshotForm";

const RECEIVE = [
  { title: "A review of 90 days of OTA data", text: "Which channels bring bookings and what each one costs you." },
  { title: "A check of your past room rates", text: "Where rates stayed flat on dates that had demand." },
  { title: "Three places you are losing revenue", text: "Named clearly, with no obligation to work with us." },
];

export function Snapshot() {
  return (
    <section id="snapshot" className={`section on-lime ${s.snapshot}`}>
      <div className={`wrap ${s.grid}`}>
        <div>
          <h2 className={s.big} data-reveal>
            Discover what your hotel could earn.
          </h2>
          <p className="mt-6 max-w-[32em]" data-reveal>
            The 1-day revenue snapshot is free. Apply with a few details, and we will call to arrange the data our senior team needs.
          </p>
          <ul className={s.list} data-reveal>
            {RECEIVE.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong>
                <span className="muted">{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <SnapshotForm />
      </div>
    </section>
  );
}
