const formData = document.querySelector('#form')
const Name = document.querySelector('#name');
const Email = document.querySelector('#email');
const Password = document.querySelector('#password');
const confirmPassword = document.querySelector('#confirmpassword');
const msg = document.querySelector('#msg'); 
const eye = document.querySelector('#eye');


formData.addEventListener('submit' , SubmitForm);

function SubmitForm(e) {
    e.preventDefault();

    if(Name.value === "" || Email.value === "" || Password.value === "" || confirmPassword.value === ""){
    msg.textContent = 'All fields are requried';
    msg.style.color = 'red';
        
    }else if(Password.value.length && confirmPassword.value.length < 6 ){
        msg.textContent = 'use valid password';
          msg.style.color = 'red';

    }else if(Password.value != confirmPassword.value){
        msg.textContent = 'Passwords is not matched';
        // Password.style.border = '2px solid red'
          msg.style.color = 'red';

    }else{
        msg.textContent = 'Successful submitted';
        msg.style.color = 'green';
     
    }
     Name.value = "";
     Email.value = "";
     Password.value = "";
     confirmPassword.value = "";
     msg.textContent = "";
    

    

};
  

eye.addEventListener('click', () => {
    if(Password.type === "password"){
        // it change password from dots to text 
        Password.type = "text";
            eye.classList.remove('fa-eye-slash');
        eye.classList.add('fa-eye');
        
    


    }else{
        Password.type = "password";
            eye.classList.remove('fa-eye');
        eye.classList.add('fa-eye-slash');
    
    }
});
