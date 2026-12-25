import { motion } from "motion/react";
import { left, type Dish } from "../data/menu";

/** Live "portions left" bar. Turns tomato-red when a dish is nearly gone. */
export function PortionMeter({ dish, mine = 0 }: { dish: Dish; mine?: number }) {
  const rest = Math.max(0, left(dish) - mine);
  const pct = (rest / dish.planned) * 100;
  const low = pct <= 20;
  return (
    <div className={"meter" + (low ? " meter--low" : "")}>
      <div className="meter__label">
        <span>{rest === 0 ? "Ausverkauft" : low ? "Fast weg" : "Genug da"}</span>
        <span>
          noch <motion.b key={rest} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>{rest}</motion.b> von {dish.planned}
        </span>
      </div>
      <div className="meter__bar">
        <motion.i initial={false} animate={{ width: pct + "%" }} transition={{ type: "spring", stiffness: 120, damping: 20 }} />
      </div>
    </div>
  );
}
