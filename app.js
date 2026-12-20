let currentRating = 0;

document.getElementById('regBtn').addEventListener('click', () => {
  const email = document.getElementById('bizEmail').value.trim();
  if (!email || !email.includes('@')) {
    alert('Please enter a valid business email address.');
    return;
  }
  alert('Thank you! Your business (' + email + ') is registered for your 1st Month Free trial with anti-spam safeguards.');
  document.getElementById('bizEmail').value = '';
});

document.querySelectorAll('.star').forEach((star) => {
  star.addEventListener('click', () => {
    currentRating = Number(star.getAttribute('data-star'));
    document.querySelectorAll('.star').forEach((el, i) => {
      el.classList.toggle('text-yellow-400', i < currentRating);
      el.classList.toggle('text-gray-300', i >= currentRating);
    });
  });
});

document.getElementById('submitReviewBtn').addEventListener('click', () => {
  const text = document.getElementById('feedbackText').value.trim();
  if (currentRating === 0) { alert('Please select 1 to 5 stars first.'); return; }
  if (!text) { alert('Please write a brief comment.'); return; }
  const list = document.getElementById('reviewsList');
  list.classList.remove('hidden');
  const item = document.createElement('div');
  item.className = 'bg-white p-3 rounded-lg border border-gray-200 text-sm';
  item.textContent = '★'.repeat(currentRating) + '☆'.repeat(5 - currentRating) + ' — ' + text;
  list.appendChild(item);
  document.getElementById('feedbackText').value = '';
  currentRating = 0;
  document.querySelectorAll('.star').forEach((el) => {
    el.classList.remove('text-yellow-400');
    el.classList.add('text-gray-300');
  });
});

const chatBox = document.getElementById('chatBox');
document.getElementById('openChatBtn').addEventListener('click', () => chatBox.classList.toggle('hidden'));
document.getElementById('closeChatBtn').addEventListener('click', () => chatBox.classList.add('hidden'));

function sendChat(customMsg) {
  const input = document.getElementById('chatInput');
  const msg = customMsg || input.value.trim();
  if (!msg) return;
  const box = document.getElementById('chatMessages');
  const userDiv = document.createElement('div');
  userDiv.className = 'bg-blue-600 text-white p-2.5 rounded-xl ml-8 text-right';
  userDiv.textContent = msg;
  box.appendChild(userDiv);
  input.value = '';

  const lower = msg.toLowerCase();
  let reply = 'Thank you for asking! PayReminder offers 1 month free (1 trial per verified small business) followed by free Mon–Fri access. Note: We do not provide financial or legal advice.';
  if (lower.includes('free') || lower.includes('month')) {
    reply = 'Your first 30 days are 100% free (one trial per business with fair-use safeguards). After that, Monday–Friday access remains free while we grow!';
  } else if (lower.includes('client') || lower.includes('pay')) {
    reply = 'Only your small business uses PayReminder. Your clients never pay anything and never need to sign up.';
  } else if (lower.includes('polite') || lower.includes('tone')) {
    reply = 'We strictly send polite, courteous reminders—never harsh collection notices, and no legal or financial advice.';
  }

  setTimeout(() => {
    const botDiv = document.createElement('div');
    botDiv.className = 'bg-white border border-gray-200 p-2.5 rounded-xl text-gray-700 mr-6';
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
