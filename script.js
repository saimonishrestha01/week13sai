// --- Week 10: Existing Greeting & Age Calculation ---
let userName = "Saimonai Shrestha";
let currentHour = new Date().getHours();

if (currentHour < 12) {
  console.log("Good morning, " + userName + "!");
} else if (currentHour < 18) {
  console.log("Good afternoon, " + userName + "!");
} else {
  console.log("Good evening, " + userName + "!");
}

let birthYear = 2006; // 20 years old in 2026
let age = 2026 - birthYear;
let daysLived = age * 365;

console.log("You have lived for approximately " + daysLived + " days!");

if (age >= 18) {
  console.log("You are an adult.");
} else {
  console.log("You are a minor.");
}

// --- Week 11: Dark Mode Toggle ---
const themeBtn = document.querySelector("#theme-toggle") || document.querySelector(".theme-toggle");

if (themeBtn) {
  themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
    console.log("Dark mode toggled!");
  });
}

// --- Week 11: Hobby list rendered from an array ---
const hobbies = ['Photography', 'Hiking', 'Piano', 'Cooking'];
const listContainer = document.getElementById('hobby-list');

if (listContainer) {
  const ul = document.createElement('ul');
  for (let i = 0; i < hobbies.length; i++) {
    const li = document.createElement('li');
    li.textContent = hobbies[i];
    ul.appendChild(li);
  }
  listContainer.appendChild(ul);
}

// --- Week 13: Gallery image and hobby descriptions stay in sync ---
const images = [
  'photography.jpg',
  'hiking.jpg',
  'piano.jpg',
  'cooking.jpg'
];
const galleryImage = document.getElementById('gallery-image');
const galleryCaption = document.getElementById('gallery-caption');
const nextPhotoButton = document.getElementById('next-photo');
let currentIndex = 0;

function showGalleryPhoto() {
  if (!galleryImage || !galleryCaption) return;
  galleryImage.src = images[currentIndex];
  galleryImage.alt = `${hobbies[currentIndex]} hobby photo`;
  galleryCaption.textContent = `Enjoying ${hobbies[currentIndex].toLowerCase()}.`;
}

if (galleryImage && galleryCaption && nextPhotoButton) {
  showGalleryPhoto();
  nextPhotoButton.addEventListener('click', function () {
    currentIndex++;
    if (currentIndex >= images.length) {
      currentIndex = 0;
    }
    showGalleryPhoto();
  });
}