var userName =document.getElementById("userName")
var email =document.getElementById("email")
var age =document.getElementById("age")
var password =document.getElementById("password")
var contactno=document.getElementById("contactno")
var cnicNo=document.getElementById("cnicNo")


var usernameError =document.getElementById("usernameError")
var emailError =document.getElementById("emailError")
var ageError =document.getElementById("ageError")
var passwordError =document.getElementById("passwordError")
var contactnoError =document.getElementById("contactnoError")

function submit(){
    var hasError=false;
    if(userName.value ==""){
        usernameError.innerText="Please enter your username";
        hasError=true;
         }
         else if(userName.value.length<5){
            usernameError.innerText="must greater then 5";
              hasError=true;
         }
        else{
            usernameError.innerText="";
            hasError=false;
        }
        if(email.value==""){
            emailError.innerText="please enter your email ";
              hasError=true;
        }
        else if(!email.value.includes("@")){
            emailError.innerText="please enter valid email";
              hasError=true;
        }
        else{
            emailError.innerText="";
             hasError=false;
        }
        if(age.value==0){
            ageError.innerText="please enter your age";
              hasError=true;
        }
        else if(age.value.length>18){
            ageError.innerText="not able to cnic";
              hasError=true;
        }
        else{
            ageError.innerText="";
             hasError=false;
        }
        if(password.value==""){
            passwordError.innerText="please enter your pass";
              hasError=true;
        }
        else if(password.value.length<8){
            passwordError.innerText="must greater then 8";
              hasError=true;
        }
        else{
            passwordError.innerText="";
             hasError=false;
        }
        if(contactno.value==0){
            contactnoError.innerText="please enter your num";
              hasError=true;
        }
        else if(contactno.value.length<11){
            contactno.innerText="must greater then 11";
              hasError=true;
        }
        else{
            contactnoError.innerText="";
             hasError=false
        }
        if(hasError==false){
            var a = (Math.random()*10000000000000).toFixed(0)
            var cnic =a.toString().substring(0,4)+"-"+a.toString().substring(4,12)+"-"+a.toString().substring(12)
           
            
            cnicNo.value=cnic
        }


}