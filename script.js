let signupForm = document.getElementById("signupForm");

if(signupForm){
signupForm.addEventListener("submit", function(e){
e.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let password = document.getElementById("password").value;
let confirmPassword = document.getElementById("confirmPassword").value;
let msg = document.getElementById("signupMsg");

if(name=="" || email=="" || password=="" || confirmPassword==""){
msg.innerText="All fields required";
return;
}

if(password.length < 6){
msg.innerText="Password minimum 6 characters";
return;
}

if(password !== confirmPassword){
msg.innerText="Passwords not match";
return;
}

let user = {
name:name,
email:email,
password:password
};

localStorage.setItem("user", JSON.stringify(user));
msg.style.color="green";
msg.innerText="Signup Successful";

setTimeout(()=>{
window.location.href="index.html";
},1000);

});
}

let loginForm = document.getElementById("loginForm");

if(loginForm){
loginForm.addEventListener("submit", function(e){
e.preventDefault();

let email = document.getElementById("loginEmail").value;
let password = document.getElementById("loginPassword").value;
let msg = document.getElementById("loginMsg");

let user = JSON.parse(localStorage.getItem("user"));

if(user && email===user.email && password===user.password){
localStorage.setItem("isLoggedIn","true");
window.location.href="home.html";
}else{
msg.innerText="Invalid Login";
}
});
}