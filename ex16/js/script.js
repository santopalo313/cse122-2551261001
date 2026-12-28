let tasks = [
  { name: 'Đọc chương HTML5 cơ bản', done: true },
  { name: 'Làm bài tập CSS Grid', done: false },
  { name: 'Quay video OBS nộp bài', done: false }
];

const list = document.getElementById('list');
const input = document.getElementById('task');

function render() {
  list.innerHTML = '';

  tasks.forEach(function (task, index) {
    const item = document.createElement('li');
    item.className = task.done ? 'done' : '';
    item.dataset.index = index;
    item.innerHTML = '<span class="o-kiem"></span><span class="ten-viec"></span>' +
      '<button type="button" class="nut-xoa">Xoá</button>';
    // textContent để nội dung người dùng nhập không bị hiểu là HTML
    item.querySelector('.ten-viec').textContent = task.name;
    list.appendChild(item);
  });

  const remaining = tasks.filter(function (task) { return !task.done; }).length;
  document.getElementById('count').textContent = 'Còn ' + remaining + ' việc chưa hoàn thành';
}

document.querySelector('.thanh-nhap').addEventListener('submit', function (event) {
  event.preventDefault();
  const name = input.value.trim();
  if (name === '') return;
  tasks.push({ name: name, done: false });
  input.value = '';
  render();
});

list.addEventListener('click', function (event) {
  const item = event.target.closest('li');
  if (!item) return;
  const index = Number(item.dataset.index);
  if (event.target.classList.contains('nut-xoa')) {
    tasks.splice(index, 1);
  } else {
    tasks[index].done = !tasks[index].done;
  }
  render();
});

render();
