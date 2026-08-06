import { motion } from "framer-motion";
import { BookOpen, Download, ExternalLink } from "lucide-react";
import PageShell from "../Components/Layout/PageShell";
import scientificBookPdf from "../pdfs/_FMTU41_Updated_Medical_Guidelines_Scientific Book.pdf";

const BOOK_TITLE = "Scientific Book of confrence 41";
const DOWNLOAD_NAME = "Scientific-Book-of-Conference-41.pdf";

export default function ScientificBook() {
  return (
    <PageShell eyebrow="FMTU 41 · SCIENTIFIC BOOK" contentClassName="items-center">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="mb-6 text-center sm:mb-8"
      >
        <div className="mb-3 flex justify-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#B59410]/40 bg-[#B59410]/10 text-[#B59410]">
            <BookOpen className="h-5 w-5" strokeWidth={1.75} />
          </div>
        </div>
        <h1
          className="text-balance text-2xl font-bold text-white sm:text-3xl md:text-4xl"
          style={{
            fontFamily: '"Cairo", sans-serif',
            textShadow: "0 2px 40px rgba(0,0,0,0.35)",
          }}
        >
          {BOOK_TITLE}
        </h1>
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.55 }}
          className="mx-auto mt-5 h-[2px] w-24 origin-center rounded-full bg-gradient-to-l from-transparent via-[#B59410] to-transparent sm:w-32"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-5xl"
        dir="ltr"
      >
        <div
          className="relative overflow-hidden rounded-2xl p-[1.5px]"
          style={{
            background:
              "linear-gradient(145deg, rgba(181,148,16,0.95) 0%, rgba(232,195,58,0.55) 28%, rgba(181,148,16,0.2) 52%, rgba(232,195,58,0.7) 78%, rgba(181,148,16,0.9) 100%)",
            boxShadow:
              "0 0 0 1px rgba(181,148,16,0.25), 0 18px 48px rgba(0,0,0,0.45), 0 0 60px rgba(181,148,16,0.12)",
          }}
        >
          <div
            className="relative overflow-hidden rounded-[14px] p-3 sm:p-4 md:p-5"
            style={{
              background: "linear-gradient(185deg, #002a4f 0%, #001a38 48%, #00101f 100%)",
            }}
          >
            <div className="pointer-events-none absolute inset-2 z-10 rounded-xl border border-[#B59410]/30" />
            <div className="pointer-events-none absolute inset-3.5 z-10 rounded-lg border border-[#B59410]/12" />

            <div className="relative z-20">
              <div className="mb-3 flex flex-col gap-3 sm:mb-4 sm:flex-row sm:items-center sm:justify-between">
                <p
                  className="text-[11px] font-semibold tracking-[0.22em] text-[#B59410]/85 sm:text-xs"
                  style={{ fontFamily: '"Cairo", sans-serif' }}
                >
                  Updated Medical Guidelines
                </p>

                <div className="flex flex-wrap gap-2">
                  <a
                    href={scientificBookPdf}
                    download={DOWNLOAD_NAME}
                    className="group inline-flex items-center justify-center gap-2 rounded-xl border border-[#B59410]/60 bg-[#B59410]/15 px-4 py-2.5 text-sm font-semibold text-[#e8c33a] transition-all duration-300 hover:border-[#B59410] hover:bg-[#B59410]/25 hover:text-[#f0d45a]"
                    style={{ fontFamily: '"Cairo", sans-serif' }}
                  >
                    <Download
                      className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5"
                      strokeWidth={1.85}
                    />
                    Download
                  </a>
                  <a
                    href={scientificBookPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-white/75 transition-all duration-300 hover:border-[#B59410]/40 hover:bg-white/[0.07] hover:text-white"
                    style={{ fontFamily: '"Cairo", sans-serif' }}
                  >
                    <ExternalLink className="h-4 w-4" strokeWidth={1.85} />
                    Open
                  </a>
                </div>
              </div>

              <div
                className="overflow-hidden rounded-xl border border-[#B59410]/40 bg-[#000c18]/70"
                style={{
                  boxShadow: "inset 0 0 0 1px rgba(181,148,16,0.12), 0 8px 24px rgba(0,0,0,0.35)",
                }}
              >
                <iframe
                  title={BOOK_TITLE}
                  src={`${scientificBookPdf}#view=FitH`}
                  className="h-[58vh] w-full bg-[#000c18] sm:h-[62vh] md:h-[66vh]"
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </PageShell>
  );
}
