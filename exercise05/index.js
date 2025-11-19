let textEmail = document.getElementById("email");
let textPassword = document.getElementById("password");
let btnSubmit = document.querySelector(".btn-login");
btnSubmit.addEventListener("click", changeText1);

function changeText1() {
  //     username: huanrose@gmail.com
  // password: 123456
  if (
    textEmail.value === "huanrose@gmail.com" &&
    textPassword.value === "123456"
  ) {
    alert("ロギングしました。");
  } else {
    alert("もう一回！");
  }
}
