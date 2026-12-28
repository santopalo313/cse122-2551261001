const photo = document.getElementById('photo');
const buttons = document.querySelectorAll('.thanh-nut button');

buttons.forEach(function (button) {
  button.addEventListener('click', function () {
    buttons.forEach(function (other) {
      other.classList.remove('active');
      other.setAttribute('aria-pressed', 'false');
    });
    button.classList.add('active');
    button.setAttribute('aria-pressed', 'true');
    photo.className = button.dataset.effect;
  });
});
