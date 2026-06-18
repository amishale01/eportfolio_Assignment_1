
let name=document.getElementById("fname")
let email=document.getElementById("femail")
let msg=document.getElementById("msg")
const fname_error = document.getElementById("name_error");
const lname_error = document.getElementById("email_error");
const day_error = document.getElementById("msg_error");
function myFunction() {
    if(name.value === ''||name.value == null){
        name.style.border = "1px solid red";
        fname_error.innerHTML = "Name is required";
    }else{
        fname_error.innerHTML = "";
        name.style.border = "1px solid grey";
    }

}
function myFunction1() {
    if(email.value === ''||email.value == null){
        email.style.border = "1px solid red";
        lname_error.innerHTML = "Email is required";
    }else{
        lname_error.innerHTML = "";
        email.style.border = "1px solid grey";
    }

}
function myFunction2() {
    if(msg.value === ''||msg.value == null){
        msg.style.border = "1px solid red";
        day_error.innerHTML = "Message is required";
    }else{
        day_error.innerHTML = "";
        msg.style.border = "1px solid grey";
    }

}
const backButtons = document.querySelectorAll("#BackBtn, #BackBtn-js, #BackBtn-bs, .BackBtn");
if (backButtons.length) {
    backButtons.forEach(button => {
        button.addEventListener("click", () => {
            history.back();
        });
    });
}

const navbarToggle=document.querySelector(".toggle");
const navbar=document.querySelector(".navbar");
const navbarLinks=document.querySelectorAll(".navbar a");

if (navbarToggle && navbar) {
    navbarToggle.addEventListener("click",()=>{
        navbarToggle.classList.toggle("active");
        navbar.classList.toggle("open");
    });

    navbarLinks.forEach(link => {
        link.addEventListener("click", ()=>{
            navbarToggle.classList.remove("active");
            navbar.classList.remove("open");
        });
    });
}