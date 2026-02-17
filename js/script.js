"use strict";
const loginEl = document.querySelector(".login-container");
const userEl = document.querySelector(".username");
const passEl = document.querySelector(".password");
const logoutEl = document.querySelector(".logout-container");

window.addEventListener("load",()=>{
    if(localStorage.getItem("token")){
      loginEl.classList.remove("show");
      logoutEl.classList.add("show");
    }else{
  logoutEl.classList.remove("show");
  loginEl.classList.add("show");
    }
})



loginEl.addEventListener("submit", async (e) => {
  e.preventDefault();
  try {
    const res = await fetch("https://fakestoreapi.com/auth/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        username: userEl.value,
        password: passEl.value,
      }),
    });
    const data = await res.json();
    if (data?.token) {
        localStorage.setItem("token",data?.token)
      loginEl.classList.remove("show");
      logoutEl.classList.add("show");
    }
    userEl.value=""
    passEl.value=""
  } catch (error) {
    alert("username or password is incorrect");
  }
});

logoutEl.addEventListener("submit", (e) => {
  e.preventDefault();
  logoutEl.classList.remove("show");
  loginEl.classList.add("show");
  localStorage.removeItem("token")
});



// localStorage.setItem("token","jjjjjjlkjdllsdmmkxmslxldxlmxlm")
// localStorage.setItem("user","amirreza")
// const token=localStorage.getItem("token")
// localStorage.removeItem("user")
// console.log(token)
// localStorage.clear()
// const user={
//     fullname : "amirreza",
//     age:23
// }
// localStorage.setItem("user",JSON.stringify(user))
// console.log(JSON.parse(localStorage.getItem("user")))