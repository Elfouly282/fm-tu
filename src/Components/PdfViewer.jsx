import { useCallback, useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

export default function PdfViewer({ file, title }) {
  const containerRef = useRef(null);
  const [numPages, setNumPages] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);
  const [pageWidth, setPageWidth] = useState(720);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [loadProgress, setLoadProgress] = useState(0);

  const updateWidth = useCallback(() => {
    if (!containerRef.current) return;
    const next = Math.floor(containerRef.current.clientWidth);
    if (next > 0) setPageWidth(next);
  }, []);

  useEffect(() => {
    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [updateWidth]);

  const onDocumentLoadSuccess = ({ numPages: total }) => {
    setNumPages(total);
    setPageNumber(1);
    setLoading(false);
    setError(null);
  };

  const onDocumentLoadError = () => {
    setLoading(false);
    setError("تعذر عرض الملف داخل الصفحة. جرّب التحميل أو الفتح في تبويب جديد.");
  };

  const goPrev = () => setPageNumber((page) => Math.max(1, page - 1));
  const goNext = () => setPageNumber((page) => Math.min(numPages, page + 1));

  return (
    <div
      className="overflow-hidden rounded-xl border border-[#B59410]/40 bg-[#000c18]/70"
      style={{
        boxShadow: "inset 0 0 0 1px rgba(181,148,16,0.12), 0 8px 24px rgba(0,0,0,0.35)",
      }}
    >
      <div className="flex items-center justify-between gap-3 border-b border-[#B59410]/25 bg-[#001428]/85 px-3 py-2.5 sm:px-4">
        <span
          className="truncate text-[11px] tracking-wide text-white/50 sm:text-xs"
          style={{ fontFamily: '"Cairo", sans-serif' }}
        >
          {title}
        </span>

        {numPages > 0 ? (
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={goPrev}
              disabled={pageNumber <= 1}
              aria-label="Previous page"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-white/70 transition-colors hover:border-[#B59410]/40 hover:text-[#e8c33a] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.85} />
            </button>
            <span
              className="min-w-[4.5rem] text-center text-xs font-semibold text-[#e8c33a]"
              style={{ fontFamily: '"Cairo", sans-serif' }}
            >
              {pageNumber} / {numPages}
            </span>
            <button
              type="button"
              onClick={goNext}
              disabled={pageNumber >= numPages}
              aria-label="Next page"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-white/70 transition-colors hover:border-[#B59410]/40 hover:text-[#e8c33a] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.85} />
            </button>
          </div>
        ) : null}
      </div>

      <div
        ref={containerRef}
        className="relative flex min-h-[58vh] items-start justify-center overflow-auto bg-[#000c18] sm:min-h-[62vh] md:min-h-[66vh]"
      >
        {loading ? (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#000c18]/90 px-6 text-center">
            <Loader2 className="h-8 w-8 animate-spin text-[#B59410]" strokeWidth={1.75} />
            <p
              className="text-sm font-semibold text-white/80"
              style={{ fontFamily: '"Cairo", sans-serif' }}
            >
              جاري تحميل الكتاب العلمي...
            </p>
            {loadProgress > 0 ? (
              <div className="h-1.5 w-48 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[#B59410] transition-all duration-300"
                  style={{ width: `${Math.min(100, Math.round(loadProgress))}%` }}
                />
              </div>
            ) : null}
            <p className="text-xs text-white/40" style={{ fontFamily: '"Cairo", sans-serif' }}>
              الملف كبير نسبيًا، قد يستغرق لحظات
            </p>
          </div>
        ) : null}

        {error ? (
          <div className="flex min-h-[58vh] items-center justify-center px-6 text-center sm:min-h-[62vh]">
            <p className="max-w-md text-sm text-white/70" style={{ fontFamily: '"Cairo", sans-serif' }}>
              {error}
            </p>
          </div>
        ) : (
          <Document
            file={file}
            loading={null}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={onDocumentLoadError}
            onLoadProgress={({ loaded, total }) => {
              if (total > 0) setLoadProgress((loaded / total) * 100);
            }}
            className="flex w-full justify-center py-3"
          >
            <Page
              pageNumber={pageNumber}
              width={Math.max(280, pageWidth - 24)}
              renderAnnotationLayer
              renderTextLayer
              className="shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
            />
          </Document>
        )}
      </div>
    </div>
  );
}
