const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

document.querySelectorAll('.animate-on-scroll').forEach((section) => {
  revealObserver.observe(section);
});

const form = document.getElementById('contact-form');
const formMessage = document.querySelector('.form-message');
const attachmentInput = document.getElementById('attachment');
const imagePreview = document.getElementById('image-preview');

attachmentInput?.addEventListener('change', (event) => {
  const file = event.target.files?.[0];
  if (!file) {
    imagePreview.textContent = 'Preview gambar akan muncul di sini.';
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    imagePreview.innerHTML = `<img src="${reader.result}" alt="Preview gambar referensi" />`;
  };
  reader.readAsDataURL(file);
});

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = form.name.value.trim();
  const attachmentName = attachmentInput?.files?.[0]?.name;
  formMessage.textContent = attachmentName
    ? `Terima kasih ${name || 'Teman'}! Pesan Anda dan file ${attachmentName} sudah terkirim.`
    : `Terima kasih ${name || 'Teman'}! Pesan Anda sudah terkirim.`;
  formMessage.classList.add('visible');
  form.reset();
  imagePreview.textContent = 'Preview gambar akan muncul di sini.';
  setTimeout(() => {
    formMessage.classList.remove('visible');
  }, 5500);
});
