import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { SLOTS, FULL, eur, type Slot } from "../data/menu";
import { TrayGraphic, type Tray } from "../components/TrayGraphic";

type Props = {
  tray: Tray;
  remove: (s: Slot) => void;
  slot: string;
  setSlot: (s: string) => void;
  back: () => void;
  reserve: () => void;
  busy: boolean;
};

export function TrayScreen({ tray, remove, slot, setSlot, back, reserve, busy }: Props) {
  const items = (["main", "side", "dessert"] as Slot[]).flatMap((s) => (tray[s] ? [tray[s]!] : []));
  const total = items.reduce((s, d) => s + d.price, 0);

  return (
    <div className="screen screen--tray">
      <header className="bar">
        <button className="round" onClick={back} aria-label="Zurück"><ArrowLeft size={18} /></button>
        <b>Dein Tablett</b>
      </header>

      <div className="tray-wrap">
        <TrayGraphic tray={tray} onRemove={remove} />
        <p className="tip">Tippe ein Gericht an, um es zu entfernen.</p>
      </div>

      <div className="label">Abholzeit wählen</div>
      <div className="slots" role="radiogroup">
        {SLOTS.map((s) => {
          const full = FULL.includes(s);
          return (
            <button key={s} role="radio" aria-checked={slot === s} disabled={full} className={"slot" + (slot === s ? " slot--on" : "") + (full ? " slot--full" : "")} onClick={() => setSlot(s)}>
              {slot === s && <motion.span layoutId="slot-pill" className="slot__pill" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
              {s}
            </button>
          );
        })}
      </div>

      <div className="sum">
        {items.length === 0 && <div className="sum__row sum__empty">Noch leer. Wähle ein Gericht aus dem Menü.</div>}
        {items.map((d) => (
          <motion.div layout key={d.id} className="sum__row" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <span>{d.name}</span><span>{eur(d.price)}</span>
          </motion.div>
        ))}
        <div className="sum__row sum__total"><span>Gesamt</span><b>{eur(total)}</b></div>
      </div>

      <button className="cta" disabled={!items.length || busy} onClick={reserve}>
        {busy ? "Wird reserviert …" : `Für ${slot} reservieren`}
      </button>
    </div>
  );
}
