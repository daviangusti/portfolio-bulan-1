// Tahun otomatis di bagian footer
document.getElementById('year').textContent = new Date().getFullYear();

// Tutup menu navigasi setelah salah satu tautan dipilih (tampilan mobile)
document.querySelectorAll('.navbar-nav .nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    const menu = document.getElementById('mainNav');
    if (menu.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

// Tandai menu aktif sesuai bagian yang sedang terlihat
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach((section) => observer.observe(section));

// Tombol Kirim Email: Gmail APK atau Gmail Web
const emailButton = document.getElementById('emailButton');

if (emailButton) {
  const email = 'agraprana2009@gmail.com';
  const gmailWeb = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`;

  emailButton.addEventListener('click', function (event) {
    if (/Android/i.test(navigator.userAgent)) {
      event.preventDefault();

      window.location.href =
        `intent://co?to=${email}#Intent;scheme=googlegmail;package=com.google.android.gm;end`;
    }
  });
}
