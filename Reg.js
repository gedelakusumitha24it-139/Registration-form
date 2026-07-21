const form = document.getElementById("registerForm");

const name = document.getElementById("name");
const email = document.getElementById("email");
const mobile = document.getElementById("mobile");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const success = document.getElementById("success");

function clearError(id){
    document.getElementById(id).innerText = "";
}

name.addEventListener("input",()=>clearError("nameError"));
email.addEventListener("input",()=>clearError("emailError"));
mobile.addEventListener("input",()=>clearError("mobileError"));
password.addEventListener("input",()=>clearError("passwordError"));
confirmPassword.addEventListener("input",()=>clearError("confirmError"));

form.addEventListener("submit",function(event){

    event.preventDefault();

    let valid = true;

    success.innerText = "";

    clearError("nameError");
    clearError("emailError");
    clearError("mobileError");
    clearError("passwordError");
    clearError("confirmError");

    if(name.value.trim()==""){
        document.getElementById("nameError").innerText="Name cannot be empty";
        valid=false;
    }

    if(!email.value.includes("@")){
        document.getElementById("emailError").innerText="Enter a valid email";
        valid=false;
    }

    if(!/^\d{10}$/.test(mobile.value)){
        document.getElementById("mobileError").innerText="Mobile number must contain 10 digits";
        valid=false;
    }

    if(password.value.length<8){
        document.getElementById("passwordError").innerText="Password must be at least 8 characters";
        valid=false;
    }

    if(password.value!==confirmPassword.value){
        document.getElementById("confirmError").innerText="Passwords do not match";
        valid=false;
    }

    if(valid){
        success.innerText="Registration Successful.";

        form.reset();
    }

});