const fileInput = document.getElementById("fileInput");
const avatar = document.getElementById("avatar");

fileInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(event) {
      avatar.src = event.target.result;
    };
    reader.readAsDataURL(file);
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const savedName = localStorage.getItem("username");
  if (savedName) {
    document.getElementById("username").innerText = savedName;
  }
});

document.getElementById("profileIcon").addEventListener("click", () => {
  alert("Profil sozlamalari tez kunda qo'shiladi 🚀");
});