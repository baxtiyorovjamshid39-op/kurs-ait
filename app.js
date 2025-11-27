let currentCourse = '';
let registeredCount = 0;

// Welcome popup
window.addEventListener('load', () => {
  const welcome = document.getElementById('welcomePopup');
  setTimeout(() => { welcome.style.opacity = '1'; }, 100);
  setTimeout(() => { welcome.style.opacity = '0'; }, 3000);
});

// Open registration modal
function openRegister(courseType) {
  currentCourse = courseType;
  document.getElementById('registerModal').style.display = 'flex';
}

// Register user
function registerUser() {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();
  const phone = document.getElementById('phone').value.trim();

  if (!name || !email || !password || !phone) {
    alert('Iltimos barcha maydonlarni to‘liq to‘ldiring!');
    return;
  }

  document.getElementById('registerModal').style.display = 'none';
  const desc = document.getElementById('courseDesc');
  desc.style.display = 'block';
  window.scrollTo({ top: desc.offsetTop, behavior: 'smooth' });
}

// Agree course
function agreeCourse() {
  registeredCount++;
  const alertTop = document.getElementById('alertTop');
  alertTop.innerText = `🎉 ${registeredCount} ta foydalanuvchi rozi bo‘ldi. 15 ta bo‘lsa kurs boshlanadi.`;

  if (registeredCount >= 15) {
    alertTop.innerText = '🎉 15 ta foydalanuvchi rozi bo‘ldi — kurs boshlanadi!';
  }

  // Redirect to Telegram
  window.location.href = 'https://t.me/Dd_loz';
}

// Disagree course
function disagreeCourse() {
  alert('Siz kursga qo‘shilmadingiz.');
}

// Collapsible sections
const coll = document.getElementsByClassName('collapsible');
for (let i = 0; i < coll.length; i++) {
  coll[i].addEventListener('click', function () {
    this.classList.toggle('active');
    const content = this.nextElementSibling;
    if (content.style.maxHeight && content.style.maxHeight !== '0px') {
      content.style.maxHeight = '0';
    } else {
      content.style.maxHeight = content.scrollHeight + 'px';
    }
  });
}

// Scroll to top button
function scrollTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.onscroll = function () {
  const btn = document.getElementById('scrollTopBtn');
  btn.style.display = (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) ? 'block' : 'none';
};
