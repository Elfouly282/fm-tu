import { motion } from "framer-motion";

const rightLogo = "/Images/tanta-univ.png";
const leftLogo = "/Images/logo-modified.png";
const bgMark = "/Images/1111.png";

export default function Hero() {
  return (
    <section
      dir="rtl"
      className="relative min-h-screen overflow-hidden"
      style={{ background: "linear-gradient(165deg, #001a38 0%, #002855 42%, #001428 100%)" }}
    >
      {/* Atmosphere */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 90% 55% at 50% -10%, rgba(181,148,16,0.22), transparent 50%), radial-gradient(ellipse 55% 45% at 0% 100%, rgba(0,25,55,0.95), transparent), radial-gradient(ellipse 45% 40% at 100% 85%, rgba(181,148,16,0.07), transparent)",
        }}
      />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.55) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.55) 1px, transparent 1px)",
          backgroundSize: "68px 68px",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 45%, black, transparent)",
        }}
      />

      {/* Background building — soft / faded */}
      <motion.img
        src={bgMark}
        alt=""
        aria-hidden
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 0.11, scale: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute left-1/2 top-[48%] w-[min(95vw,980px)] -translate-x-1/2 -translate-y-1/2 object-contain select-none"
        style={{
          filter: "blur(1px) brightness(1.1) contrast(0.95)",
          mixBlendMode: "screen",
        }}
      />

      {/* Top gold hairline */}
      <div className="absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-l from-transparent via-[#B59410]/65 to-transparent" />

      {/* Logos — aligned row */}
      <div dir="ltr" className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-2 pt-4 sm:px-3 sm:pt-5 md:px-4 md:pt-6">
        <motion.img
          src={leftLogo}
          alt="كلية الطب — جامعة طنطا"
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="h-16 w-16 object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.35)] sm:h-20 sm:w-20 md:h-28 md:w-28 lg:h-32 lg:w-32"
        />

        <motion.img
          src={rightLogo}
          alt="جامعة طنطا"
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="h-16 w-16 object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.35)] sm:h-20 sm:w-20 md:h-28 md:w-28 lg:h-32 lg:w-32"
        />
      </div>

      {/* Center title */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-6 py-28 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl text-center"
        >
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.6em" }}
            animate={{ opacity: 1, letterSpacing: "0.4em" }}
            transition={{ duration: 1.1, delay: 0.45 }}
            className="mb-5 text-[10px] font-semibold uppercase text-[#B59410] sm:mb-6 sm:text-xs"
            style={{ fontFamily: '"Cairo", sans-serif' }}
          >
            TANTA UNIVERSITY · FACULTY OF MEDICINE
          </motion.p>

          <h1
            className="text-balance text-[1.65rem] font-bold leading-[1.65] text-white sm:text-3xl md:text-4xl lg:text-[2.85rem] lg:leading-[1.55]"
            style={{
              fontFamily: '"Cairo", sans-serif',
              textShadow: "0 2px 40px rgba(0,0,0,0.35)",
            }}
          >
            الموقع الرسمي لمؤتمرات
            <br />
            <span className="text-[#B59410]">كلية الطب</span> بجامعة طنطا
          </h1>

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.75, delay: 0.85 }}
            className="mx-auto mt-8 h-[2px] w-28 origin-center rounded-full bg-gradient-to-l from-transparent via-[#B59410] to-transparent sm:mt-10 sm:w-40"
          />
        </motion.div>
      </div>

      {/* Powered by Wahaj */}
      <motion.a
        href="https://wahaj.marketing/"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1.1 }}
        className="group absolute inset-x-0 bottom-5 z-30 flex flex-col items-center gap-2 sm:bottom-7"
        dir="ltr"
      >
        <span className="h-px w-10 bg-gradient-to-l from-transparent via-[#B59410]/50 to-transparent transition-all duration-500 group-hover:w-16 group-hover:via-[#B59410]" />
        <span
          className="flex items-center gap-2 text-[10px] tracking-[0.28em] text-white/40 transition-colors duration-300 group-hover:text-white/70 sm:text-[11px]"
          style={{ fontFamily: '"Cairo", sans-serif' }}
        >
          <span className="font-normal uppercase">Powered by</span>
          <span className="font-bold tracking-[0.35em] text-[#B59410] transition-colors duration-300 group-hover:text-[#d4b01a]">
            WAHAJ
          </span>
        </span>
      </motion.a>

      {/* Bottom gold hairline */}
      <div className="absolute inset-x-0 bottom-0 z-20 h-px bg-gradient-to-l from-transparent via-[#B59410]/45 to-transparent" />
    </section>
  );
}
