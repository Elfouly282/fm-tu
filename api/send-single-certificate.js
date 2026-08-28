import path from "path";
import multer from "multer";
import {
  loadCertificateTemplate,
  generateCertificate,
  deleteTemporaryCertificate,
} from "../utils/generateCertificate.js";
import { createTransporter, sendMail } from "../utils/sendMail.js";
import { EMAIL_SUBJECT, EMAIL_MESSAGE } from "../utils/emailTemplate.js";

export const config = {
  api: {
    bodyParser: false,
  },
  maxDuration: 60,
};

const upload = multer({ storage: multer.memoryStorage() });

function runMiddleware(req, res, fn) {
  return new Promise((resolve, reject) => {
    fn(req, res, (result) => {
      if (result instanceof Error) reject(result);
      else resolve(result);
    });
  });
}

function getTemplatePath() {
  return path.join(process.cwd(), "src", "pdfs", "Certificate Attendance.pdf");
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  // Parse multipart/form-data (no file — just text fields: name + email)
  try {
    await runMiddleware(req, res, upload.none());
  } catch (err) {
    return res.status(400).json({ error: err.message || "Failed to parse request" });
  }

  const name = (req.body?.name ?? "").trim();
  const email = (req.body?.email ?? "").trim();

  if (!name || !email) {
    return res.status(400).json({ error: "Both 'name' and 'email' fields are required" });
  }

  let tempPath = null;

  try {
    const templateDoc = await loadCertificateTemplate(getTemplatePath());
    tempPath = await generateCertificate(templateDoc, name);

    const transporter = createTransporter();
    await sendMail(transporter, {
      to: email,
      subject: EMAIL_SUBJECT,
      message: EMAIL_MESSAGE,
      attachmentPath: tempPath,
      attachmentName: `Certificate - ${name}.pdf`,
    });

    return res.status(200).json({ success: true, name, email });
  } catch (err) {
    console.error("send-single-certificate error:", err);
    return res.status(500).json({ error: err.message || "Failed to send certificate" });
  } finally {
    await deleteTemporaryCertificate(tempPath);
  }
}
