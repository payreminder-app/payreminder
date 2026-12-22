 let currentRating = 0;
const MY_USER = 'payreminder.team';
const MY_HOST = 'proton.me';
const PROTO = 'https:' + '//';
const FORM_ENDPOINT = PROTO + 'formsubmit.co/ajax/' + MY_USER + '@' + MY_HOST;

function sendToEmail(payload) {
  fetch(FORM_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify(payload)
  }).catch(() => {});
}

document.getElementById('regBtn').addEventListener('click', () => {
  const email = document.getElementById('bizEmail').value.trim();
  if (!email || !email.includes('@')) {
    alert('Please enter a valid business email address.');
    return;
  }
  sendToEmail({
    _subject: 'New Business Trial Signup - PayReminder',
    Business_Email: email,
    Plan: '1st Month Free Trial'
  });
  alert('Thank you! Your business (' + email + ') is registered for your 1st Month Free trial with anti-spam safeguards.');
  document.getElementById('bizEmail').value = '';
});

document.querySelectorAll('.star').forEach((star) => {
  star.addEventListener('click', () => {
    currentRating = Number(star.getAttribute('data-star'));
    document.querySelectorAll('.star').forEach((el, i) => {
      el.classList.toggle('active', i < currentRating);
    });
  });
});

document.getElementById('submitReviewBtn').addEventListener('click', () => {
  const text = document.getElementById('feedbackText').value.trim();
  if (currentRating === 0) { alert('Please select 1 to 5 stars first.'); return; }
  if (!text) { alert('Please write a brief comment.'); return; }
  sendToEmail({
    _subject: 'New Star Review (' + currentRating + '/5) - PayReminder',
    Stars: currentRating + ' / 5',
    Comment: text
  });
  const list = document.getElementById('reviewsList');
  list.style.display = 'block';
  const item = document.createElement('div');
  item.className = 'review-item';
  item.textContent = '★'.repeat(currentRating) + '☆'.repeat(5 - currentRating) + ' — ' + text;
  list.appendChild(item);
  document.getElementById('feedbackText').value = '';
  currentRating = 0;
  document.querySelectorAll('.star').forEach((el) => el.classList.remove('active'));
});

const chatBox = document.getElementById('chatBox');
document.getElementById('openChatBtn').addEventListener('click', () => chatBox.classList.toggle('open'));
document.getElementById('closeChatBtn').addEventListener('click', () => chatBox.classList.remove('open'));

function sendChat(customMsg) {
  const input = document.getElementById('chatInput');
  const msg = customMsg || input.value.trim();
  if (!msg) return;
  const box = document.getElementById('chatMessages');
  const userDiv = document.createElement('div');
  userDiv.className = 'msg-user';
  userDiv.textContent = msg;
  box.appendChild(userDiv);
  input.value = '';

  const lower = msg.toLowerCase();
  let reply = 'Thank you for reaching out 24/7! PayReminder offers 1 month free (1 trial per verified small business) followed by free Mon–Fri access. Note: We do not provide financial or legal advice.';
  if (lower.includes('free') || lower.includes('month')) {
    reply = 'Your first 30 days are 100% free (one trial per business with fair-use safeguards). After that, Monday–Friday access remains free while we grow!';
  } else if (lower.includes('client') || lower.includes('pay')) {
    reply = 'Only your small business uses PayReminder. Your clients never pay anything and never need to sign up.';
  } else if (lower.includes('polite') || lower.includes('tone')) {
    reply = 'We strictly send polite, courteous reminders—never harsh collection notices, and no legal or financial advice.';
  }

  setTimeout(() => {
    const botDiv = document.createElement('div');
    botDiv.className = 'msg-bot';
    botDiv.textContent = reply;
    box.appendChild(botDiv);
    box.scrollTop = box.scrollHeight;
  }, 250);
}

document.getElementById('sendChatBtn').addEventListener('click', () => sendChat());
document.getElementById('chatInput').addEventListener('keypress', (e) => { if (e.key === 'Enter') sendChat(); });
document.querySelectorAll('.quick-q').forEach((btn) => {
  btn.addEventListener('click', () => sendChat(btn.getAttribute('data-q')));
});

function updateInstallmentDemo(stage) {
  const biz = document.getElementById('demoBiz').value.trim() || 'Your Business';
  const client = document.getElementById('demoClient').value.trim() || 'Valued Client';
  const total = Number(document.getElementById('demoAmount').value) || 0;
  const paid = Number(document.getElementById('demoPaidSoFar').value) || 0;
  const nextPart = Number(document.getElementById('demoNextInstallment').value) || 0;
  const remaining = Math.max(0, total - paid);

  const summary = document.getElementById('balanceSummary');
  const box = document.getElementById('invoicePreviewBox');
  if (!box || !summary) return;

  summary.textContent = 'Total Invoice: $' + total + '  |  Paid: $' + paid + '  |  Remaining Balance: $' + remaining + '  |  Auto-Schedule: Every 2 Weeks';

  if (stage === 'closed' || remaining === 0) {
    box.style.borderLeftColor = '#059669';
    box.textContent = 'Subject: Thank you! Your invoice ($' + total + ') is Paid in Full & Closed\n\nHi ' + client + ',\n\nThank you so much for your final payment to ' + biz + '! Your total invoice of $' + total + ' is now completely paid in full and your account balance is $0.\n\nWe truly appreciate your trust and partnership!\nWarm regards,\n' + biz + ' (via PayReminder)';
    return;
  }

  if (stage === 'final') {
    box.style.borderLeftColor = '#0284c7';
    box.textContent = 'Subject: Friendly Final Balance Check-In from ' + biz + ' ($' + remaining + ' remaining)\n\nHi ' + client + ',\n\nThank you again for your previous payments toward your $' + total + ' invoice! Just a polite note that your remaining balance is now $' + remaining + '.\n\nWhenever convenient for you to wrap up this final balance, please let us know—we are always happy to help.\n\nWarm regards,\n' + biz + ' (Polite Reminder Service)';
    return;
  }

  box.style.borderLeftColor = '#0d9488';
  box.textContent = 'Subject: Thank you for your $' + paid + ' payment — Next polite check-in in 2 weeks\n\nHi ' + client + ',\n\nThank you so much for your partial payment of $' + paid + ' toward your $' + total + ' invoice with ' + biz + '! Your updated remaining balance is $' + remaining + '.\n\nNo rush today—as a courtesy, we will send a friendly reminder in 2 weeks regarding your next suggested payment of $' + Math.min(nextPart, remaining) + '.\n\nThank you for your business!\nWarm regards,\n' + biz + ' (Polite Reminder Service)';
}

if (document.getElementById('invoicePreviewBox')) {
  updateInstallmentDemo('partial');
  ['demoBiz', 'demoClient', 'demoAmount', 'demoPaidSoFar', 'demoNextInstallment'].forEach((id) => {
    document.getElementById(id).addEventListener('input', () => updateInstallmentDemo('partial'));
  });
  document.getElementById('btnStep1').addEventListener('click', () => updateInstallmentDemo('partial'));
  document.getElementById('btnStep2').addEventListener('click', () => updateInstallmentDemo('final'));
  document.getElementById('btnStep3').addEventListener('click', () => updateInstallmentDemo('closed'));
  document.getElementById('btnQueueAuto').addEventListener('click', () => {
    const clientEmail = document.getElementById('demoClientEmail').value.trim();
    const summaryText = document.getElementById('balanceSummary').textContent;
    const msg = document.getElementById('invoicePreviewBox').textContent;
    sendToEmail({
      _subject: '24/7 Installment Sequence Scheduled - PayReminder',
      Client_Email: clientEmail,
      Plan_Details: summaryText,
      Current_Notice: msg
    });
    alert('2-Week Polite Installment Sequence scheduled 24/7!');
  });
}
