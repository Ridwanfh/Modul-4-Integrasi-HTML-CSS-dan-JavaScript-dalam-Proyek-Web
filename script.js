window.addEventListener("DOMContentLoaded", (event) => {
  alert("Selamat Datang di Situs Web Sederhana");

  const contactForm = document.getElementById("contactForm");

  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const nama = document.getElementById("nama");
    const email = document.getElementById("email");

    const namaError = document.getElementById("namaError");
    const emailError = document.getElementById("emailError");

    namaError.textContent = "";
    emailError.textContent = "";

    let isValid = true;

    if (nama.value.trim() === "") {
      namaError.textContent = "Nama tidak boleh kosong.";
      isValid = false;
    }

    if (email.value.trim() === "") {
      emailError.textContent = "Email tidak boleh kosong.";
      isValid = false;
    } else if (!isValidEmail(email.value)) {
      emailError.textContent = "Format email tidak valid.";
      isValid = false;
    }

    if (isValid) {
      alert("Formulir berhasil dikirim!");
      contactForm.reset();
    }
  });

  function isValidEmail(email) {
    const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    return regex.test(email);
  }
});
