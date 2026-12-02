document.addEventListener('DOMContentLoaded', () => {
    // 1. Menu Navigasi Seluler (Hamburger Menu)
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // 2. Tombol Mode Gelap / Terang (Theme Toggle)
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    
    // Cek apakah pengguna sebelumnya sudah memilih mode gelap
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            
            if (isDark) {
                themeIcon.classList.replace('fa-moon', 'fa-sun');
                localStorage.setItem('theme', 'dark');
            } else {
                themeIcon.classList.replace('fa-sun', 'fa-moon');
                localStorage.setItem('theme', 'light');
            }
        });
    }

    // 3. Switcher Bahasa (Indonesia & English)
    const translations = {
        id: {
            page_title: "Portofolio Siswa - PPLG X RPL 2",
            nav_home: "Beranda",
            nav_about: "Tentang Saya",
            nav_skills: "Keahlian",
            nav_certs: "Sertifikat",
            nav_contact: "Kontak",
            hero_badge: "PPLG Siswa Kelas X",
            hero_greeting: "Halo, Saya",
            hero_desc: "Junior Web Developer & Pengembang Perangkat Lunak yang berfokus pada pengembangan antarmuka web modern, bersih, dan responsif.",
            hero_btn_contact: "Hubungi Saya",
            hero_btn_linkedin: "Profil LinkedIn",
            about_title: "Tentang Saya",
            about_desc: "Saya adalah siswa Konsentrasi Keahlian Rekayasa Perangkat Lunak (PPLG) di SMK Krian 1 Sidoarjo. Memiliki minat tinggi dalam pemrograman front-end, perancangan antarmuka pengguna (UI/UX), serta eksplorasi teknologi web terbaru.",
            skills_title: "Keahlian & Teknologi",
            skill_1_title: "HTML5 introduction",
            skill_1_desc: "Struktur halaman web yang rapi dan sesuai standar W3C.",
            skill_2_title: "CSS3 & Responsif",
            skill_2_desc: "Layouting menggunakan Flexbox/Grid serta desain ramah seluler.",
            skill_3_title: "JavaScript Dasar",
            nav_skills: "Proyek Pilihan",
            skill_3_desc: "Manipulasi DOM, validasi form, dan interaktivitas antarmuka.",
            certs_title: "Sertifikat & Lisensi Online",
            cert_issuer: "Penerbit:",
            cert_date: "Diterbitkan:",
            cert_link: "Lihat Keabsahan Sertifikat",
            contact_title: "Hubungi Saya",
            form_name_label: "Nama Lengkap",
            form_name_ph: "Masukkan nama Anda",
            form_email_label: "Alamat Email",
            form_email_ph: "contoh@domain.com",
            form_msg_label: "Pesan",
            form_msg_ph: "Tuliskan pesan Anda...",
            form_submit: "Kirim Pesan",
            footer_copy: "© 2026 Portofolio PPLG X - SMK Krian 1 Sidoarjo. Hak Cipta Dilindungi."
        },
        en: {
            page_title: "Student Portfolio - PPLG X RPL 2",
            nav_home: "Home",
            nav_about: "About Me",
            nav_skills: "Skills",
            nav_certs: "Certificates",
            nav_contact: "Contact",
            hero_badge: "PPLG 10th Grade Student",
            hero_greeting: "Hello, I am",
            hero_desc: "Junior Web Developer & Software Developer focused on building modern, clean, and responsive web interfaces.",
            hero_btn_contact: "Contact Me",
            hero_btn_linkedin: "LinkedIn Profile",
            about_title: "About Me",
            about_desc: "I am a Software Engineering (PPLG) student at SMK Krian 1 Sidoarjo. I have a strong interest in front-end programming, UI/UX design, and exploring the latest web technologies.",
            skills_title: "Skills & Technology",
            skill_1_title: "Introduction HTML5",
            skill_1_desc: "Neat web page structure compliant with W3C standards.",
            skill_2_title: "Responsive CSS3",
            skill_2_desc: "Layouting using Flexbox/Grid and mobile-friendly design.",
            skill_3_title: "Basic JavaScript",
            skill_3_desc: "DOM manipulation, form validation, and interface interactivity.",
            nav_skills: "elective project",
            certs_title: "Online Certificates & Licenses",
            cert_issuer: "Issuer:",
            cert_date: "Issued:",
            cert_link: "View Certificate Validity",
            contact_title: "Contact Me",
            form_name_label: "Full Name",
            form_name_ph: "Enter your name",
            form_email_label: "Email Address",
            form_email_ph: "example@domain.com",
            form_msg_label: "Message",
            form_msg_ph: "Write your message...",
            form_submit: "Send Message",
            footer_copy: "© 2026 Portfolio PPLG X - SMK Krian 1 Sidoarjo. All Rights Reserved."
        }
    };

    const langButtons = document.querySelectorAll('.lang-btn');
    
    function switchLanguage(lang) {
        langButtons.forEach(btn => {
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Terjemahkan teks biasa
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });

        // Terjemahkan placeholder pada form
        const placeholders = document.querySelectorAll('[data-i18n-placeholder]');
        placeholders.forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (translations[lang] && translations[lang][key]) {
                el.setAttribute('placeholder', translations[lang][key]);
            }
        });
    }

    langButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            switchLanguage(lang);
        });
    });

    // 4. Validasi Form Kontak
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nama = document.getElementById('nama');
            const email = document.getElementById('email');
            const pesan = document.getElementById('pesan');
            
            const errorNama = document.getElementById('errorNama');
            const errorEmail = document.getElementById('errorEmail');
            const errorPesan = document.getElementById('errorPesan');
            const formSuccess = document.getElementById('formSuccess');

            let isValid = true;

            // Bersihkan pesan error sebelumnya
            errorNama.textContent = '';
            errorEmail.textContent = '';
            errorPesan.textContent = '';
            formSuccess.textContent = '';

            if (nama.value.trim() === '') {
                errorNama.textContent = 'Nama lengkap harus diisi.';
                isValid = false;
            }

            if (email.value.trim() === '') {
                errorEmail.textContent = 'Alamat email harus diisi.';
                isValid = false;
            } else if (!email.value.includes('@') || !email.value.includes('.')) {
                errorEmail.textContent = 'Format email tidak valid.';
                isValid = false;
            }

            if (pesan.value.trim() === '') {
                errorPesan.textContent = 'Pesan tidak boleh kosong.';
                isValid = false;
            }

            if (isValid) {
                formSuccess.textContent = 'Terima kasih! Pesan Anda berhasil dikirim.';
                contactForm.reset();
                setTimeout(() => {
                    formSuccess.textContent = '';
                }, 5000);
            }
        });
    }
});
