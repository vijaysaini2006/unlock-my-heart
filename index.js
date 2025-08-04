const photos = [
  { src: 'images/photo1.jpg.png', caption: "You're the smile I never want to lose." },
  { src: 'images/photo2.jpg.png', caption: "Every moment with you is magic." },
  { src: 'images/photo3.jpg.png', caption: "You light up my world like no one else." },
  { src: 'images/photo4.jpg.png', caption: "With you, everything feels right." },
  { src: 'images/photo5.jpg.png', caption: "You're not just my love, you're my best friend." },
  { src: 'images/photo6.jpg.png', caption: "This heart beats only for you." },
  { src: 'images/photo7.jpg.png', caption: "Forever starts with a Yes ❤️" }
];

let currentSlide = 0;

function startSlideshow() {
  document.getElementById('unlockScreen').classList.add('hidden');
  document.getElementById('slideshow').classList.remove('hidden');
  showSlide(currentSlide);
}

function showSlide(index) {
  const photo = document.getElementById('photo');
  const caption = document.getElementById('caption');

  photo.src = photos[index].src;
  caption.innerText = photos[index].caption;
}

function nextSlide() {
  currentSlide++;
  if (currentSlide < photos.length) {
    showSlide(currentSlide);
  } else {
    document.getElementById('photoContainer').innerHTML = `
      <h2 style="color: #d63384;">Will you be mine forever? 💍</h2>
      <p style="font-size: 1.5rem;">Yes or Yes? 😄</p>
    `;
    document.querySelector('button').style.display = 'none';
  }
}
