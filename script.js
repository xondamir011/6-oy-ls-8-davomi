const inputName = document.getElementById("inputname");
const inputPassword = document.getElementById("inputpassword");
const sentBtn = document.getElementById("sentbtn");
const langSelect = document.getElementById("langSelect");

const texts = {
    uz: {
        subtitle: "Offerta imzolash",
        welcome: "Spacega xush kelibsiz",
        student: "O’quvchiman",
        parent: "Ota-onaman",
        qr: "QR code orqali kirish",
        confirm: "Tasdiqlash"
    },
    ru: {
        subtitle: "Подписание оферты",
        welcome: "Добро пожаловать в Space",
        student: "Я ученик",
        parent: "Я родитель",
        qr: "Войти через QR код",
        confirm: "Подтвердить"
    },
    en: {
        subtitle: "Sign the offer",
        welcome: "Welcome to Space",
        student: "I am a student",
        parent: "I am a parent",
        qr: "Login with QR code",
        confirm: "Confirm"
    }
};

langSelect.addEventListener("change", () => {
    const currentLang = langSelect.value;

    document.getElementById("formSubtitle").textContent = texts[currentLang].subtitle;
    document.getElementById("welcome").textContent = texts[currentLang].welcome;
    document.getElementById("student").textContent = texts[currentLang].student;
    document.getElementById("parent").textContent = texts[currentLang].parent;
    document.getElementById("qrtext").textContent = texts[currentLang].qr;
    sentBtn.textContent = texts[currentLang].confirm;
});

function checkInputs() {
    if (inputName.value.trim() !== "" && inputPassword.value.trim() !== "") {
        sentBtn.disabled = false;
    } else {
        sentBtn.disabled = true;
    }
}

inputName.addEventListener("input", checkInputs);
inputPassword.addEventListener("input", checkInputs);

sentBtn.addEventListener("click", () => {
    window.location.href = "home.html";
});


document.getElementById("loginBtn").addEventListener("click", () => {
      const name = document.getElementById("username").value.trim();
      const password = document.getElementById("inputpassword").value.trim();

      if (name && password) {
        localStorage.setItem("username", name); // ismni saqlash
        window.location.href = "home.html"; // home sahifaga o‘tish
      } else {
        alert("Iltimos ism va parolni to‘ldiring!");
      }
    });