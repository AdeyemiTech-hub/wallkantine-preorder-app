import { AnimatePresence, motion } from "motion/react";
import { Plus, Check, Leaf } from "lucide-react";
import { WEEK, eur, type Dish } from "../data/menu";
import { PortionMeter } from "../components/PortionMeter";
import type { Tray } from "../components/TrayGraphic";

type Props = {
  dayIdx: number;
  setDay: (i: number) => void;
  tray: Tray;
  add: (d: Dish) => void;
};

export function Today({ dayIdx, setDay, tray, add }: Props) {
  const day = WEEK[dayIdx];
  const mains = day.dishes.filter((d) => d.slot === "main");
  const extras = day.dishes.filter((d) => d.slot !== "main");
  // The hero is the dish closest to selling out – that's what people want to grab first.
  const hero = [...mains].sort((a, b) => b.ordered / b.planned - a.ordered / a.planned)[0];
  const rest = mains.filter((d) => d !== hero);
  const inTray = (d: Dish) => tray[d.slot]?.id === d.id;

  return (
    <div className="screen screen--today">
      <header className="top">
        <div className="brand">Wallkantine<small>Kreishaus Soest</small></div>
        <div className="avatar">JM</div>
      </header>
      <h1 className="title">Mahlzeit!<br />Was darf's heute sein?</h1>

      <div className="days" role="tablist">
        {WEEK.map((d, i) => (
          <button key={d.key} role="tab" aria-selected={i === dayIdx} className={"day" + (i === dayIdx ? " day--on" : "")} onClick={() => setDay(i)}>
            {i === dayIdx && <motion.span layoutId="day-pill" className="day__pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
            <b>{d.date}</b>{d.short}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={day.key} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.28 }}>
          <article className="hero">
            <motion.img key={hero.id} src={hero.img} alt={hero.name} className="hero__img"
              initial={{ rotate: -40, scale: 0.8, opacity: 0 }} animate={{ rotate: 0, scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 90, damping: 14 }} />
            {hero.veg && <span className="tag"><Leaf size={11} /> vegetarisch</span>}
            <h3>{hero.name}</h3>
            <p>{hero.note}</p>
            <div className="hero__price">{eur(hero.price)}</div>
            <button className={"fab" + (inTray(hero) ? " fab--in" : "")} onClick={() => add(hero)} aria-label={`${hero.name} aufs Tablett`}>
              {inTray(hero) ? <Check size={22} /> : <Plus size={24} />}
            </button>
            <PortionMeter dish={hero} />
          </article>

          <div className="list-head"><b>Außerdem heute</b><span>12:00 bis 13:30</span></div>
          {rest.map((d) => (
            <button key={d.id} className={"row" + (inTray(d) ? " row--in" : "")} onClick={() => add(d)}>
              <img src={d.img} alt="" />
              <span className="row__txt">{d.name}<small>{d.note}</small></span>
              <span className="row__price">{eur(d.price)}</span>
              <span className="row__add">{inTray(d) ? <Check size={16} /> : <Plus size={16} />}</span>
            </button>
          ))}

          <div className="list-head"><b>Dazu</b><span>Suppe und Dessert</span></div>
          <div className="extras">
            {extras.map((d) => (
              <button key={d.id} className={"extra" + (inTray(d) ? " extra--in" : "")} onClick={() => add(d)}>
                <img src={d.img} alt="" />
                <span>{d.name}</span>
                <b>{eur(d.price)}</b>
              </button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
