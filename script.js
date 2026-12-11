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
  const gmailWeb = 'https://mail.google.com/mail/?view=cm&fs=1&to=agraprana2009@gmail.com';

  const gmailApp = 'intent://co?to=agraprana2009@gmail.com#Intent;scheme=googlegmail;package=com.google.android.gm;S.browser_fallback_url='
    + encodeURIComponent(gmailWeb) + ';end';

  if (/Android/i.test(navigator.userAgent)) {
    emailButton.href = gmailApp;
    emailButton.removeAttribute('target');
  } else {
    emailButton.href = gmailWeb;
    emailButton.target = '_blank';
  }
}
