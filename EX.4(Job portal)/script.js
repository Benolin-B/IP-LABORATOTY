document.getElementById("registrationForm").addEventListener("submit",function(e){

e.preventDefault();

let valid=true;

// Clear old messages

document.getElementById("fullNameError").textContent="";
document.getElementById("emailError").textContent="";
document.getElementById("phoneError").textContent="";
document.getElementById("passwordError").textContent="";
document.getElementById("jobTitleError").textContent="";
document.getElementById("experienceError").textContent="";
document.getElementById("linkedinError").textContent="";
document.getElementById("resumeFileError").textContent="";
document.getElementById("successMsg").textContent="";

const namePattern=/^[A-Za-z ]+$/;
const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern=/^[0-9]{10}$/;
const linkedinPattern=/^https:\/\/(www\.)?linkedin\.com\/.*$/i;
const filePattern=/(\.pdf|\.doc|\.docx)$/i;


// Name

let name=document.getElementById("fullName").value.trim();

if(name==""){
document.getElementById("fullNameError").textContent="Enter Full Name";
valid=false;
}
else if(!namePattern.test(name)){
document.getElementById("fullNameError").textContent="Only alphabets allowed";
valid=false;
}


// Email

let email=document.getElementById("email").value.trim();

if(email==""){
document.getElementById("emailError").textContent="Enter Email";
valid=false;
}
else if(!emailPattern.test(email)){
document.getElementById("emailError").textContent="Invalid Email";
valid=false;
}


// Phone

let phone=document.getElementById("phone").value.trim();

if(phone==""){
document.getElementById("phoneError").textContent="Enter Phone Number";
valid=false;
}
else if(!phonePattern.test(phone)){
document.getElementById("phoneError").textContent="Phone must contain 10 digits";
valid=false;
}


// Password

let password=document.getElementById("password").value;

if(password==""){
document.getElementById("passwordError").textContent="Enter Password";
valid=false;
}
else if(password.length<6){
document.getElementById("passwordError").textContent="Minimum 6 characters";
valid=false;
}


// Job Role

let job=document.getElementById("jobTitle").value.trim();

if(job==""){
document.getElementById("jobTitleError").textContent="Enter Job Role";
valid=false;
}


// Experience

let exp=document.getElementById("experience").value;

if(exp==""){
document.getElementById("experienceError").textContent="Enter Experience";
valid=false;
}
else if(exp<0){
document.getElementById("experienceError").textContent="Invalid Experience";
valid=false;
}


// LinkedIn

let linkedin=document.getElementById("linkedin").value.trim();

if(linkedin==""){
document.getElementById("linkedinError").textContent="Enter LinkedIn Profile";
valid=false;
}
else if(!linkedinPattern.test(linkedin)){
document.getElementById("linkedinError").textContent="Invalid LinkedIn URL";
valid=false;
}


// Resume

let resume=document.getElementById("resumeFile").value;

if(resume==""){
document.getElementById("resumeFileError").textContent="Upload Resume";
valid=false;
}
else if(!filePattern.test(resume)){
document.getElementById("resumeFileError").textContent="Only PDF/DOC/DOCX allowed";
valid=false;
}


if(valid){

document.getElementById("successMsg").textContent="Registration Successful!";

document.getElementById("registrationForm").reset();

}

});