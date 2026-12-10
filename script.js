// ===== 1. فتح وإغلاق القائمة في الجوال =====
var menuBtn = document.getElementById("menu-btn");
var navLinks = document.getElementById("nav-links");

menuBtn.onclick = function () {
  navLinks.classList.toggle("open");
};

// ===== 2. زر الرجوع للأعلى =====
var topBtn = document.getElementById("top-btn");

// يظهر الزر بعد ما ننزل في الصفحة
window.onscroll = function () {
  if (window.scrollY > 300) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
};

topBtn.onclick = function () {
  window.scrollTo(0, 0);
};

// ===== 3. زر نسخ الإيميل =====
var copyBtn = document.getElementById("copy-btn");
var copyMsg = document.getElementById("copy-msg");

copyBtn.onclick = function () {
  navigator.clipboard.writeText("htwn936@gmail.com");
  copyMsg.textContent = "تم نسخ الإيميل!";
};