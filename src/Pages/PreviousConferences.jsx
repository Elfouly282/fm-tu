import { motion } from "framer-motion";
import { Award, CalendarDays, Users } from "lucide-react";
import PageShell from "../Components/Layout/PageShell";

const editions = [
  {
    edition: "الدورة الأولى",
    year: "2022",
    title: "مستجدات الطب الباطني والتشخيص المبكر",
    description:
      "انطلقت الدورة الأولى بمشاركة نخبة من الأساتذة والباحثين لمناقشة أحدث المستجدات العلمية في مجالات التشخيص والعلاج.",
    stats: [
      { icon: Users, label: "٤٥٠+ مشارك" },
      { icon: Award, label: "٦٠ بحثًا علميًا" },
    ],
  },
  {
    edition: "الدورة الثانية",
    year: "2023",
    title: "الابتكار في الممارسة الإكلينيكية",
    description:
      "توسعت فعاليات الدورة الثانية لتشمل ورش عمل تطبيقية وجلسات حوارية موسعة بمشاركة خبراء من داخل مصر وخارجها.",
    stats: [
      { icon: Users, label: "٦٠٠+ مشارك" },
      { icon: Award, label: "٨٥ بحثًا علميًا" },
    ],
  },
  {
    edition: "الدورة الثالثة",
    year: "2024",
    title: "الذكاء الاصطناعي وتطبيقاته الطبية",
    description:
      "سلّطت الدورة الثالثة الضوء على التقنيات الحديثة ودورها في تطوير الرعاية الصحية، مع مشاركة واسعة من الباحثين الشباب.",
    stats: [
      { icon: Users, label: "٧٥٠+ مشارك" },
      { icon: Award, label: "١١٠ أبحاث علمية" },
    ],
  },
  {
    edition: "الدورة الرابعة",
    year: "2025",
    title: "الطب الوقائي وصحة المجتمع",
    description:
      "ناقشت الدورة الرابعة استراتيجيات الطب الوقائي وتعزيز صحة المجتمع، وشهدت أكبر عدد من الحضور والمشاركات البحثية حتى الآن.",
    stats: [
      { icon: Users, label: "٩٠٠+ مشارك" },
      { icon: Award, label: "١٤٠ بحثًا علميًا" },
    ],
  },
];

export default function PreviousConferences() {
  return (
    <PageShell eyebrow="PREVIOUS EDITIONS" contentClassName="items-center">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="text-center"
      >
        <h1
          className="text-balance text-2xl font-bold leading-relaxed text-white sm:text-3xl md:text-[2.35rem]"
          style={{ fontFamily: '"Cairo", sans-serif', textShadow: "0 2px 40px rgba(0,0,0,0.35)" }}
        >
          المؤتمرات <span className="text-[#B59410]">السابقة</span>
        </h1>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.55 }}
          className="mx-auto mt-6 h-[2px] w-24 origin-center rounded-full bg-gradient-to-l from-transparent via-[#B59410] to-transparent"
        />
      </motion.div>

      <div className="mt-10 grid w-full max-w-5xl grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2">
        {editions.map((item, index) => (
          <motion.article
            key={item.year}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm transition-colors duration-300 hover:border-[#B59410]/40 hover:bg-white/[0.05] sm:p-6"
          >
            <div
              className="pointer-events-none absolute -left-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: "radial-gradient(circle, rgba(181,148,16,0.25), transparent 70%)" }}
            />

            <div className="flex items-center justify-between">
              <span
                className="rounded-full border border-[#B59410]/40 bg-[#B59410]/10 px-3 py-1 text-[11px] font-semibold text-[#e8c33a]"
                style={{ fontFamily: '"Cairo", sans-serif' }}
              >
                {item.edition}
              </span>
              <span className="flex items-center gap-1.5 text-xs font-semibold text-white/50">
                <CalendarDays className="h-3.5 w-3.5 text-[#B59410]/70" strokeWidth={1.75} />
                {item.year}
              </span>
            </div>

            <h3
              className="mt-4 text-base font-bold text-white sm:text-lg"
              style={{ fontFamily: '"Cairo", sans-serif' }}
            >
              {item.title}
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-white/55">{item.description}</p>

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-4">
              {item.stats.map(({ icon: Icon, label }) => (
                <span key={label} className="flex items-center gap-1.5 text-xs font-medium text-white/60">
                  <Icon className="h-4 w-4 text-[#B59410]" strokeWidth={1.75} />
                  {label}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </PageShell>
  );
}
