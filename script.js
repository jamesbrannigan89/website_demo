const mobileMenuButton = document.getElementById('mobileMenuButton');
const siteNav = document.getElementById('siteNav');

if (mobileMenuButton && siteNav) {
  mobileMenuButton.addEventListener('click', () => {
    siteNav.classList.toggle('open');
    mobileMenuButton.textContent = siteNav.classList.contains('open') ? '×' : '☰';
  });
}
