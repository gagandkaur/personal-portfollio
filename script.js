const button = document.querySelector("button");

button.addEventListener("click", () => {

    alert("Welcome to Gagandeep Kaur's AI Portfolio 🚀");

});
// Contact Form Validation

document.getElementById("contactForm").addEventListener("submit", function(event){

event.preventDefault();

const name=document.getElementById("name").value.trim();
const email=document.getElementById("email").value.trim();
const message=document.getElementById("message").value.trim();
const error=document.getElementById("error");

error.style.color="red";

if(name===""){
error.innerHTML="Please enter your name.";
return;
}

if(!email.includes("@")){
error.innerHTML="Please enter a valid email.";
return;
}

if(message.length<10){
error.innerHTML="Message must contain at least 10 characters.";
return;
}

error.style.color="green";
error.innerHTML="✅ Message sent successfully!";

document.getElementById("contactForm").reset();

});