const form = document.getElementById("registerForm");

const name = document.getElementById("name");
const roll = document.getElementById("roll");
const email = document.getElementById("email");
const mobile = document.getElementById("mobile");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const department = document.getElementById("department");
const dob = document.getElementById("dob");

const success = document.getElementById("success");

function clearError(id){
    document.getElementById(id).innerText="";
}

function clearAllErrors(){

    clearError("nameError");
    clearError("rollError");
    clearError("emailError");
    clearError("mobileError");
    clearError("passwordError");
    clearError("confirmError");
    clearError("genderError");
    clearError("departmentError");
    clearError("dobError");

}

name.addEventListener("input",()=>clearError("nameError"));
roll.addEventListener("input",()=>clearError("rollError"));
email.addEventListener("input",()=>clearError("emailError"));
mobile.addEventListener("input",()=>clearError("mobileError"));
password.addEventListener("input",()=>clearError("passwordError"));
confirmPassword.addEventListener("input",()=>clearError("confirmError"));
department.addEventListener("change",()=>clearError("departmentError"));
dob.addEventListener("change",()=>clearError("dobError"));

document.querySelectorAll('input[name="gender"]').forEach(function(gender){
    gender.addEventListener("change",()=>{
        clearError("genderError");
    });
});

form.addEventListener("submit",function(event){

    event.preventDefault();

    let valid=true;

    success.innerText="";

    clearAllErrors();

    // Name
    if(name.value.trim()==""){
        document.getElementById("nameError").innerText="Full Name is required";
        valid=false;
    }

    // Roll Number
    if(!/^[A-Za-z0-9]+$/.test(roll.value)){
        document.getElementById("rollError").innerText="Only letters and numbers allowed";
        valid=false;
    }

    // Email
    const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email.value)){
        document.getElementById("emailError").innerText="Enter a valid Email";
        valid=false;
    }

    // Mobile
    if(!/^\d{10}$/.test(mobile.value)){
        document.getElementById("mobileError").innerText="Enter exactly 10 digits";
        valid=false;
    }

    // Password
    if(password.value.length<8){
        document.getElementById("passwordError").innerText="Minimum 8 characters required";
        valid=false;
    }

    // Confirm Password
    if(password.value!==confirmPassword.value){
        document.getElementById("confirmError").innerText="Passwords do not match";
        valid=false;
    }

    // Gender
    const gender=document.querySelector('input[name="gender"]:checked');

    if(!gender){
        document.getElementById("genderError").innerText="Select Gender";
        valid=false;
    }

    // Department
    if(department.value==""){
        document.getElementById("departmentError").innerText="Select Department";
        valid=false;
    }

    // Date of Birth
    if(dob.value==""){
        document.getElementById("dobError").innerText="Select Date of Birth";
        valid=false;
    }

    if(valid){

        success.innerText="Registration Successful.";

        form.reset();
    }

});