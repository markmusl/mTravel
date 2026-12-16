import { user } from "./account-test.js";

export function initRegister() {
  const form = document.querySelector("#registerForm");
  if (!form) return; // на другой странице формы нет — ничего не делаем

  const stepEmail = form.querySelector(".login-step-1");
  const stepPassword = form.querySelector(".login-step-2");
  const stepRegister = form.querySelector(".registration-section");
  const message = form.querySelector("#formMessage");

  let step = "email"; // "email" | "password" | "register"

  // показывает нужный шаг и прячет остальные
  function showStep(name) {
    step = name;
    stepEmail.classList.toggle("hidden", name !== "email");
    stepPassword.classList.toggle("hidden", name !== "password");
    stepRegister.classList.toggle("hidden", name !== "register");
  }

  // шаг 1: есть ли такой пользователь?
  function checkEmail() {
    const email = form
      .querySelector("#emailVerification")
      .value.trim()
      .toLowerCase();

    if (!email) {
      message.textContent = "digita o teu email.";
    } else if (email === user.email) {
      form.querySelector("#welcomeName").textContent = user.name;
      showStep("password");
    } else {
      form.querySelector("#regEmail").value = email; // email уже введён — не просим второй раз
      showStep("register");
    }
  }

  // шаг 2: правильный ли пароль?
  function checkPassword() {
    const password = form.querySelector("#loginPassword").value;

    if (password === user.password) {
      message.textContent = `bem-vindo de volta, ${user.name}!`;
    } else {
      message.textContent = "password errada.";
    }
  }

  // шаг 3: создание аккаунта
  function createAccount() {
    const name = form.querySelector("#regName").value.trim();
    const email = form.querySelector("#regEmail").value.trim();
    const password = form.querySelector("#regPassword").value;
    const confirmation = form.querySelector("#regPasswordConfirmation").value;

    if (!name || !email || !password) {
      message.textContent = "preenche todos os campos.";
    } else if (password !== confirmation) {
      message.textContent = "as passwords não coincidem.";
    } else {
      message.textContent = `conta criada, ${name}!`;
    }
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault(); // не перезагружать страницу
    message.textContent = "";

    if (step === "email") checkEmail();
    else if (step === "password") checkPassword();
    else createAccount();
  });
}
