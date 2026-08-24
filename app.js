let inputData = document.querySelector(".input");
let buttom = document.querySelector(".btn");
let qrData = document.querySelector(".img");

function name1(e) {
  e.preventDefault();
  qrData.src = "https://quickchart.io/qr?text=" + inputData.value;
  inputData.value = "";
}

buttom.addEventListener("click", name1);

// password
let pass = document.querySelector(".pass");
let eyeoff = document.querySelector(".eye_one");
let eyeon = document.querySelector(".eye_two");

//  1

function eyeoffFun(i) {
  i.preventDefault();
  eyeoff.classList.add("active");
  eyeon.classList.add("active");
  pass.type = "password";
}

eyeoff.addEventListener("click", eyeoffFun);

// 2

function eyeonFun(i) {
  i.preventDefault();
  eyeoff.classList.remove("active");
  eyeon.classList.remove("active");
  pass.type = 'text'
}

eyeon.addEventListener("click", eyeonFun);
