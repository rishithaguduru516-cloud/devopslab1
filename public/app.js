(function(){
  const form = document.getElementById('regForm');
  const msg = document.getElementById('msg');

  function showMessage(text, type){
    msg.textContent = text;
    msg.className = 'message ' + (type === 'error' ? 'error' : 'success');
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    msg.textContent = '';

    const data = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
      event: form.event ? form.event.value : '',
      ticketType: form.ticketType.value,
      organization: form.organization.value.trim(),
      notes: form.notes.value.trim(),
      consent: form.consent.checked
    };

    // basic client validation
    if (!data.name || !data.email || !data.ticketType || !data.event) {
      showMessage('Please fill the required fields (name, email, ticket type).', 'error');
      return;
    }

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || 'Request failed');
      showMessage('Registration successful — thank you!');
      form.reset();
    } catch (err) {
      showMessage('Failed to register: ' + err.message, 'error');
    }
  });
})();
