
  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    });
  });

  // Portfolio filter
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // Contact form → WhatsApp message
  document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name    = document.getElementById('clientName').value.trim() || 'Not provided';
    const phone   = document.getElementById('clientPhone').value.trim() || 'Not provided';
    const email   = document.getElementById('clientEmail').value.trim() || 'Not provided';
    const service = document.getElementById('clientService').value || 'Not selected';
    const plot    = document.getElementById('clientPlot').value.trim() || 'Not provided';
    const details = document.getElementById('clientDetails').value.trim() || 'No details';

    const msg =
      `Hello DesignMyGhar! 🏠\n\n` +
      `I am interested in your services. Here are my details:\n\n` +
      `👤 Name: ${name}\n` +
      `📞 Phone: ${phone}\n` +
      `📧 Email: ${email}\n` +
      `🔧 Service Required: ${service}\n` +
      `📐 Plot Size: ${plot}\n` +
      `📝 Project Details: ${details}\n\n` +
      `Please contact me at your earliest convenience. Thank you!`;

    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/917500091340?text=${encoded}`, '_blank');
  });
 