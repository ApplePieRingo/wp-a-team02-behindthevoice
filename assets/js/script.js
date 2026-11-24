const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");
    menuButton.setAttribute("aria-expanded", isOpen);
  });
}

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
"use strict";
const SITE_CONFIG = {
    hero: {
        label: "SEMINAR MUSIK DIGITAL",
        titleFirst: "BEHIND",
        titleSecond: "THE VOICE",
        description:
            "Understanding the Difference Between Vocaloid and AI-Generated Music. Mari mengenal teknologi di balik suara digital dan perkembangan musik masa kini.",
        date: "Isi tanggal seminar",
        time: "Isi waktu seminar",
        location: "Isi lokasi seminar",
        // Isi dengan alamat gambar jika ingin memakai gambar latar.
        // Contoh: "assets/images/hero.jpg"
        image: ""
    },

    speakers: [
        {
            name: "Nama Pembicara 1",
            role: "Isi jabatan atau bidang keahlian pembicara.",
            image: ""
        },
        {
            name: "Nama Pembicara 2",
            role: "Isi jabatan atau bidang keahlian pembicara.",
            image: ""
        },
        {
            name: "Nama Moderator",
            role: "Moderator seminar.",
            image: ""
        }
    ],

    schedule: [
        {
            time: "08.00",
            title: "Registrasi Peserta",
            description: "Penerimaan dan pencatatan peserta seminar."
        },
        {
            time: "08.30",
            title: "Pembukaan",
            description: "Pembukaan acara dan sambutan panitia."
        },
        {
            time: "09.00",
            title: "Pemaparan Materi",
            description: "Pengenalan Vocaloid dan AI-Generated Music."
        },
        {
            time: "10.30",
            title: "Diskusi dan Tanya Jawab",
            description: "Sesi interaksi bersama pembicara."
        },
        {
            time: "11.00",
            title: "Penutup",
            description: "Kesimpulan dan penutupan seminar."
        }
    ],

    contacts: [
        {
            title: "Email",
            value: "isi-email-panitia@example.com",
            link: "mailto:isi-email-panitia@example.com"
        },
        {
            title: "WhatsApp",
            value: "Isi nomor WhatsApp panitia",
            link: ""
        },
        {
            title: "Instagram",
            value: "@username_panitia",
            link: ""
        }
    ],

    footer: {
        description:
            "Understanding the Difference Between Vocaloid and AI-Generated Music.",
        copyright: "BEHIND THE VOICE"
    }
};


// Membuat elemen HTML dengan aman menggunakan textContent.
function createElement(tagName, className, text) {
    const element = document.createElement(tagName);

    if (className) {
        element.className = className;
    }

    if (text !== undefined && text !== null) {
        element.textContent = text;
    }

    return element;
}

// Mengambil nama file halaman yang sedang dibuka.
function getCurrentPage() {
    const fileName = window.location.pathname.split("/").pop();
    return fileName || "index.html";
}


function setupNavigation() {
    const menuButton = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");
    const currentPage = getCurrentPage();

    // Memberi tanda pada menu sesuai halaman yang sedang dibuka.
    document.querySelectorAll(".nav-links a").forEach((link) => {
        const linkPage = link.getAttribute("href");

        if (linkPage && linkPage.split("/").pop() === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }
    });

    if (!menuButton || !navLinks) return;

    // Membuka dan menutup menu pada layar kecil.
    menuButton.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");

        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Tutup menu" : "Buka menu"
        );
        menuButton.textContent = isOpen ? "✕" : "☰";
    });

    // Menutup menu setelah salah satu tautan dipilih.
    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Buka menu");
            menuButton.textContent = "☰";
        });
    });

    // Menutup menu jika pengguna menekan tombol Escape.
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            navLinks.classList.remove("active");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.textContent = "☰";
        }
    });
}


function setupHero() {
    const hero = document.querySelector(".hero");
    if (!hero) return;

    const label = hero.querySelector(".hero-label");
    const heading = hero.querySelector("h1");
    const description = hero.querySelector(".hero-content > p");
    const infoItems = hero.querySelectorAll(".event-info-item");

    if (label) label.textContent = SITE_CONFIG.hero.label;

    if (heading) {
        heading.replaceChildren();

        heading.append(
            document.createTextNode(SITE_CONFIG.hero.titleFirst + " ")
        );

        const highlightedText = createElement(
            "span",
            "",
            SITE_CONFIG.hero.titleSecond
        );

        heading.append(highlightedText);
    }

    if (description) {
        description.textContent = SITE_CONFIG.hero.description;
    }

    const eventValues = [
        SITE_CONFIG.hero.date,
        SITE_CONFIG.hero.time,
        SITE_CONFIG.hero.location
    ];

    infoItems.forEach((item, index) => {
        const value = item.querySelector("span");

        if (value && eventValues[index] !== undefined) {
            value.textContent = eventValues[index];
        }
    });

    // Gambar latar bersifat opsional.
    if (SITE_CONFIG.hero.image) {
        hero.style.backgroundImage =
            `linear-gradient(rgba(7,8,22,.55), rgba(7,8,22,.75)), url("${SITE_CONFIG.hero.image}")`;
        hero.style.backgroundSize = "cover";
        hero.style.backgroundPosition = "center";
    }
}



function setupSpeakers() {
    const speakerGrid = document.querySelector(".speaker-grid");
    if (!speakerGrid) return;

    speakerGrid.replaceChildren();

    SITE_CONFIG.speakers.forEach((speaker) => {
        const card = createElement("article", "speaker-card");

        if (speaker.image) {
            const image = createElement("img");
            image.src = speaker.image;
            image.alt = `Foto ${speaker.name}`;
            image.loading = "lazy";
            card.append(image);
        }

        const info = createElement("div", "speaker-info");
        const name = createElement("h3", "", speaker.name);
        const role = createElement("p", "", speaker.role);

        info.append(name, role);
        card.append(info);
        speakerGrid.append(card);
    });
}


function setupSchedule() {
    const scheduleContainer = document.querySelector(".schedule");
    if (!scheduleContainer) return;

    scheduleContainer.replaceChildren();

    SITE_CONFIG.schedule.forEach((activity) => {
        const item = createElement("div", "schedule-item");
        const time = createElement("time", "", activity.time);
        const content = createElement("div");
        const title = createElement("h3", "", activity.title);
        const description = createElement(
            "p",
            "",
            activity.description
        );

        content.append(title, description);
        item.append(time, content);
        scheduleContainer.append(item);
    });
}

function setupContacts() {
    const contactGrid = document.querySelector(".contact-grid");
    if (!contactGrid) return;

    contactGrid.replaceChildren();

    SITE_CONFIG.contacts.forEach((contact) => {
        const card = createElement("article", "contact-card");
        const title = createElement("h3", "", contact.title);

        let valueElement;

        if (contact.link) {
            valueElement = createElement("a", "", contact.value);
            valueElement.href = contact.link;
        } else {
            valueElement = createElement("p", "", contact.value);
        }

        card.append(title, valueElement);
        contactGrid.append(card);
    });
}

function setupRevealAnimation() {
    const revealElements = document.querySelectorAll(".reveal");

    // Jika browser tidak mendukung IntersectionObserver,
    // tampilkan semua konten agar tidak tersembunyi.
    if (!("IntersectionObserver" in window)) {
        revealElements.forEach((element) => {
            element.classList.add("show");
        });
        return;
    }

    const observer = new IntersectionObserver(
        (entries, currentObserver) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    currentObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach((element) => observer.observe(element));
}

function setupFooter() {
    const footerBottom = document.querySelector(".footer-bottom");
    if (!footerBottom) return;

    const year = new Date().getFullYear();

    footerBottom.textContent =
        `© ${year} ${SITE_CONFIG.footer.copyright}. All rights reserved.`;

    const footerDescription = document.querySelector(
        ".site-footer .footer-content .section-description"
    );

    if (footerDescription) {
        footerDescription.textContent = SITE_CONFIG.footer.description;
    }
}


function setupFormValidation() {
    const forms = document.querySelectorAll("form[data-validate]");

    forms.forEach((form) => {
        form.addEventListener("submit", (event) => {
            if (!form.checkValidity()) {
                event.preventDefault();
                form.reportValidity();
                return;
            }

            // Jangan menghalangi pengiriman form ke server.
            // Pesan ini hanya contoh untuk formulir demo.
            const message = form.querySelector("[data-form-message]");

            if (message && form.dataset.demo === "true") {
                event.preventDefault();
                message.textContent =
                    "Formulir berhasil diperiksa. Ini masih mode demo.";
                message.setAttribute("role", "status");
                form.reset();
            }
        });
    });
}


document.addEventListener("DOMContentLoaded", () => {
    setupNavigation();
    setupHero();
    setupSpeakers();
    setupSchedule();
    setupContacts();
    setupRevealAnimation();
    setupFooter();
    setupFormValidation();

    console.log("BEHIND THE VOICE: JavaScript berhasil dijalankan.");
});

// ==========================================
// DATA & COUNTDOWN INFORMASI SEMINAR
// ==========================================
const seminarConfig = {
  // Format ISO: YYYY-MM-DDTHH:MM:SS (sesuaikan jadwal acara)
  targetDate: "2026-12-12T08:00:00",
  waktuTeks: "08.00 – 11.30 WIB",
  lokasiTeks: "Auditorium Kampus / Live Zoom"
};

const eventInfoSpans = document.querySelectorAll(".event-info-item span");

if (eventInfoSpans.length >= 3) {
  const targetTime = new Date(seminarConfig.targetDate).getTime();

  // Format tanggal otomatis ke bahasa Indonesia (contoh: Sabtu, 12 Desember 2026)
  const formattedDate = new Date(seminarConfig.targetDate).toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  // Isi kotak 1 (Tanggal) & kotak 3 (Lokasi)
  eventInfoSpans[0].textContent = formattedDate;
  eventInfoSpans[2].textContent = seminarConfig.lokasiTeks;

  // Fungsi update countdown di kotak 2 (Waktu) setiap detik
  function updateSeminarCountdown() {
    const now = new Date().getTime();
    const distance = targetTime - now;

    if (distance <= 0) {
      eventInfoSpans[1].textContent = `${seminarConfig.waktuTeks} (Sedang Berlangsung)`;
      return;
    }

    const days = String(Math.floor(distance / (1000 * 60 * 60 * 24))).padStart(2, "0");
    const hours = String(Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, "0");
    const minutes = String(Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, "0");
    const seconds = String(Math.floor((distance % (1000 * 60)) / 1000)).padStart(2, "0");

    eventInfoSpans[1].textContent = `${seminarConfig.waktuTeks} • ${days}d ${hours}h ${minutes}m ${seconds}s`;
  }
    (function () {
  const seminarConfig = {
    targetDate: "2026-12-12T08:00:00",
    waktuTeks: "08.00 – 11.30 WIB",
    lokasiTeks: "Auditorium Kampus / Live Zoom"
  };

  const eventInfoSpans = document.querySelectorAll(".event-info-item span");
  if (eventInfoSpans.length < 3) return;

  const formattedDate = new Date(seminarConfig.targetDate).toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  eventInfoSpans[0].textContent = formattedDate;
  eventInfoSpans[2].textContent = seminarConfig.lokasiTeks;

  const targetTime = new Date(seminarConfig.targetDate).getTime();

  function updateSeminarCountdown() {
    const distance = targetTime - Date.now();

    if (distance <= 0) {
      eventInfoSpans[1].textContent = seminarConfig.waktuTeks + " (Sedang Berlangsung)";
      return;
    }

    const days = String(Math.floor(distance / (1000 * 60 * 60 * 24))).padStart(2, "0");
    const hours = String(Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, "0");
    const minutes = String(Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, "0");
    const seconds = String(Math.floor((distance % (1000 * 60)) / 1000)).padStart(2, "0");

    eventInfoSpans[1].textContent = seminarConfig.waktuTeks + " • " + days + "d " + hours + "h " + minutes + "m " + seconds + "s";
  }

  updateSeminarCountdown();
  setInterval(updateSeminarCountdown, 1000);
})();

  updateSeminarCountdown();
  setInterval(updateSeminarCountdown, 1000);
}
