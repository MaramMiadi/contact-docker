// frontend/public/app.js
async function fetchContacts() {
  const res = await fetch('/api/contacts');
  const contacts = await res.json();
  const ul = document.getElementById('contactsList');
  ul.innerHTML = '';
  contacts.forEach(c => {
    const li = document.createElement('li');
    li.textContent = `${c.name} — ${c.email}`;
    ul.appendChild(li);
  });
}

document.getElementById('contactForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  if (!name || !email) return;
  await fetch('/api/contacts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email })
  });
  document.getElementById('name').value = '';
  document.getElementById('email').value = '';
  await fetchContacts();
});

fetchContacts();
