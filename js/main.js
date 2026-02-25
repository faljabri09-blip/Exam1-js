
// section 1:

const quotes = [
    {
        text: "The best and most beautiful things in the world cannot be seen or even touched - they must be felt with the heart.",
        author: "~ Helen Keller ~"
    },
    {
        text: "In the middle of every difficulty lies opportunity.",
        author: "~ Albert Einstein ~"
    },
    {
        text: "Happiness depends upon ourselves.",
        author: "~ Aristotle ~"
    }
];

const quoteElement = document.getElementById("quote");
const authorElement = document.getElementById("author");
const btn = document.getElementById("btn");
btn.addEventListener("click", () => {

    const randomIndex = Math.floor(Math.random() * quotes.length);
    quoteElement.textContent = quotes[randomIndex].text;
    authorElement.textContent = quotes[randomIndex].author;
});


//  section 2 :

// const photos = document.querySelectorAll('.photo');
// const viewer = document.getElementById('viewer');
// const hiddenImage = document.getElementById('hiddenImage');
// let currentIndex = 0;
// 
// 
// photos.forEach((photo, index) => {
    // photo.addEventListener('click', () => {
        // currentIndex = index;
        // showImage();
    // });
// });
// 
// 
// document.getElementById('prev').addEventListener('click', () => {
    // currentIndex = (currentIndex - 1 + photos.length) % photos.length;
    // showImage();
// });
// 
// 
// document.getElementById('next').addEventListener('click', () => {
    // currentIndex = (currentIndex + 1) % photos.length;
    // showImage();
// });
// 
// 
// function showImage() {
    // viewer.style.display = 'flex';
    // hiddenImage.src = photos[currentIndex].src;
// }
// 
// 
// 
// viewer.addEventListener('click', (e) => {
    // if (e.target === viewer) {
        // viewer.style.display = 'none';
    // }
// });
// 
// 



const photos = document.querySelectorAll('.photo');
const viewer = document.getElementById('viewer');
const hiddenImage = document.getElementById('hiddenImage');
let currentIndex = 0;


photos.forEach((photo, index) => {
  photo.addEventListener('click', () => {
    currentIndex = index;
    showImage();
  });
});


document.getElementById('prev').addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + photos.length) % photos.length;
  showImage();
});

document.getElementById('next').addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % photos.length;
  showImage();
});


function showImage() {
  viewer.style.display = 'flex';
  hiddenImage.src = photos[currentIndex].src;
}


viewer.addEventListener('click', (e) => {
  if (e.target === viewer) {
    viewer.style.display = 'none';
  }
});


document.addEventListener('keydown', (event) => {
  if (viewer.style.display === 'flex') {
    if (event.key === 'ArrowRight') {
      currentIndex = (currentIndex + 1) % photos.length;
      showImage();
    }
    if (event.key === 'ArrowLeft') {
      currentIndex = (currentIndex - 1 + photos.length) % photos.length;
      showImage();
    }
    if (event.key === 'Escape') {
      viewer.style.display = 'none'; 
    }
  }
});











