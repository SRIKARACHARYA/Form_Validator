const form = document.getElementById("form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const password2 = document.getElementById("password2");
// show input error message
function showError(input, message) {
  const formControl = input.parentElement;
  formControl.className = "form-control error";
  const small = formControl.querySelector("small");
  small.innerText = message;
}

// show success outline
function showSuccess(input, message) {
  const formControl = input.parentElement;
  formControl.className = "form-control success";
  const small = formControl.querySelector("small");
  small.innerText = message;
}
// check email is valid
function isValidEmail(email) {
  const re =
    /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i;
  return re.test(string(email).toLowerCase());
}

// check required feilds
function checkRequired(inputArr) {
  inputArr.forEach(function (input) {
    // console.log(input.value);
    if (input.value.trim() === "") {
      showError(input, `${input.id}Is Required`);
    } else {
      showSuccess(input);
    }
  });
}
// event Listeners
form.addEventListener("submit", function (e) {
  e.preventDefault();

  checkRequired([username, email, password, password2]);

  //   console.log("submit");
  //   console.log(username.value);
  //   if (username.value === "") {
  //     showError(username, "Username is required");
  //   } else {
  //     showSuccess(username, "Success");
  //   }

  //   if (email.value === "") {
  //     showError(email, "email is required");
  //   } else if (isValidEmail(email)) {
  //     showError(email, "email is not Valid");
  //   } else {
  //     showSuccess(email, "Success");
  //   }

  //   if (password.value === "") {
  //     showError(password, "password is required");
  //   } else {
  //     showSuccess(password, "Success");
  //   }

  //   if (password2.value === "") {
  //     showError(password2, "Password not matched");
  //   } else {
  //     showSuccess(password2, "Success");
  //   }
});
