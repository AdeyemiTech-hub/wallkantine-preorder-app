import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChefHat, User } from "lucide-react";
import { eur, type Dish, type Slot } from "./data/menu";
import { TrayGraphic, type Tray } from "./components/TrayGraphic";
import { Today } from "./screens/Today";
import { TrayScreen } from "./screens/TrayScreen";
import { Ticket } from "./screens/Ticket";
import { Kitchen } from "./screens/Kitchen";

type Screen = "today" | "tray" | "ticket";
type Mode = "guest" | "kitchen";

const slide = {
  initial: { x: "100%", opacity: 0.6 },
  animate: { x: 0, opacity: 1 },
  exit: { x: "-30%", opacity: 0 },
  transition: { type: "spring" as const, stiffness: 260, damping: 30 },
};

export default function App() {
  const [mode, setMode] = useState<Mode>("guest");
  const [screen, setScreen] = useState<Screen>("today");
  const [dayIdx, setDayIdx] = useState(0);
  const [tray, setTray] = useState<Tray>({});
  const [slot, setSlot] = useState("12:15");
  const [busy, setBusy] = useState(false);
  const [ticket, setTicket] = useState<{ code: string; slot: string; items: Dish[] } | null>(null);
  const [extra, setExtra] = useState<Record<string, number>>({});
  const [saved, setSaved] = useState(137);
  const [bump, setBump] = useState(0);

  const items = (["main", "side", "dessert"] as Slot[]).flatMap((s) => (tray[s] ? [tray[s]!] : []));
  const total = items.reduce((s, d) => s + d.price, 0);

  const add = (d: Dish) => {
    setTray((t) => ({ ...t, [d.slot]: t[d.slot]?.id === d.id ? undefined : d }));
    setBump((b) => b + 1);
  };
  const remove = (s: Slot) => setTray((t) => ({ ...t, [s]: undefined }));
  const changeDay = (i: number) => { setDayIdx(i); setTray({}); };

  const reserve = () => {
    setBusy(true);
    setTimeout(() => {
      setExtra((e) => {
        const n = { ...e };
        items.forEach((d) => (n[d.id] = (n[d.id] ?? 0) + 1));
        return n;
      });
      setTicket({ code: String(200 + Math.floor(Math.random() * 700)), slot, items });
      setSaved((s) => s + 1);
      setTray({});
      setBusy(false);
      setScreen("ticket");
    }, 900);
  };

  // ?film renders the bare phone screen at 390×844 for recording the showcase video.
  const film = typeof location !== "undefined" && location.search.includes("film");

  return (
    <div className={"stage" + (film ? " stage--film" : "")}>
      <aside className="stage__info">
        <div className="stage__brand">Wallkantine</div>
        <p>Mittagessen vorbestellen, bevor es ausverkauft ist. Die Küche sieht live, wie viel sie kochen muss.</p>
        <div className="mode" role="tablist" aria-label="Ansicht">
          <button className={mode === "guest" ? "on" : ""} onClick={() => setMode("guest")}><User size={15} /> Gast</button>
          <button className={mode === "kitchen" ? "on" : ""} onClick={() => setMode("kitchen")}><ChefHat size={15} /> Küche</button>
        </div>
        <small>Prototyp von Aetherbyte. Bilder sind Beispielbilder.</small>
      </aside>

      <div className="phone">
        <div className="phone__screen">
          <div className={"status" + (mode === "guest" && screen === "ticket" ? " status--dark" : "")}><span>11:42</span><i /><span>5G</span></div>
          {!(mode === "guest" && screen === "ticket") && <button className="mode-fab" onClick={() => setMode(mode === "guest" ? "kitchen" : "guest")} aria-label="Ansicht wechseln">
            {mode === "guest" ? <ChefHat size={16} /> : <User size={16} />}
          </button>}

          <AnimatePresence mode="popLayout" initial={false}>
            {mode === "kitchen" ? (
              <motion.div key="kitchen" className="layer" {...slide}><Kitchen dayIdx={dayIdx} extra={extra} /></motion.div>
            ) : screen === "today" ? (
              <motion.div key="today" className="layer" {...slide}><Today dayIdx={dayIdx} setDay={changeDay} tray={tray} add={add} /></motion.div>
            ) : screen === "tray" ? (
              <motion.div key="tray" className="layer" {...slide}>
                <TrayScreen tray={tray} remove={remove} slot={slot} setSlot={setSlot} back={() => setScreen("today")} reserve={reserve} busy={busy} />
              </motion.div>
            ) : (
              <motion.div key="ticket" className="layer layer--dark" {...slide}>
                {ticket && <Ticket {...ticket} saved={saved} done={() => setScreen("today")} />}
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {mode === "guest" && screen === "today" && items.length > 0 && (
              <motion.button key="dock" className="dock" onClick={() => setScreen("tray")}
                initial={{ y: 120 }} animate={{ y: 0 }} exit={{ y: 120 }} transition={{ type: "spring", stiffness: 300, damping: 28 }}>
                <motion.span key={bump} className="dock__tray" initial={{ scale: 1.18 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 400, damping: 12 }}>
                  <TrayGraphic tray={tray} compact />
                </motion.span>
                <span className="dock__txt">{items.length} auf dem Tablett<b>{eur(total)}</b></span>
                <span className="dock__go">Tablett</span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
