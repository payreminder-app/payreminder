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

const gcHost = 'payreminder' + '.goatcounter.com';
const gcScript = document.createElement('script');
gcScript.setAttribute('data-goatcounter', PROTO + gcHost + '/count');
gcScript.async = true;
gcScript.src = PROTO + 'gc.zgo.at' + '/count.js';
document.body.appendChild(gcScript);
