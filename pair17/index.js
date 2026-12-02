// let form = document.querySelector('#register-form');
// let userName = document.querySelector('#username');
// let email = document.querySelector('#email');
// let password = document.querySelector('#password');
// let passwordConfirm = document.querySelector('#confirm-password');
// let terms = document.querySelector('#terms');
// let result = document.querySelector('#result');
//
// function showError(input, errorId, message) {
//     input.classList.remove('valid');
//     input.classList.add('invalid');
//     input.setAttribute('aria-invalid', 'false');
//     document.querySelector(errorId).textContent = message;
//     return true;
// }
// function showSuccess(input, errorId) {
//     input.classList.remove('invalid');
//     input.classList.add('valid');
//     input.setAttribute('aria-invalid', 'true');
//     document.querySelector(errorId).textContent = '';
//     return false;
// }
// function validateName(){
//     if(userName.value.trim().length < 2){
//         return showError(userName, '#username-error', 'Введіть мінімум 2 символи');
//     }
//     return showError(userName, '#username-error');
// }
//
// function validateEmail(){
//     if(email.value.trim() === ''){
//         return showError(email, '#email-error', 'Введіть коректну пошту');
//     }
//     return showError(email, '#email-error');
// }
//
// function validatePassword(){
//     if(password.value.trim() === '' || password.value.length < 8){
//         return showError(password, '#password-error', 'Пароль мінімум 8 символів');
//     }
//     return showSuccess(password, '#password-error');
// }
//
// function validateConfirmPassword(){
//     if(passwordConfirm.value.trim() === '' || passwordConfirm.value !== password.value){
//         return showError(passwordConfirm, '#confirm-error', 'Паролі не співпадають')
//     }
//     return showSuccess(passwordConfirm, '#confirm-error');
// }
//
// function validateTerms(){
//     if(!terms.checked){
//         return showError(terms, '#terms-error', "Потрібно погодитись з умовами");
//     }
//     return showSuccess(terms, '#terms-error');
// }
//
// form.addEventListener('submit', function(event){
//     event.preventDefault();
//     result.textContent = '';
//
//     let nameOK = validateName();
//     let emailOK = validateEmail();
//     let passwordOK = validatePassword(passwordOK);
//     let confirmPasswordOK = validateConfirmPassword();
//     let termsOK = validateTerms();
//
//     if(nameOK && emailOK && passwordOK && confirmPasswordOK && confirmPasswordOK){
//         result.textContent = `Вітаємо, ${userName.value.trim()}! Форму успішно заповнено!`
//     }
//     else{
//         form.querySelector('.invalid').focus();
//     }
// });
//
// userName.addEventListener('input', function(){
//     result.textContent = '';
//     validateName();
// })
//
// email.addEventListener('input', function(){
//     result.textContent = '';
//     validateEmail();
// })
// password.addEventListener('input', function(){
//     result.textContent = '';
//     validatePassword();
// });
//
// passwordConfirm.addEventListener('input', function(){
//     result.textContent = '';
//     validateConfirmPassword();
// })
//
// terms.addEventListener('input', function(){
//     result.textContent = '';
//     validateTerms();
// });
//
// let togglePassword = document.querySelector('#toggle-password');
// togglePassword.addEventListener('click', function(){
//     if(password.type === 'password'){
//         password.type = 'text';
//         togglePassword.textContent = 'Сховати';
//     }
//     else{
//         password.type = 'password';
//         togglePassword.textContent = 'Показати';
//     }
// });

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
    return false; // Повертаємо false, оскільки валідація не пройдена
}

function showSuccess(input, errorId) {
    input.classList.remove('invalid');
    input.classList.add('valid');
    input.setAttribute('aria-invalid', 'false');
    document.querySelector(errorId).textContent = '';
    return true; // Повертаємо true, оскільки валідація успішна
}

function validateName() {
    if (userName.value.trim().length < 2) {
        return showError(userName, '#username-error', 'Введіть мінімум 2 символи');
    }
    return showSuccess(userName, '#username-error');
}

function validateEmail() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.value.trim() === '' || !emailRegex.test(email.value)) {
        return showError(email, '#email-error', 'Введіть коректну пошту');
    }
    return showSuccess(email, '#email-error');
}

function validatePassword() {
    if (password.value.trim() === '' || password.value.length < 8) {
        return showError(password, '#password-error', 'Пароль мінімум 8 символів');
    }
    return showSuccess(password, '#password-error');
}

function validateConfirmPassword() {
    if (passwordConfirm.value.trim() === '' || passwordConfirm.value !== password.value) {
        return showError(passwordConfirm, '#confirm-error', 'Паролі не співпадають');
    }
    return showSuccess(passwordConfirm, '#confirm-error');
}

function validateTerms() {
    if (!terms.checked) {
        return showError(terms, '#terms-error', "Потрібно погодитись з умовами");
    }
    return showSuccess(terms, '#terms-error');
}

form.addEventListener('submit', function(event) {
    event.preventDefault();
    result.textContent = '';

    let nameOK = validateName();
    let emailOK = validateEmail();
    let passwordOK = validatePassword();
    let confirmPasswordOK = validateConfirmPassword();
    let termsOK = validateTerms();

    if (nameOK && emailOK && passwordOK && confirmPasswordOK && termsOK) {
        result.textContent = `Вітаємо, ${userName.value.trim()}! Форму успішно заповнено!`;
        result.style.color = '#73ff9c';
    } else {
        result.style.color = '#f4b4b4';
        let firstInvalid = form.querySelector('.invalid');
        if (firstInvalid) {
            firstInvalid.focus();
        }
    }
});

userName.addEventListener('input', function() {
    result.textContent = '';
    validateName();
});

email.addEventListener('input', function() {
    result.textContent = '';
    validateEmail();
});

password.addEventListener('input', function() {
    result.textContent = '';
    validatePassword();
    if(passwordConfirm.value.trim() !== '') {
        validateConfirmPassword();
    }
});

passwordConfirm.addEventListener('input', function() {
    result.textContent = '';
    validateConfirmPassword();
});

terms.addEventListener('change', function() {
    result.textContent = '';
    validateTerms();
});

let togglePassword = document.querySelector('#toggle-password');
togglePassword.addEventListener('click', function() {
    if (password.type === 'password') {
        password.type = 'text';
        togglePassword.textContent = '🙈';
    } else {
        password.type = 'password';
        togglePassword.textContent = '👁';
    }
});
