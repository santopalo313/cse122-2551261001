const places = [
  { name: 'Vịnh Hạ Long', image: 'halong-bay.jpg', width: 399, height: 210, text: 'Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.' },
  { name: 'Hang Sơn Đoòng', image: 'son-doong-cave.jpg', width: 402, height: 210, text: 'Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.' },
  { name: 'Thác Bản Giốc', image: 'ban-gioc-waterfall.jpg', width: 401, height: 210, text: 'Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.' },
  { name: 'Fansipan', image: 'fansipan-peak.jpg', width: 399, height: 209, text: '“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.' },
  { name: 'Đồng bằng sông Cửu Long', image: 'mekong-delta.jpg', width: 402, height: 209, text: 'Vựa lúa, miệt vườn sông nước trù phú miền Nam.' },
  { name: 'Động Phong Nha', image: 'phong-nha-cave.jpg', width: 401, height: 209, text: 'Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.' }
];

document.getElementById('list').innerHTML = places.map(function (place, index) {
  return `
    <article class="the">
      <img src="images/${place.image}" alt="${place.name}" width="${place.width}" height="${place.height}">
      <h2>${index + 1}. ${place.name}</h2>
      <p>${place.text}</p>
    </article>`;
}).join('');
