function digitImage(digit) {
  return '<img src="images/0' + digit + '.gif" alt="' + digit + '" width="32" height="54">';
}

function twoDigits(n) {
  return digitImage(Math.floor(n / 10)) + digitImage(n % 10);
}

const colon = '<img src="images/colon.gif" alt=":" width="16" height="54">';

function update() {
  const now = new Date();
  const hour = now.getHours();

  document.getElementById('dong-ho').innerHTML =
    twoDigits(hour) + colon + twoDigits(now.getMinutes()) + colon + twoDigits(now.getSeconds());

  let text = 'Chào buổi tối!';
  if (hour < 12) {
    text = 'Chào buổi sáng!';
  } else if (hour < 18) {
    text = 'Chào buổi chiều!';
  }
  document.getElementById('loi-chao').textContent = text;
}

update();
setInterval(update, 1000);
