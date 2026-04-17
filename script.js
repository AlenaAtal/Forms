function factorial() {
    let num = parseInt(document.getElementById("num").value);
    let result = document.getElementById("result");

    if (isNaN(num) || num < 0) {
        result.textContent = "Результат: введіть число від 0 і більше";
        return;
    }

    let fact = 1;

    for (let i = 1; i <= num; i++) {
        fact = fact * i;
    }

    result.textContent = "Результат: " + fact;
}

function checkAge() {
    let age = document.getElementById("age");
    let error = document.getElementById("ageError");

    if (age.value > 120) {
        error.textContent = "Вік не може бути більше 120";
    } else if (age.value < 0) {
        error.textContent = "Вік не може бути менше 0";
    } else {
        error.textContent = "";
    }
}

function togglePassword() {
    let pass = document.getElementById("pass");

    if (pass.type === "password") {
        pass.type = "text";
    } else {
        pass.type = "password";
    }
}