
"use strict";

// ==========================================
// KONFIGURASI WEBSITE BEHIND THE VOICE
// ==========================================

const SITE_CONFIG = {
    hero: {
        label: "SEMINAR MUSIK DIGITAL",
        titleFirst: "BEHIND",
        titleSecond: "THE VOICE",
        description:
            "Understanding the Difference Between Vocaloid and AI-Generated Music. Mari mengenal teknologi di balik suara digital dan perkembangan musik masa kini.",

        // UBAH INFORMASI SEMINAR DI BAGIAN INI
        targetDate: "2026-12-12T08:00:00",
        endDate: "2026-12-12T11:30:00",
        date: "12 Desember 2026",
        time: "08.00–11.30 WIB",
        location: "Auditorium Kampus / Live Zoom",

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


// ==========================================
// FUNGSI MEMBUAT ELEMEN HTML
// ==========================================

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


// ==========================================
// MENGAMBIL HALAMAN SAAT INI
// ==========================================

function getCurrentPage() {
    const fileName = window.location.pathname.split("/").pop();
    return fileName || "index.html";
}


// ==========================================
// NAVIGASI WEBSITE
// ==========================================

function setupNavigation() {
    const menuButton = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");
    const currentPage = getCurrentPage();

    document.querySelectorAll(".nav-links a").forEach((link) => {
        const linkPage = link.getAttribute("href");

        if (linkPage && linkPage.split("/").pop() === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }
    });

    if (!menuButton || !navLinks) return;

    menuButton.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");

        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Tutup menu" : "Buka menu"
        );
        menuButton.textContent = isOpen ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Buka menu");
            menuButton.textContent = "☰";
        });
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            navLinks.classList.remove("active");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.textContent = "☰";
        }
    });
}


// ==========================================
// HERO SECTION
// ==========================================

function setupHero() {
    const hero = document.querySelector(".hero");
    if (!hero) return;

    const label = hero.querySelector(".hero-label");
    const heading = hero.querySelector("h1");
    const description = hero.querySelector(".hero-content > p");
    const infoItems = hero.querySelectorAll(".event-info-item");

    if (label) {
        label.textContent = SITE_CONFIG.hero.label;
    }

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

    if (SITE_CONFIG.hero.image) {
        hero.style.backgroundImage =
            `linear-gradient(rgba(7,8,22,.55), rgba(7,8,22,.75)), url("${SITE_CONFIG.hero.image}")`;

        hero.style.backgroundSize = "cover";
        hero.style.backgroundPosition = "center";
    }
}


// ==========================================
// COUNTDOWN SEMINAR
// ==========================================

function setupSeminarCountdown() {
    const eventInfoItems = document.querySelectorAll(".event-info-item");

    if (eventInfoItems.length < 3) return;

    const dateElement = eventInfoItems[0].querySelector("span");
    const timeElement = eventInfoItems[1].querySelector("span");
    const locationElement = eventInfoItems[2].querySelector("span");

    const startTime = new Date(
        SITE_CONFIG.hero.targetDate
    ).getTime();

    const endTime = new Date(
        SITE_CONFIG.hero.endDate
    ).getTime();

    // Validasi tanggal dan waktu seminar
    if (
        !Number.isFinite(startTime) ||
        !Number.isFinite(endTime) ||
        endTime <= startTime
    ) {
        if (timeElement) {
            timeElement.textContent = SITE_CONFIG.hero.time;
        }
        return;
    }

    // Menampilkan tanggal seminar
    if (dateElement) {
        dateElement.textContent = new Date(
            startTime
        ).toLocaleDateString("id-ID", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });
    }

    // Menampilkan lokasi seminar
    if (locationElement) {
        locationElement.textContent = SITE_CONFIG.hero.location;
    }

    let countdownInterval = null;

    // Memperbarui countdown setiap detik
    function updateCountdown() {
        const now = Date.now();

        if (!timeElement) return;

        // Jika seminar sudah selesai
        if (now >= endTime) {
            timeElement.textContent =
                `${SITE_CONFIG.hero.time} • Seminar selesai`;

            window.clearInterval(countdownInterval);
            return;
        }

        // Jika seminar sedang berlangsung
        if (now >= startTime) {
            timeElement.textContent =
                `${SITE_CONFIG.hero.time} • Seminar sedang berlangsung`;

            return;
        }

        // Menghitung sisa waktu
        const distance = startTime - now;

        const days = Math.floor(
            distance / (1000 * 60 * 60 * 24)
        );

        const hours = Math.floor(
            (distance % (1000 * 60 * 60 * 24)) /
            (1000 * 60 * 60)
        );

        const minutes = Math.floor(
            (distance % (1000 * 60 * 60)) /
            (1000 * 60)
        );

        const seconds = Math.floor(
            (distance % (1000 * 60)) / 1000
        );

        const countdownText =
            `${days} hari ` +
            `${String(hours).padStart(2, "0")}:` +
            `${String(minutes).padStart(2, "0")}:` +
            `${String(seconds).padStart(2, "0")}`;

        timeElement.textContent =
            `${SITE_CONFIG.hero.time} • ${countdownText} lagi`;
    }

    // Jalankan pertama kali
    updateCountdown();

    // Perbarui setiap satu detik
    countdownInterval = window.setInterval(
        updateCountdown,
        1000
    );
}


// ==========================================
// SPEAKERS
// ==========================================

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


// ==========================================
// JADWAL SEMINAR
// ==========================================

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


// ==========================================
// KONTAK
// ==========================================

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


// ==========================================
// ANIMASI REVEAL
// ==========================================

function setupRevealAnimation() {
    const revealElements = document.querySelectorAll(".reveal");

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

    revealElements.forEach((element) => {
        observer.observe(element);
    });
}


// ==========================================
// FOOTER
// ==========================================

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
        footerDescription.textContent =
            SITE_CONFIG.footer.description;
    }
}


// ==========================================
// VALIDASI FORMULIR
// ==========================================

function setupFormValidation() {
    const forms = document.querySelectorAll("form[data-validate]");

    forms.forEach((form) => {
        form.addEventListener("submit", (event) => {
            if (!form.checkValidity()) {
                event.preventDefault();
                form.reportValidity();
                return;
            }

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


// ==========================================
// MENJALANKAN SEMUA FUNGSI WEBSITE
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    setupNavigation();
    setupHero();
    setupSeminarCountdown();
    setupSpeakers();
    setupSchedule();
    setupContacts();
    setupRevealAnimation();
    setupFooter();
    setupFormValidation();

    console.log(
        "BEHIND THE VOICE: JavaScript berhasil dijalankan."
    );
});
