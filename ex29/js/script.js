const links = document.querySelectorAll('.page-link[data-page]');

links.forEach(function (link) {
  link.addEventListener('click', function (event) {
    event.preventDefault();
    links.forEach(function (other) {
      other.parentElement.classList.remove('active');
      other.removeAttribute('aria-current');
    });
    link.parentElement.classList.add('active');
    link.setAttribute('aria-current', 'page');
  });
});
