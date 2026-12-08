const button = document.getElementById("change");
const message = document.getElementById("message");

button.addEventListener("click", () => {
  message.textContent = "تمام، الجافاسكريبت غيّر النص.";
});
