const button = document.querySelector(".buttongen");
const inpu = document.getElementById("input");
const copyIcon = document.querySelector(".fa-copy");
const alerte = document.querySelector(".alert-container");

button.addEventListener("click", () => {
  createPassord();
});

copyIcon.addEventListener("click", () => {
  copyPassword();
  if ((inpu.value)) {
    alerte.classList.remove("active");
    setTimeout(() => {
      alerte.classList.add("active");
    }, 2000);
  }
});

createPassord = () => {
  const chars =
    "1234567890abcdefghijklmnopqrstuvwxyz!@#$%¨&*()_+`{^}?:>ABCDFGHIJKLMNOPRSTUVWXYZ";
  const passwordLength = 12;
  let password = "";
  for (let index = 0; index < passwordLength; index++) {
    const randomNuber = Math.floor(Math.random() * chars.length);
    password += chars[randomNuber];
}

  inpu.value = password;
  alerte.innerText = password + " copiado";
};

copyPassword = () => {
  inpu.select();
  inpu.setSelectionRange(0, 9999);
  navigator.clipboard.writeText(inpu.value);
};
