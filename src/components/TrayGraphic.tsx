import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Dish, Slot } from "../data/menu";

export type Tray = Partial<Record<Slot, Dish>>;

/** Compartment geometry in % of the tray, matching a real canteen tray. */
const AREA: Record<Slot, { l: number; t: number; w: number; h: number; img: number }> = {
  main: { l: 4.5, t: 6, w: 54, h: 88, img: 100 },
  side: { l: 61.5, t: 6, w: 34, h: 41, img: 104 },
  dessert: { l: 61.5, t: 51, w: 34, h: 43, img: 82 },
};

type Props = { tray: Tray; onRemove?: (slot: Slot) => void; compact?: boolean };

export function TrayGraphic({ tray, onRemove, compact }: Props) {
  const reduce = useReducedMotion();
  return (
    <div className={"tray" + (compact ? " tray--compact" : "")} aria-label="Tablett">
      {(Object.keys(AREA) as Slot[]).map((slot) => {
        const a = AREA[slot];
        const d = tray[slot];
        return (
          <div key={slot} className="tray__cell" style={{ left: a.l + "%", top: a.t + "%", width: a.w + "%", height: a.h + "%" }}>
            {!d && !compact && <span className="tray__hint">{slot === "main" ? "Hauptgericht" : slot === "side" ? "Suppe" : "Dessert"}</span>}
            <AnimatePresence>
              {d && (
                <motion.button
                  key={d.id}
                  type="button"
                  className="tray__dish"
                  style={{ width: a.img + "%" }}
                  onClick={() => onRemove?.(slot)}
                  aria-label={`${d.name} entfernen`}
                  disabled={!onRemove}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: -220, scale: 1.25, rotate: -18 }}
                  animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.6, y: 30 }}
                  transition={{ type: "spring", stiffness: 170, damping: 16 }}
                >
                  <img src={d.img} alt="" draggable={false} />
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
