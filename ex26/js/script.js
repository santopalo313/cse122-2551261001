const form = document.getElementById('frmClb');
const resultBox = document.getElementById('ketQua');

form.addEventListener('submit', function (event) {
  event.preventDefault();

  if (!form.checkValidity()) {
    resultBox.classList.add('d-none');
    form.reportValidity();
    return;
  }

  const name = document.getElementById('hoTen').value.trim();
  const code = document.getElementById('maSv').value.trim();
  const className = document.getElementById('lop').value;
  const skill = document.querySelector('input[name="kn"]:checked').value;

  resultBox.textContent =
    'Đăng ký thành công: ' + name + ' (' + code + ' - ' + className + ') | Kỹ năng: ' + skill;
  resultBox.classList.remove('d-none');
});

form.addEventListener('reset', function () {
  resultBox.classList.add('d-none');
});
