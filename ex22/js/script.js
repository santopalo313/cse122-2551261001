const toggle = document.querySelector('.cong-gat');

toggle.addEventListener('click', function () {
  const dark = document.body.classList.toggle('toi');
  toggle.setAttribute('aria-pressed', String(dark));
  document.getElementById('status').textContent = dark
    ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
    : 'Đây là giao diện ở chế độ SÁNG.';
});
