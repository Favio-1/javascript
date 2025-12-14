let fullname = prompt("Enter your fullname")
while (validatefullname(fullname) == false) {
    fullname = prompt("fullname not valid. please enter a valid fullname")
}

let email = prompt("Enter your email")
while (validateemail(email) == false) {
    email = prompt("email not valid. please enter a valid email")
}

let password = prompt("Enter your password")
while (validatepassword(password) == false) {
    password = prompt("password not valid. please enter a valid password")
}

let passwordconfirm = prompt("Confirm your password")
while (passwordconfirm !== password) {
    passwordconfirm = prompt("password incorrect. confirm your password again")
}

let age = prompt("Confirm your age")
while (validateage(age) == false) {
    age = prompt("age is not valid. please enter a valid age")
}

console.log(fullname, email, password, passwordconfirm, age)


alert("you have come to the end of this! goodbye")


function validatefullname(fullname) {
    if (fullname == null) {
        return false
    }
    if (fullname < 2) {
        return false
    }else {
        return true
    }
}

function validateemail(email) {
    if (email.includes("@") && email.includes(".")) {
        return true
    }
    else {
        return false
    }
}

function validatepassword(password) {
    if (password == null) {
        return false
    }
    if (password.length > 6) {
        return false
    }else {
        return true
    }
}

function validateage(age) {
    if (age == null) {
        return false
    }
    if (age.length = 18) {
        return true
    }else {
        return false
    }
} 