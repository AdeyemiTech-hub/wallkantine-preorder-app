import { motion } from "motion/react";
import { WEEK, SLOTS } from "../data/menu";

/** Staff view: how much to cook, based on today's pre-orders. */
export function Kitchen({ dayIdx, extra }: { dayIdx: number; extra: Record<string, number> }) {
  const day = WEEK[dayIdx];
  const rows = day.dishes.map((d) => ({ d, n: d.ordered + (extra[d.id] ?? 0) }));
  const total = rows.reduce((s, r) => s + r.n, 0);
  const load = [40, 72, 100, 80, 55, 30, 18];

  return (
    <div className="screen screen--kitchen">
      <header className="top">
        <div className="brand">Küche<small>{["Montag", "Dienstag", "Mittwoch", "Donnerstag"][dayIdx]}, {day.date}. Januar</small></div>
        <div className="avatar avatar--k">K</div>
      </header>
      <h1 className="title title--sm">Heute kochen</h1>
      <div className="kpis">
        <div>Vorbestellt<motion.b key={total} initial={{ scale: 1.25, color: "#D2492A" }} animate={{ scale: 1, color: "#1D2A21" }}>{total}</motion.b></div>
        <div className="kpi--good">Weniger Abfall<b>−23%</b></div>
      </div>
      {rows.map(({ d, n }, i) => {
        const pct = Math.min(100, (n / d.planned) * 100);
        return (
          <div key={d.id} className={"krow" + (pct >= 85 ? " krow--hot" : "")}>
            <img src={d.img} alt="" />
            <div className="krow__m">
              <div className="krow__n"><span>{d.name}</span><span>{n} / {d.planned}</span></div>
              <div className="meter__bar"><motion.i initial={{ width: 0 }} animate={{ width: pct + "%" }} transition={{ delay: 0.1 + i * 0.06, type: "spring", stiffness: 90, damping: 18 }} /></div>
            </div>
          </div>
        );
      })}
      <div className="hist">
        <div className="hist__t">Abholungen pro Zeitfenster</div>
        <div className="hist__bars">
          {load.map((h, i) => (
            <motion.i key={i} className={h === 100 ? "pk" : ""} initial={{ height: 0 }} animate={{ height: h + "%" }} transition={{ delay: 0.3 + i * 0.05, type: "spring", stiffness: 120, damping: 16 }} />
          ))}
        </div>
        <div className="hist__ax"><span>{SLOTS[0]}</span><span>{SLOTS[2]}</span><span>{SLOTS[4]}</span><span>{SLOTS[6]}</span></div>
      </div>
    </div>
  );
}
