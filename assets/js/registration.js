const form = document.getElementById("registrationForm");
const pesan = document.getElementById("formMessage");
const tombol = form.querySelector("button");
const nomor = document.getElementById("phone");
const alasan = document.getElementById("reason");

const hitung = document.createElement("small");
alasan.parentElement.appendChild(hitung);
alasan.maxLength = 300;
hitung.textContent = "0/300";

alasan.addEventListener("input", function () {
  hitung.textContent = alasan.value.length + "/300";
});

if (pesan.textContent.includes("berhasil")) {
  pesan.style.color = "green";
} else if (pesan.textContent != "") {
  pesan.style.color = "red";
}

form.addEventListener("submit", function (e) {
  const hp = nomor.value.trim();

  if (isNaN(hp) || hp.length < 9) {
    e.preventDefault();
    alert("Nomor WhatsApp harus berupa angka minimal 9 digit");
    return;
  }

  if (hp.startsWith("0")) {
    nomor.value = "62" + hp.slice(1);
  }

  tombol.disabled = true;
  tombol.textContent = "Mengirim...";
});
