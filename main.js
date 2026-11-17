// Mengatur menu navigasi pada layar kecil
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
    menuButton.addEventListener("click", function () {
        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");
        menuButton.setAttribute("aria-expanded", isOpen);
    });
}

// Memberi efek muncul saat bagian halaman terlihat
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach(function (element) {
        observer.observe(element);
    });
} else {
    revealElements.forEach(function (element) {
        element.classList.add("show");
    });
}

// Contoh penanganan formulir pendaftaran di sisi browser.
// Data belum dikirim ke server atau database.
const registrationForm = document.querySelector("#registrationForm");
const formMessage = document.querySelector("#formMessage");

if (registrationForm && formMessage) {
    registrationForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!registrationForm.checkValidity()) {
            registrationForm.reportValidity();
            return;
        }

        formMessage.textContent =
            "Data berhasil diperiksa di browser. Hubungkan formulir ke server atau layanan penyimpanan agar pendaftaran benar-benar tersimpan.";
        registrationForm.reset();
    });
}
