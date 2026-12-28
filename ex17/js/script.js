const form = document.querySelector('.the-dk');
const password = document.getElementById('password');

// Mỗi hàm trả về chuỗi lỗi, hoặc chuỗi rỗng nếu hợp lệ
const rules = {
  name: function (value) {
    return value.trim().length >= 2 ? '' : 'Họ và tên phải có ít nhất 2 ký tự';
  },
  email: function (value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '' : 'Email không hợp lệ (ví dụ an.nv@tlu.edu.vn)';
  },
  password: function (value) {
    return value.length >= 6 ? '' : 'Mật khẩu phải có ít nhất 6 ký tự';
  },
  confirm: function (value) {
    return value !== '' && value === password.value ? '' : 'Mật khẩu xác nhận không khớp';
  }
};

function validate(id) {
  const input = document.getElementById(id);
  const message = document.getElementById(id + '-message');
  const error = rules[id](input.value);
  input.className = error ? 'loi' : 'ok';
  message.className = error ? 'tb loi' : 'tb ok';
  message.textContent = error ? '✗ ' + error : '✓ Hợp lệ';
  return error === '';
}

form.addEventListener('input', function (event) {
  validate(event.target.id);
  const confirm = document.getElementById('confirm');
  if (event.target === password && confirm.value) validate('confirm');
  document.getElementById('success').textContent = '';
});

form.addEventListener('submit', function (event) {
  event.preventDefault();
  const results = Object.keys(rules).map(validate);
  document.getElementById('success').textContent =
    results.every(Boolean) ? '✓ Đăng ký thành công!' : '';
});
