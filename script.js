function validateForm(){

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let message=document.getElementById("message").value;

if(name=="" || email=="" || message==""){
alert("الرجاء تعبئة جميع المدخلات");
return false;
}

alert("تم ارسال الرسالة بنجاح");
return true;

}