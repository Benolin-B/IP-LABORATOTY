document.getElementById("registrationForm").addEventListener("submit",function(e){

e.preventDefault();

let isValid=true;

// Clear previous messages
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

// Full Name
let fullName=document.getElementById("fullName").value.trim();
if(fullName==""){
document.getElementById("fullNameError").textContent="Full Name is required";
isValid=false;
}
else if(!namePattern.test(fullName)){
document.getElementById("fullNameError").textContent="Only alphabets are allowed";
isValid=false;
}

// Email
let email=document.getElementById("email").value.trim();
if(email==""){
document.getElementById("emailError").textContent="Email is required";
isValid=false;
}
else if(!emailPattern.test(email)){
document.getElementById("emailError").textContent="Enter a valid Email";
isValid=false;
}

// Phone
let phone=document.getElementById("phone").value.trim();
if(phone==""){
document.getElementById("phoneError").textContent="Phone Number is required";
isValid=false;
}
else if(!phonePattern.test(phone)){
document.getElementById("phoneError").textContent="Enter a valid 10-digit Phone Number";
isValid=false;
}

// Password
let password=document.getElementById("password").value;
if(password==""){
document.getElementById("passwordError").textContent="Password is required";
isValid=false;
}
else if(password.length<6){
document.getElementById("passwordError").textContent="Password must be at least 6 characters";
isValid=false;
}

// Job Title
let jobTitle=document.getElementById("jobTitle").value.trim();
if(jobTitle==""){
document.getElementById("jobTitleError").textContent="Job Role is required";
isValid=false;
}

// Experience
let experience=document.getElementById("experience").value;
if(experience==""){
document.getElementById("experienceError").textContent="Experience is required";
isValid=false;
}
else if(experience<0){
document.getElementById("experienceError").textContent="Experience cannot be negative";
isValid=false;
}

// LinkedIn
let linkedin=document.getElementById("linkedin").value.trim();
if(linkedin==""){
document.getElementById("linkedinError").textContent="LinkedIn Profile is required";
isValid=false;
}
else if(!linkedinPattern.test(linkedin)){
document.getElementById("linkedinError").textContent="Enter a valid LinkedIn URL";
isValid=false;
}

// Resume
let resume=document.getElementById("resumeFile").value;
if(resume==""){
document.getElementById("resumeFileError").textContent="Please upload your Resume";
isValid=false;
}
else if(!filePattern.test(resume)){
document.getElementById("resumeFileError").textContent="Only PDF, DOC or DOCX files are allowed";
isValid=false;
}

if(isValid){
document.getElementById("successMsg").textContent="Registration Successful!";
document.getElementById("registrationForm").reset();
}

});