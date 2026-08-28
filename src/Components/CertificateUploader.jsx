import { useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import * as XLSX from "xlsx";
import {
  AlertTriangle,
  CheckCircle2,
  Clock3,
  FileSpreadsheet,
  Loader2,
  Mail,
  Send,
  Upload,
  XCircle,
} from "lucide-react";

const EMAIL_SUBJECT = "Certificate of Attendance — FMTU 41";

const EMAIL_MESSAGE = `Dear Dr.
Thank you for your valuable participation in the 41st Annual Conference of Tanta University Faculty of Medicine (Updated Medical Guidelines).

Please find attached your certificate of attendance.

Should you have any questions or require any adjustments to the certificate details, please feel free to reply to this email.

We look forward to welcoming you to our future events.`;

function formatDuration(ms) {
  if (ms == null || Number.isNaN(ms)) return "—";
  const totalSeconds = Math.max(0, Math.round(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (minutes === 0) return `${seconds}s`;
  return `${minutes}m ${seconds}s`;
}

/**
 * Read an .xlsx buffer and return [{name, email}]
 */
function parseExcel(arrayBuffer) {
  const workbook = XLSX.read(new Uint8Array(arrayBuffer), { type: "array" });
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  if (!sheet) return [];

  const rows = XLSX.utils.sheet_to_json(sheet, {
    header: 1,
    defval: "",
    blankrows: false,
  });

  return rows
    .map((row) => ({
      name: String(row[0] ?? "").trim(),
      email: String(row[1] ?? "").trim(),
    }))
    .filter(({ name, email }) => name && email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
}

export default function CertificateUploader() {
  const fileInputRef = useRef(null);
  const abortRef = useRef(null);

  const [file, setFile] = useState(null);
  const [sending, setSending] = useState(false);

  // progress
  const [current, setCurrent] = useState(0);
  const [total, setTotal] = useState(0);
  const [liveStudent, setLiveStudent] = useState(null);
  const [statusMsg, setStatusMsg] = useState("");

  // results
  const [successCount, setSuccessCount] = useState(0);
  const [failedEmails, setFailedEmails] = useState([]);
  const [elapsedMs, setElapsedMs] = useState(null);
  const [finished, setFinished] = useState(false);
  const [error, setError] = useState("");

  const progressPercent = useMemo(() => {
    if (!total) return sending ? 5 : 0;
    return Math.min(100, Math.round((current / total) * 100));
  }, [current, total, sending]);

  function resetState() {
    setCurrent(0);
    setTotal(0);
    setLiveStudent(null);
    setStatusMsg("");
    setSuccessCount(0);
    setFailedEmails([]);
    setElapsedMs(null);
    setFinished(false);
    setError("");
  }

  function onFileChange(e) {
    setFile(e.target.files?.[0] ?? null);
    resetState();
  }

  async function handleSend(e) {
    e.preventDefault();
    if (!file) {
      setError("Please upload an Excel (.xlsx) file.");
      return;
    }

    resetState();
    setSending(true);

    const controller = new AbortController();
    abortRef.current = controller;
    const startedAt = Date.now();

    try {
      // 1. Read Excel entirely on the client
      setStatusMsg("Reading Excel…");
      const arrayBuffer = await file.arrayBuffer();
      const students = parseExcel(arrayBuffer);

      if (students.length === 0) {
        setError("No valid students found in the Excel file.");
        return;
      }

      setTotal(students.length);

      let ok = 0;
      const failed = [];

      // 2. Send ONE request per student
      for (let i = 0; i < students.length; i++) {
        if (controller.signal.aborted) break;

        const student = students[i];
        setCurrent(i + 1);
        setLiveStudent(student);
        setStatusMsg(`Sending certificate ${i + 1}/${students.length}…`);

        const form = new FormData();
        form.append("name", student.name);
        form.append("email", student.email);

        try {
          const res = await fetch("/api/send-single-certificate", {
            method: "POST",
            body: form,
            signal: controller.signal,
          });

          if (!res.ok) {
            const payload = await res.json().catch(() => ({}));
            throw new Error(payload.error || `HTTP ${res.status}`);
          }

          ok += 1;
          setSuccessCount(ok);
        } catch (err) {
          if (err.name === "AbortError") break;
          failed.push({ name: student.name, email: student.email, reason: err.message });
          setFailedEmails([...failed]);
        }
      }

      setStatusMsg(controller.signal.aborted ? "Cancelled." : "Completed.");
      setFinished(true);
    } catch (err) {
      setError(err.message || "Something went wrong");
      setStatusMsg("Failed.");
    } finally {
      setElapsedMs(Date.now() - startedAt);
      setSending(false);
      abortRef.current = null;
    }
  }

  function handleCancel() {
    abortRef.current?.abort();
    setStatusMsg("Cancelling…");
  }

  const showResults = sending || finished || error;

  return (
    <div className="mx-auto w-full max-w-4xl" dir="ltr">
      <form onSubmit={handleSend} className="mx-auto w-full space-y-6">
        {/* Upload */}
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm sm:p-6">
          <label className="mb-3 block text-sm font-semibold text-[#e8c33a]">
            1. Upload Excel (.xlsx)
          </label>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={sending}
            className="group flex w-full flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-[#B59410]/35 bg-[#001a38]/40 px-4 py-10 transition-colors duration-300 hover:border-[#B59410]/70 hover:bg-[#001a38]/65 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#B59410]/40 bg-[#B59410]/10 text-[#B59410] transition-transform duration-300 group-hover:scale-105">
              <Upload className="h-5 w-5" strokeWidth={1.75} />
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-white">
                {file ? file.name : "Click to choose an Excel file"}
              </p>
              <p className="mt-1 text-xs text-white/45">
                No header · Column A: Name · Column B: Email
              </p>
            </div>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            className="hidden"
            onChange={onFileChange}
            disabled={sending}
          />
        </div>

        {/* Subject */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm sm:p-6">
          <label className="mb-3 block text-sm font-semibold text-[#e8c33a]">
            2. Email Subject
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B59410]/70" />
            <div className="w-full rounded-xl border border-white/10 bg-[#00101f]/50 py-3 pl-10 pr-4 text-sm text-white/80">
              {EMAIL_SUBJECT}
            </div>
          </div>
        </div>

        {/* Message */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm sm:p-6">
          <label className="mb-3 block text-sm font-semibold text-[#e8c33a]">
            3. Email Message
          </label>
          <div className="w-full whitespace-pre-wrap rounded-xl border border-white/10 bg-[#00101f]/50 px-4 py-3 text-sm leading-relaxed text-white/80">
            {EMAIL_MESSAGE}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <motion.button
            type="submit"
            disabled={sending}
            whileHover={sending ? undefined : { y: -2 }}
            whileTap={sending ? undefined : { scale: 0.98 }}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#B59410]/50 bg-[#B59410]/15 px-5 py-3.5 text-sm font-bold tracking-wide text-[#e8c33a] transition-colors duration-300 hover:bg-[#B59410]/25 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {sending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending Certificates…
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Send Certificates
              </>
            )}
          </motion.button>

          {sending && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={handleCancel}
              className="rounded-xl border border-red-400/40 bg-red-500/10 px-5 py-3.5 text-sm font-bold text-red-300 transition-colors hover:bg-red-500/20"
            >
              Cancel
            </motion.button>
          )}
        </div>
      </form>

      {/* Results */}
      <AnimatePresence>
        {showResults && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="mt-8 space-y-5"
          >
            {/* Progress */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm sm:p-6">
              <div className="mb-3 flex items-center justify-between gap-3">
                <h3 className="text-sm font-semibold text-[#e8c33a]">5. Progress</h3>
                <span className="text-xs font-semibold text-white/50">{progressPercent}%</span>
              </div>

              <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#8a6f0c] via-[#B59410] to-[#e8c33a]"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                />
              </div>

              {/* Live status */}
              <div className="mt-5">
                <h3 className="mb-2 text-sm font-semibold text-[#e8c33a]">6. Live Status</h3>
                <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#00101f]/45 px-4 py-3">
                  {sending ? (
                    <Loader2 className="mt-0.5 h-4 w-4 shrink-0 animate-spin text-[#B59410]" />
                  ) : finished && failedEmails.length === 0 ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  ) : finished && failedEmails.length > 0 ? (
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-yellow-400" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  )}
                  <div>
                    <p className="text-sm font-semibold text-white">{statusMsg}</p>
                    {liveStudent && (
                      <p className="mt-1 text-xs text-white/50">
                        {liveStudent.name} · {liveStudent.email}
                        {total > 0 ? ` · ${current}/${total}` : ""}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Error banner */}
            {error && (
              <div className="rounded-2xl border border-red-400/30 bg-red-500/10 px-5 py-4 text-sm text-red-200">
                {error}
              </div>
            )}

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: "Total Students", value: total || "—", icon: FileSpreadsheet },
                { label: "Successfully Sent", value: successCount, icon: CheckCircle2 },
                { label: "Failed", value: failedEmails.length, icon: XCircle },
                { label: "Processing Time", value: formatDuration(elapsedMs), icon: Clock3 },
              ].map(({ label, value, icon: Icon }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 backdrop-blur-sm"
                >
                  <div className="mb-2 flex items-center gap-2 text-[#B59410]">
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </div>
                  <p className="text-xl font-bold text-white">{value}</p>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-white/45">
                    {label}
                  </p>
                </div>
              ))}
            </div>

            {/* Final report */}
            {finished && (
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm sm:p-6">
                <h3 className="mb-4 text-sm font-semibold text-[#e8c33a]">7. Final Report</h3>

                <div className="mb-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                  {[
                    { label: "Total", value: total, className: "text-white" },
                    { label: "Success", value: successCount, className: "text-emerald-400" },
                    { label: "Failed", value: failedEmails.length, className: "text-red-300" },
                    { label: "Time", value: formatDuration(elapsedMs), className: "text-white" },
                  ].map(({ label, value, className }) => (
                    <div
                      key={label}
                      className="rounded-xl border border-white/10 bg-[#00101f]/40 px-3 py-3"
                    >
                      <p className="text-white/45">{label}</p>
                      <p className={`mt-1 text-lg font-bold ${className}`}>{value}</p>
                    </div>
                  ))}
                </div>

                {failedEmails.length > 0 && (
                  <div className="mt-5 overflow-x-auto rounded-xl border border-red-400/20">
                    <table className="min-w-full text-left text-sm">
                      <thead className="bg-red-500/10 text-xs uppercase tracking-wide text-red-200">
                        <tr>
                          <th className="px-4 py-3 font-semibold">#</th>
                          <th className="px-4 py-3 font-semibold">Name</th>
                          <th className="px-4 py-3 font-semibold">Email</th>
                          <th className="px-4 py-3 font-semibold">Reason</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 text-white/80">
                        {failedEmails.map(({ name, email, reason }, idx) => (
                          <tr key={`${email}-${idx}`}>
                            <td className="px-4 py-3 text-white/45">{idx + 1}</td>
                            <td className="px-4 py-3">{name}</td>
                            <td className="px-4 py-3">{email}</td>
                            <td className="px-4 py-3 text-red-300">{reason}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
