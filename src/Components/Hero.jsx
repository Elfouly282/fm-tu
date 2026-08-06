import { motion } from "framer-motion";
import PageShell from "./Layout/PageShell";
import TimelineProgram from "./TimelineProgram";

export default function Hero() {
  return (
    <PageShell eyebrow={null} contentClassName="items-center pb-36">
      {/* Compact brand header */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="mb-10 w-full max-w-4xl text-center sm:mb-14"
      >
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.55em" }}
          animate={{ opacity: 1, letterSpacing: "0.35em" }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-4 text-[10px] font-semibold uppercase text-[#B59410] sm:mb-5 sm:text-xs"
          style={{ fontFamily: '"Cairo", sans-serif' }}
        >
          TANTA UNIVERSITY · FACULTY OF MEDICINE
        </motion.p>

        <h1
          className="text-balance text-[1.55rem] font-bold leading-[1.6] text-white sm:text-3xl md:text-4xl lg:text-[2.65rem] lg:leading-[1.5]"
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
          transition={{ duration: 0.75, delay: 0.55 }}
          className="mx-auto mt-6 h-[2px] w-24 origin-center rounded-full bg-gradient-to-l from-transparent via-[#B59410] to-transparent sm:mt-7 sm:w-36"
        />

        <motion.a
          href="#program"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.75 }}
          className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#B59410]/50 bg-[#B59410]/15 px-5 py-2.5 text-xs font-bold text-[#e8c33a] transition-all duration-300 hover:border-[#B59410] hover:bg-[#B59410]/25 hover:text-[#f0d45a] sm:mt-8 sm:text-sm"
          style={{ fontFamily: '"Cairo", sans-serif' }}
        >
          استعرض البرنامج العلمي
          <span aria-hidden className="text-[#B59410]">↓</span>
        </motion.a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto flex w-full justify-center"
      >
        <TimelineProgram />
      </motion.div>
    </PageShell>
  );
}
