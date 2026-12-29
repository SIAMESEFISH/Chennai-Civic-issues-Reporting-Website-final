import nodemailer from "nodemailer";

function createTransport() {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return null;
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
}

export async function sendLoginNotification({ to, role, name }) {
  if (!to) return false;

  const transporter = createTransport();
  if (!transporter) {
    console.log("Email not configured: login notification skipped");
    return false;
  }

  await transporter.sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to,
    subject: `Login successful - Chennai Civic Portal`,
    text: `Hello ${name || role},\n\nYou are now logged in to the Chennai Civic Portal as ${role}.\n\nIf this was not you, please contact support and change your password.`,
    html: `<p>Hello ${name || role},</p><p>You are now logged in to the Chennai Civic Portal as <strong>${role}</strong>.</p><p>If this was not you, please contact support and change your password.</p>`
  });

  return true;
}

export async function sendComplaintConfirmation({ to, complaintId, category, area }) {
  if (!to) return false;

  const transporter = createTransport();
  if (!transporter) {
    console.log("Email not configured: complaint confirmation skipped");
    return false;
  }

  await transporter.sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to,
    subject: `Complaint submitted - ${complaintId}`,
    text: `Your civic complaint was submitted successfully.\n\nComplaint ID: ${complaintId}\nCategory: ${category}\nArea: ${area}\nStatus: Pending\n\nUse this Complaint ID to track your report.`,
    html: `<h2>Complaint submitted successfully</h2><p><strong>Complaint ID:</strong> ${complaintId}</p><p><strong>Category:</strong> ${category}</p><p><strong>Area:</strong> ${area}</p><p><strong>Status:</strong> Pending</p><p>Use this Complaint ID to track your report.</p>`
  });

  return true;
}
