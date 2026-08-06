import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Home, Menu, X } from "lucide-react";

const navItems = [
  { to: "/", label: "الرئيسية", icon: Home, end: true },
  { to: "/scientific-book", label: "Scientific Book of confrence 41", icon: BookOpen },
];

export default function SideMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="فتح القائمة"
        aria-expanded={open}
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#B59410]/40 bg-white/[0.04] text-[#B59410] shadow-[0_8px_24px_rgba(0,0,0,0.35)] backdrop-blur-sm transition-colors duration-300 hover:border-[#B59410] hover:bg-white/[0.08] sm:h-12 sm:w-12"
      >
        <Menu className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.75} />
      </motion.button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-[#00101f]/70 backdrop-blur-sm"
            />

            <motion.aside
              key="drawer"
              dir="rtl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 z-50 flex w-[82vw] max-w-xs flex-col border-l border-[#B59410]/25 sm:max-w-sm"
              style={{ background: "linear-gradient(190deg, #001a38 0%, #002855 55%, #001428 100%)" }}
            >
              <div className="flex items-center justify-between px-6 pt-6">
                <span
                  className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B59410]"
                  style={{ fontFamily: '"Cairo", sans-serif' }}
                >
                  القائمة
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="إغلاق القائمة"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/70 transition-colors duration-300 hover:border-[#B59410]/50 hover:text-[#B59410]"
                >
                  <X className="h-4.5 w-4.5" strokeWidth={1.75} />
                </button>
              </div>

              <div className="mt-4 h-px w-full bg-gradient-to-l from-transparent via-[#B59410]/40 to-transparent" />

              <nav className="mt-6 flex flex-col gap-1.5 px-4">
                {navItems.map(({ to, label, icon: Icon, end }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={end}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `group flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold transition-all duration-300 ${
                        isActive
                          ? "border border-[#B59410]/50 bg-[#B59410]/10 text-[#e8c33a]"
                          : "border border-transparent text-white/70 hover:border-[#B59410]/25 hover:bg-white/[0.04] hover:text-white"
                      }`
                    }
                    style={{ fontFamily: '"Cairo", sans-serif' }}
                  >
                    <Icon className="h-4.5 w-4.5 shrink-0" strokeWidth={1.75} />
                    <span className="leading-snug">{label}</span>
                  </NavLink>
                ))}
              </nav>

              <div className="mt-auto flex flex-col items-center gap-2 px-6 pb-8 pt-6" dir="ltr">
                <span className="h-px w-10 bg-gradient-to-l from-transparent via-[#B59410]/50 to-transparent" />
                <span
                  className="flex items-center gap-2 text-[10px] tracking-[0.28em] text-white/40"
                  style={{ fontFamily: '"Cairo", sans-serif' }}
                >
                  <span className="font-normal uppercase">Powered by</span>
                  <span className="font-bold tracking-[0.35em] text-[#B59410]">WAHAJ</span>
                </span>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
