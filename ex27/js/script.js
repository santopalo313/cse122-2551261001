document.getElementById('md').addEventListener('show.bs.dialog', function (event) {
  const button = event.relatedTarget;
  document.getElementById('mdTitle').textContent = button.dataset.title;
  document.getElementById('mdBody').textContent = button.dataset.info;
});
