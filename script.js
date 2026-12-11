var topBtn = document.getElementById("top-btn");

window.onscroll = function () {
  if (document.documentElement.scrollTop > 150 || document.body.scrollTop > 150) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
};

topBtn.onclick = function () {
  window.location.href = "#home";
};

var copyBtn = document.getElementById("copy-btn");
var copyMsg = document.getElementById("copy-msg");

copyBtn.onclick = function () {
  copyMsg.textContent = "البريد الإلكتروني: htwn936@gmail.com";
  console.log("Email clicked: htwn936@gmail.com");
};

var imgs = document.getElementsByTagName("img");
var i = 0;

while (i < imgs.length) {
  imgs[i].onclick = function () {
    if (this.complete === false || this.naturalWidth === 0) {
      alert(this.alt);
    }
  };
  i = i + 1;
}
