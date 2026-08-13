document.querySelector("#contact-form").addEventListener("submit", function (event) {
  event.preventDefault();
  document.querySelector("#form-message").textContent = "Форма демонстрационная: данные никуда не отправляются.";
});
