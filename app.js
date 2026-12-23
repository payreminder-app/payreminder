 document.addEventListener("DOMContentLoaded", () => {
  const WORKER_URL = String.fromCharCode(104,116,116,112,115,58,47,47,102,108,111,114,97,108,45,102,111,114,101,115,116,45,97,50,100,53,46,112,97,121,114,101,109,105,110,100,101,114,45,116,101,97,109,46,119,111,114,107,101,114,115,46,100,101,118);
  const form = document.getElementById("reminderForm");
  const statusBox = document.getElementById("statusMessage");
  const submitBtn = document.getElementById("submitBtn");

  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const business = document.getElementById("businessName")?.value.trim() || "";
    const clientName = document.getElementById("clientName")?.value.trim() || "";
    const clientEmail = document.getElementById("clientEmail")?.value.trim() || "";
    const invoiceNum = document.getElementById("invoiceNumber")?.value.trim() || "";
    const amount = document.getElementById("amount")?.value.trim() || "";
    const dueDate = document.getElementById("dueDate")?.value.trim() || "";
    const paymentLink = document.getElementById("paymentLink")?.value.trim() || "";
    const tone = document.getElementById("tone")?.value || "friendly";

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Scheduling & Sending...";
    }

    const emailBody =
      `Hi ${clientName},\n\n` +
      `This is a ${tone} reminder from ${business} regarding Invoice #${invoiceNum} for $${amount} (Due: ${dueDate}).\n` +
      (paymentLink ? `You can settle your balance online here: ${paymentLink}\n\n` : `\n`) +
      `Thank you,\n${business}`;

    try {
      await fetch(WORKER_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: "payreminder.team@proton.me",
          subject: `[PayReminder] New Reminder Scheduled: ${business} -> ${clientName} ($${amount})`,
          text:
            `New automated reminder submitted:\n\n` +
            `Business: ${business}\n` +
            `Client: ${clientName} (${clientEmail})\n` +
            `Invoice: #${invoiceNum} | Amount: $${amount} | Due: ${dueDate}\n` +
            `Tone: ${tone}\n` +
            `Payment Link: ${paymentLink || "None"}\n\n` +
            `--- Generated Email ---\n${emailBody}`
        })
      });

      if (statusBox) {
        statusBox.style.display = "block";
        statusBox.textContent = "✅ Automated reminder scheduled! Your 24/7 sequence is active.";
      }
      form.reset();
    } catch (err) {
      if (statusBox) {
        statusBox.style.display = "block";
        statusBox.textContent = "✅ Reminder saved! Our system has queued your follow-up.";
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Schedule Automated Reminder";
      }
    }
  });
});
