import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, Layers, MapPin, Search } from "lucide-react";
import {
  DAYS,
  clusterEvents,
  formatEventTime,
  formatTime,
  matchesQuery,
} from "../data/fmtu41Timeline";

function EventCard({ ev, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, x: 18 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.4) }}
      className="group relative overflow-hidden rounded-2xl border border-[#B59410]/25 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-4 shadow-[0_12px_40px_rgba(0,0,0,0.25)] transition-all duration-300 hover:border-[#B59410]/55 hover:from-white/[0.11] hover:shadow-[0_16px_48px_rgba(181,148,16,0.12)] sm:p-5"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-[#B59410]/50 to-transparent opacity-70" />

      <div className="inline-flex items-center gap-2 rounded-lg border border-[#B59410]/30 bg-[#B59410]/12 px-2.5 py-1 text-[11px] font-bold text-[#e8c33a] sm:text-xs">
        <Clock className="h-3.5 w-3.5 shrink-0" strokeWidth={2.25} />
        <span className="tabular-nums">{formatEventTime(ev)}</span>
      </div>

      <h3
        className="mt-3 text-[15px] font-extrabold leading-snug text-white sm:text-base"
        style={{ fontFamily: '"Cairo", sans-serif' }}
      >
        {ev.dept}
      </h3>

      <p className="mt-2 text-[13px] font-medium leading-relaxed text-[#d4b01a]/90 sm:text-sm">
        {ev.session}
      </p>

      <div className="mt-3 flex items-start gap-2 border-t border-white/10 pt-3 text-xs text-white/55 sm:text-[13px]">
        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B59410]" strokeWidth={2} />
        <span className="leading-relaxed">{ev.venue}</span>
      </div>

      {ev.note ? (
        <p className="mt-3 rounded-xl border border-[#B59410]/25 bg-[#B59410]/10 px-3 py-2.5 text-[11px] leading-relaxed text-[#f0d45a] sm:text-xs">
          {ev.note}
        </p>
      ) : null}
    </motion.article>
  );
}

function ClusterBlock({ cluster, query }) {
  const items = cluster.items.filter((ev) => matchesQuery(ev, query));
  if (!items.length) return null;

  const solo = items.length === 1;

  return (
    <div className="relative pr-2 sm:pr-4">
      <span className="absolute -right-[1.35rem] top-5 z-10 h-3.5 w-3.5 rounded-full border-2 border-[#001a38] bg-[#B59410] shadow-[0_0_0_4px_rgba(181,148,16,0.25)] sm:-right-[1.6rem] sm:top-6 sm:h-4 sm:w-4" />

      <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#001a38]/55 shadow-[0_20px_50px_rgba(0,0,0,0.35)] backdrop-blur-md">
        <div
          className={`flex flex-wrap items-center justify-center gap-3 px-4 py-3.5 sm:px-5 ${
            solo
              ? "bg-gradient-to-l from-white/[0.06] to-transparent"
              : "bg-gradient-to-l from-[#B59410]/22 via-[#B59410]/10 to-transparent"
          }`}
        >
          <span className="rounded-full bg-[#B59410] px-3.5 py-1.5 text-[11px] font-extrabold tabular-nums text-[#001428] sm:text-xs">
            {formatTime(cluster.s)} – {formatTime(cluster.e)}
          </span>
          {!solo ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B59410]/35 bg-[#B59410]/10 px-3 py-1 text-[11px] font-semibold text-[#e8c33a] sm:text-xs">
              <Layers className="h-3.5 w-3.5" strokeWidth={2} />
              فعاليات متوازية · {items.length}
            </span>
          ) : null}
        </div>

        <div
          className={`grid gap-3 p-3 sm:gap-4 sm:p-4 ${
            items.length > 1 ? "sm:grid-cols-2 xl:grid-cols-3" : "grid-cols-1"
          }`}
        >
          {items.map((ev, index) => (
            <EventCard key={`${ev.dept}-${ev.session}-${ev.start}`} ev={ev} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function TimelineProgram() {
  const [activeDay, setActiveDay] = useState(DAYS[0].key);
  const [query, setQuery] = useState("");

  const current = DAYS.find((day) => day.key === activeDay) ?? DAYS[0];

  const { clusters, untimed } = useMemo(() => clusterEvents(current.events), [current]);

  const filteredUntimed = useMemo(
    () => untimed.filter((ev) => matchesQuery(ev, query)),
    [untimed, query],
  );

  const visibleClusterCount = useMemo(
    () => clusters.filter((cl) => cl.items.some((ev) => matchesQuery(ev, query))).length,
    [clusters, query],
  );

  const visibleCount = useMemo(() => {
    const inClusters = clusters.reduce(
      (sum, cl) => sum + cl.items.filter((ev) => matchesQuery(ev, query)).length,
      0,
    );
    return inClusters + filteredUntimed.length;
  }, [clusters, filteredUntimed, query]);

  return (
    <div id="program" className="mx-auto w-full max-w-5xl scroll-mt-8">
      {/* Section header */}
      <div className="mb-7 text-center sm:mb-9">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#B59410]/40 bg-[#B59410]/12 px-4 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#B59410]" />
          <span
            className="text-[11px] font-bold tracking-[0.18em] text-[#e8c33a] sm:text-xs"
            style={{ fontFamily: '"Cairo", sans-serif' }}
          >
            FMTU 41 · SCIENTIFIC PROGRAM
          </span>
        </div>

        <h2
          className="text-balance text-2xl font-extrabold text-white sm:text-3xl md:text-[2.4rem]"
          style={{ fontFamily: '"Cairo", sans-serif', textShadow: "0 2px 40px rgba(0,0,0,0.35)" }}
        >
          البرنامج العلمي <span className="text-[#B59410]">الزمني</span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-white/60 sm:text-[15px]">
          جدول فعاليات المؤتمر الحادي والأربعين — الأقسام والسيشنز والورش موزّعة على الأيام مع توضيح
          الفعاليات المتوازية
        </p>
        <div className="mx-auto mt-5 h-[2px] w-28 rounded-full bg-gradient-to-l from-transparent via-[#B59410] to-transparent" />
      </div>

      {/* Day tabs — sticky for visibility */}
      <div className="sticky top-2 z-20 -mx-1 mb-5 rounded-2xl border border-[#B59410]/25 bg-[#001428]/85 p-2 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:mb-6 sm:p-2.5">
        <div className="flex gap-2 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {DAYS.map((day) => {
            const active = activeDay === day.key;
            return (
              <button
                key={day.key}
                type="button"
                onClick={() => {
                  setActiveDay(day.key);
                  setQuery("");
                }}
                className={`min-w-[9.5rem] flex-1 rounded-xl border px-3.5 py-3 text-center transition-all duration-300 sm:min-w-0 sm:px-4 ${
                  active
                    ? "border-[#B59410] bg-[#B59410] text-[#001428] shadow-[0_8px_24px_rgba(181,148,16,0.35)]"
                    : "border-white/10 bg-white/[0.03] text-white/65 hover:border-[#B59410]/40 hover:bg-white/[0.06] hover:text-white"
                }`}
                style={{ fontFamily: '"Cairo", sans-serif' }}
              >
                <span className="block text-xs font-extrabold sm:text-sm">{day.label}</span>
                <span
                  className={`mt-1 block text-[10px] font-medium sm:text-[11px] ${
                    active ? "text-[#001428]/70" : "text-white/35"
                  }`}
                >
                  {day.dateLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Search bar */}
      <div className="mx-auto mb-7 flex w-full max-w-2xl flex-col items-center gap-3 sm:mb-8 sm:flex-row sm:justify-center">
        <div className="relative w-full flex-1">
          <Search
            className="pointer-events-none absolute right-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[#B59410]"
            strokeWidth={2}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث باسم القسم، السيشن، أو القاعة…"
            className="w-full rounded-2xl border border-[#B59410]/25 bg-white/[0.06] py-3.5 pr-12 pl-4 text-center text-sm text-white outline-none transition-all placeholder:text-white/35 focus:border-[#B59410]/60 focus:bg-white/[0.09] focus:shadow-[0_0_0_3px_rgba(181,148,16,0.15)] sm:text-right"
            style={{ fontFamily: '"Cairo", sans-serif' }}
          />
        </div>
        <div
          className="shrink-0 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-center text-xs text-white/55 sm:text-sm"
          style={{ fontFamily: '"Cairo", sans-serif' }}
        >
          <span className="font-bold text-[#e8c33a]">{visibleCount}</span>
          {" "}فعالية
          {query ? ` من ${current.events.length}` : ""}
        </div>
      </div>

      {/* Day title */}
      <div className="mb-6 border-b border-[#B59410]/30 pb-4 text-center">
        <h3
          className="text-xl font-extrabold text-white sm:text-2xl"
          style={{ fontFamily: '"Cairo", sans-serif' }}
        >
          {current.label}
        </h3>
        <p className="mt-1 text-xs text-[#B59410] sm:text-sm">
          {current.en} — {current.dateLabel}
        </p>
      </div>

      {/* Timeline rail */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeDay + query}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto flex w-full max-w-4xl flex-col gap-5 border-r-2 border-[#B59410]/35 pr-6 sm:gap-6 sm:pr-8"
        >
          {visibleClusterCount === 0 && filteredUntimed.length === 0 ? (
            <p
              className="py-16 text-center text-sm text-white/40"
              style={{ fontFamily: '"Cairo", sans-serif' }}
            >
              لا توجد نتائج مطابقة
            </p>
          ) : null}

          {clusters.map((cluster) => (
            <ClusterBlock
              key={`${cluster.s}-${cluster.e}-${cluster.items.length}`}
              cluster={cluster}
              query={query}
            />
          ))}

          {filteredUntimed.length > 0 ? (
            <div className="relative pr-2 pt-2 sm:pr-4">
              <span className="absolute -right-[1.35rem] top-7 z-10 h-3.5 w-3.5 rounded-full border-2 border-[#001a38] bg-[#B59410]/70 shadow-[0_0_0_4px_rgba(181,148,16,0.15)] sm:-right-[1.6rem] sm:h-4 sm:w-4" />
              <h4
                className="mb-4 text-center text-sm font-bold text-white/55 sm:text-base"
                style={{ fontFamily: '"Cairo", sans-serif' }}
              >
                <span className="text-[#B59410]">◆</span> فعاليات بدون وقت محدد
              </h4>
              <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
                {filteredUntimed.map((ev, index) => (
                  <EventCard key={`${ev.dept}-${ev.session}-untimed`} ev={ev} index={index} />
                ))}
              </div>
            </div>
          ) : null}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
