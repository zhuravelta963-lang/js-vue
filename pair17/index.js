let form = document.querySelector('#register-form');
let userName = document.querySelector('#username');
let email = document.querySelector('#email');
let password = document.querySelector('#password');
let passwordConfirm = document.querySelector('#confirm-password');
let terms = document.querySelector('#terms');
let result = document.querySelector('#result');

function showError(input, errorId, message) {
    input.classList.remove('valid');
    input.classList.add('invalid');
    input.setAttribute('aria-invalid', 'true');
    document.querySelector(errorId).textContent = message;
    return false;
}
function showSuccess(input, errorId) {
    input.classList.remove('invalid');
    input.classList.add('valid');
    input.setAttribute('aria-invalid', 'true');
    document.querySelector(errorId).textContent = '';
    return true;
}
function validateName(){
    if(userName.value.trim.length < 2){
        return showError(userName, '#username-error', 'Введіть мінімум 2 символи');
    }
    return showError(userName);
}

function validateEmail(){
    if(email.value.trim() === ''){
        return showError(email, '#email-error', 'Введіть коректну пошту');
    }
    return showError(email);
}

function validatePassword(){
    if(password.value.trim() === '' || password.value.length < 8){
        return showError(password, '#password-error', 'Пароль мінімум 8 символів');
    }
    return showSuccess(password);
}

function validateConfirmPassword(){
    if(passwordConfirm.value.trim() === '' || passwordConfirm.value !== password.value){
        return showError(passwordConfirm, '#confirm-error', 'Паролі не співпадають')
    }
    return showSuccess(passwordConfirm);
}

form.addEventListener('submit', function(event){
    event.preventDefault();
    result.textContent = '';
})