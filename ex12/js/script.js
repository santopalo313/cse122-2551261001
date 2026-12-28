const form = document.getElementById('form-lich');
const dayInput = document.getElementById('day');
const monthInput = document.getElementById('month');
const yearInput = document.getElementById('year');

function printCalendar(day, month, year) {
  const date = new Date(year, month - 1, day);

  // Ngày không tồn tại (ví dụ 31/2) sẽ bị Date đẩy sang tháng sau
  if (date.getDate() !== day || date.getMonth() !== month - 1) {
    alert('Ngày không hợp lệ!');
    return;
  }

  document.querySelector('.nam').textContent = year;
  document.querySelector('.thang').textContent = 'Tháng ' + month;
  document.querySelector('.ngay').textContent = day;
  document.querySelector('.thu').textContent =
    new Intl.DateTimeFormat('vi-VN', { weekday: 'long' }).format(date);
}

function greet() {
  const hour = new Date().getHours();
  let text = 'Chào buổi tối!';
  if (hour < 12) {
    text = 'Chào buổi sáng!';
  } else if (hour < 18) {
    text = 'Chào buổi chiều!';
  }
  document.getElementById('loi-chao').textContent = text;
}

form.addEventListener('submit', function (event) {
  event.preventDefault();
  printCalendar(Number(dayInput.value), Number(monthInput.value), Number(yearInput.value));
});

const today = new Date();
dayInput.value = today.getDate();
monthInput.value = today.getMonth() + 1;
yearInput.value = today.getFullYear();
printCalendar(today.getDate(), today.getMonth() + 1, today.getFullYear());
greet();
