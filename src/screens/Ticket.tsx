import { motion } from "motion/react";
import { Check, Leaf } from "lucide-react";
import type { Dish } from "../data/menu";

type Props = { code: string; slot: string; items: Dish[]; saved: number; done: () => void };

export function Ticket({ code, slot, items, saved, done }: Props) {
  return (
    <div className="screen screen--ticket">
      <motion.div className="ok" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.1 }}>
        <Check size={30} />
      </motion.div>
      <h2>Reserviert!</h2>
      <p className="sub">Dein Essen wartet auf dich.</p>

      <motion.div className="ticket" initial={{ y: 60, opacity: 0, rotate: -3 }} animate={{ y: 0, opacity: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 120, damping: 15, delay: 0.2 }}>
        <div className="code">
          <small>ABHOLCODE</small>
          {code.split("").map((c, i) => (
            <motion.span key={i} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.45 + i * 0.08, type: "spring", stiffness: 300, damping: 20 }}>{c}</motion.span>
          ))}
        </div>
        <div className="when">
          <div>Abholung<b>{slot} Uhr</b></div>
          <div className="r">Ausgabe<b>Theke 1</b></div>
        </div>
        <div className="thumbs">{items.map((d) => <img key={d.id} src={d.img} alt={d.name} />)}</div>
      </motion.div>

      <motion.div className="saved" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
        <Leaf size={20} />
        <span><b>{saved}</b> Portionen weniger Abfall diese Woche, dank Vorbestellungen wie deiner.</span>
      </motion.div>

      <button className="cta cta--light" onClick={done}>Zurück zum Menü</button>
    </div>
  );
}
