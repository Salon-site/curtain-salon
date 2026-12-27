"use strict";

const form = document.querySelector("#request");
const fields = document.querySelector("#fields");
const result = document.querySelector("#result");
const phone = document.querySelector("#phone");
const space = document.querySelector("#space");
const bookingTitle = document.querySelector("#booking-title");
const hints = {
  home: "Например, хочется сохранить дневной свет в гостиной.",
  hotel: "Например, нужно затемнить номера.",
  restaurant: "Например, важен простой уход за шторами в зале.",
};

function updateMode() {
  const measuring = form.elements.mode.value === "measure";
  document.querySelector("#area-row").hidden = !measuring;
  document.querySelector("#area").disabled = !measuring;
  document.querySelector("#mode-hint").textContent = measuring
    ? "Для замера достаточно указать город или район. Адрес и время согласуем при звонке."
    : "Расскажите, для какого помещения выбираете шторы. Телефон нужен для ответа на ваш вопрос.";
}

function updateSpace() {
  document.querySelector("#details-hint").textContent = hints[space.value]
    ?? "Например, сколько окон вы хотите оформить.";
}

function validatePhone() {
  const raw = phone.value.trim();
  const count = raw.replace(/\D/g, "").length;
  const valid = /^\+?[\d\s()\-]+$/.test(raw) && count >= 10 && count <= 15;
  phone.setCustomValidity(phone.value && !valid ? "Введите номер телефона с кодом, от 10 до 15 цифр." : "");
}

function showForm(mode) {
  form.hidden = false;
  result.hidden = true;
  form.elements.mode.value = mode;
  updateMode();
}

for (const link of document.querySelectorAll("[data-mode]")) {
  link.addEventListener("click", () => {
    showForm(link.dataset.mode);
    bookingTitle.focus({preventScroll: true});
  });
}
form.elements.mode.forEach(radio => radio.addEventListener("change", updateMode));
space.addEventListener("change", updateSpace);
phone.addEventListener("input", validatePhone);
form.addEventListener("submit", event => {
  event.preventDefault();
  validatePhone();
  if (!form.reportValidity()) return;
  const measuring = form.elements.mode.value === "measure";
  document.querySelector("#confirmation").textContent = measuring
    ? "Спасибо, заявка получена. Мы свяжемся с вами, чтобы согласовать адрес и время замера."
    : "Спасибо, заявка получена. Мы свяжемся с вами, чтобы обсудить ваш проект.";
  form.reset();
  phone.setCustomValidity("");
  updateSpace();
  form.hidden = true;
  result.hidden = false;
  document.querySelector("#result-title").focus();
});
document.querySelector("#again").addEventListener("click", () => {
  showForm("consult");
  form.querySelector("input:checked").focus();
});
fields.disabled = false;
updateMode();
updateSpace();
