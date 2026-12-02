/* PORTOFOLIO ALTHAF NAIL HANAFI — interaksi tanpa backend */
document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;

  // Tema terang/gelap tersimpan di browser.
  const themeButton = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const savedTheme = localStorage.getItem("tema-pilihan");
  root.dataset.tema = savedTheme === "light" ? "light" : "dark";

  function updateThemeIcon() {
    if (themeIcon) themeIcon.textContent = root.dataset.tema === "dark" ? "☾" : "☀";
  }
  updateThemeIcon();

  themeButton?.addEventListener("click", () => {
    root.dataset.tema = root.dataset.tema === "dark" ? "light" : "dark";
    localStorage.setItem("tema-pilihan", root.dataset.tema);
    updateThemeIcon();
  });

  // Navigasi mobile.
  const menuButton = document.getElementById("menu-toggle");
  const nav = document.getElementById("site-nav");
  menuButton?.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.classList.toggle("is-open", !isOpen);
    nav?.classList.toggle("is-open", !isOpen);
  });
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.querySelectorAll(".nav-link").forEach(item => item.classList.toggle("active", item === link));
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.classList.remove("is-open");
    nav.classList.remove("is-open");
  }));

  // Filter proyek.
  const filterButtons = document.querySelectorAll(".filter-button");
  const projectCards = document.querySelectorAll(".project-card");
  const emptyMessage = document.getElementById("filter-empty");
  filterButtons.forEach(button => button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    let visibleCount = 0;
    projectCards.forEach(card => {
      const visible = filter === "all" || card.dataset.category === filter;
      card.hidden = !visible;
      if (visible) visibleCount++;
    });
    if (emptyMessage) emptyMessage.hidden = visibleCount !== 0;
  }));

  // Detail sertifikat.
  const certificateInfo = {
    html: {
      title: "Introduction to HTML",
      description: "Sertifikat pembelajaran dasar HTML dari SoloLearn. Materi mencakup struktur dokumen HTML, elemen dan tag, heading, paragraf, tautan, gambar, daftar, tabel, serta formulir. Pembelajaran ini menjadi fondasi untuk menyusun struktur halaman website.",
      image: "IHTML.jpg",
      alt: "Sertifikat SoloLearn Introduction to HTML",
      date: "29 November 2026",
      verification: "https://api2.sololearn.com/v2/certificates/CC-3ODZNU9E/image/png?t=639315566269685200"
    },
    css: {
      title: "Introduction to CSS",
      description: "Sertifikat pembelajaran dasar CSS dari SoloLearn. Materi berfokus pada cara mengatur tampilan halaman web, penggunaan selector dan properti CSS, warna, tipografi, box model, serta dasar penyusunan layout.",
      image: "ICSS.jpg",
      alt: "Sertifikat SoloLearn Introduction to CSS",
      date: "01 Desember 2026",
      verification: "https://api2.sololearn.com/v2/certificates/CC-QFCPLKZY/image/png?t=639317327955768100"
    },
    js: {
      title: "Introduction to JavaScript",
      description: "Sertifikat pembelajaran dasar JavaScript dari SoloLearn. Materi memperkenalkan variabel, tipe data, operator, kondisi, fungsi, dan konsep dasar untuk menambahkan perilaku interaktif pada halaman web.",
      image: "IJS.jpg",
      alt: "Sertifikat SoloLearn Introduction to JavaScript",
      date: "01 Desember 2026",
      verification: "https://api2.sololearn.com/v2/certificates/CC-8U7IAKSK/image/png?t=639317733068069700"
    }
  };

  const modal = document.getElementById("certificate-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalDescription = document.getElementById("modal-description");
  const modalImage = document.getElementById("modal-certificate-image");
  const modalDate = document.getElementById("modal-date");
  const modalVerification = document.getElementById("modal-verification");
  const closeModalButton = document.getElementById("modal-close");
  let lastFocusedElement = null;

  function closeCertificateModal() {
    if (!modal) return;
    modal.classList.remove("is-visible");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    lastFocusedElement?.focus();
  }

  document.querySelectorAll("[data-certificate]").forEach(card => card.addEventListener("click", () => {
    const info = certificateInfo[card.dataset.certificate];
    if (!info || !modal) return;

    lastFocusedElement = card;
    modalTitle.textContent = info.title;

    modalDescription.textContent = currentLanguage === "en" ? ({
      html: "A SoloLearn certificate covering HTML document structure, elements and tags, headings, paragraphs, links, images, lists, tables, and forms.",
      css: "A SoloLearn certificate covering CSS selectors, properties, colours, typography, the box model, and introductory layout techniques.",
      js: "A SoloLearn certificate introducing JavaScript variables, data types, operators, conditions, functions, and interactive web pages."
    }[card.dataset.certificate]) : info.description;

    modalImage.src = info.image;
    modalImage.alt = info.alt;

    if (modalDate) {
      modalDate.textContent = currentLanguage === "en"
        ? ({
            html: "November 29, 2026",
            css: "December 1, 2026",
            js: "December 1, 2026"
          }[card.dataset.certificate])
        : info.date;
    }

    if (modalVerification) {
      modalVerification.href = info.verification;
      modalVerification.textContent = currentLanguage === "en"
        ? "View Certificate ↗"
        : "Lihat Sertifikat ↗";
    }

    modal.classList.add("is-visible");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    closeModalButton?.focus();
  }));

  closeModalButton?.addEventListener("click", closeCertificateModal);
  modal?.addEventListener("click", event => {
    if (event.target === modal) closeCertificateModal();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal?.classList.contains("is-visible")) closeCertificateModal();
  });

  // Validasi formulir.
  const contactForm = document.getElementById("contact-form");
  contactForm?.addEventListener("submit", event => {
    event.preventDefault();
    const name = document.getElementById("contact-name");
    const email = document.getElementById("contact-email");
    const message = document.getElementById("contact-message");
    const status = document.getElementById("form-status");
    const fields = [name, email, message];
    let valid = true;

    fields.forEach(field => {
      const error = document.querySelector(`[data-error-for="${field.id}"]`);
      let messageText = "";
      if (!field.value.trim()) messageText = currentLanguage === "en" ? "This field is required." : "Bagian ini wajib diisi.";
      else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())) messageText = currentLanguage === "en" ? "Enter a valid email address." : "Masukkan alamat email yang valid.";
      else if (field.id === "contact-name" && field.value.trim().length < 2) messageText = currentLanguage === "en" ? "Name must be at least 2 characters." : "Nama minimal 2 karakter.";
      else if (field.id === "contact-message" && field.value.trim().length < 10) messageText = currentLanguage === "en" ? "Message must be at least 10 characters." : "Pesan minimal 10 karakter.";
      if (error) error.textContent = messageText;
      field.setAttribute("aria-invalid", String(Boolean(messageText)));
      if (messageText) valid = false;
    });

    if (!valid) {
      status.textContent = currentLanguage === "en" ? "Please check the highlighted fields." : "Periksa kembali bagian yang ditandai.";
      status.className = "form-status error";
      fields.find(field => field.getAttribute("aria-invalid") === "true")?.focus();
      return;
    }

    const subject = encodeURIComponent(`Pesan portofolio dari ${name.value.trim()}`);
    const body = encodeURIComponent(`Nama: ${name.value.trim()}\nEmail: ${email.value.trim()}\n\nPesan:\n${message.value.trim()}`);
    status.textContent = currentLanguage === "en" ? "Your email app will open so you can send the message." : "Aplikasi email akan dibuka untuk menyelesaikan pengiriman pesan.";
    status.className = "form-status success";
    window.location.href = `mailto:althafnailhanafi@gmail.com?subject=${subject}&body=${body}`;
  });

  // Bahasa Indonesia / English.
  const translations = {
    "Beranda":"Home", "Tentang":"About", "Proyek":"Projects", "Sertifikat":"Certificates", "Kontak":"Contact", "Hubungi saya":"Contact me",
    "Siswa X RPL · SMK Krian 1":"Grade 10 Software Engineering Student · SMK Krian 1", "HALO, SAYA":"HELLO, I'M",
    "Pelajar Rekayasa Perangkat Lunak yang tertarik pada pengembangan web, pemrograman, dan desain visual. Saya senang mempelajari bagaimana ide dapat diubah menjadi karya digital yang berguna.":"A Software Engineering student interested in web development, programming, and visual design. I enjoy learning how ideas can be turned into useful digital work.",
    "Lihat Proyek":"View Projects", "Kenali Saya":"About Me", "Download CV ↗":"Download CV ↗", "JELAJAHI PORTOFOLIO":"EXPLORE THE PORTFOLIO", "Ruang untuk":"A space to", "bertumbuh.":"grow.",
    "Beberapa bagian yang merangkum proses belajar, hasil latihan, dan pencapaian saya sejauh ini.":"A collection of my learning process, practice results, and achievements so far.",
    "Tentang Saya":"About Me", "Latar belakang, minat, dan arah belajar saya di bidang teknologi.":"My background, interests, and learning direction in technology.", "Empat karya dan tugas praktik selama pembelajaran RPL.":"Four projects and practical assignments from my Software Engineering studies.", "Bukti pembelajaran mandiri dari platform SoloLearn.":"Self-learning certificates from the SoloLearn platform.",
    "Mari terhubung ↗":"Let's Connect ↗", "Dibuat sebagai proses belajar.":"Created as part of my learning journey.", "© 2026 Althaf Nail Hanafi · Dibuat sebagai proses belajar.":"© 2026 Althaf Nail Hanafi · Created as part of my learning journey.", "Mengenal":"Getting to", "lebih dekat.":"know me.",
    "Perjalanan belajar, ketertarikan, dan hal-hal yang ingin terus saya kembangkan.":"My learning journey, interests, and the skills I want to keep developing.", "Halo, saya":"Hello, I'm",
    "Nama saya Althaf Nail Hanafi, siswa kelas X Rekayasa Perangkat Lunak di SMK Krian 1 Sidoarjo. Saya memiliki ketertarikan untuk mempelajari teknologi, khususnya pengembangan website dan pemrograman.":"My name is Althaf Nail Hanafi, a Grade 10 Software Engineering student at SMKS Krian 1 Sidoarjo. I am interested in learning about technology, especially website development and programming.",
    "Saya juga tertarik pada desain grafis dan bagaimana tampilan visual dapat membuat sebuah produk digital lebih mudah dipahami. Bagi saya, proses belajar bukan hanya tentang menyelesaikan tugas, tetapi juga memahami alasan di balik setiap proses dan mencoba memperbaikinya.":"I am also interested in graphic design and how visual presentation can make a digital product easier to understand. For me, learning is not only about completing tasks, but also understanding each process and finding ways to improve it.",
    "Ke depannya, saya ingin terus mengembangkan kemampuan teknis, kreativitas, dan cara berpikir untuk menghasilkan karya yang bermanfaat.":"In the future, I want to keep developing my technical skills, creativity, and way of thinking to create useful work.",
    "Pendidikan":"Education", "SMP Nusantara Krian → SMKS Krian 1 Sidoarjo":"Nusantara Krian Junior High School → SMKS Krian 1 Sidoarjo", "SMP Nusantara Krian":"Nusantara Krian Junior High School", "Konsentrasi":"Major", "Rekayasa Perangkat Lunak (RPL)":"Software Engineering", "Minat":"Interests", "Hubungi saya":"Contact me",
    "FOKUS PEMBELAJARAN":"LEARNING FOCUS", "Mengembangkan":"Developing", "kemampuan.":"my skills.", "Saya berfokus pada dasar pengembangan web, pemrograman, dan desain visual melalui latihan serta proyek sederhana.":"I focus on the fundamentals of web development, programming, and visual design through practice and small projects.",
    "Membangun struktur dan tampilan website":"Building website structure and layouts", "Melatih logika dan pemecahan masalah":"Practising logic and problem-solving", "Menyusun komposisi dan identitas visual":"Creating visual compositions and identities",
    "Belajar dengan":"Learning by", "membangun.":"building.", "Beberapa latihan dan tugas praktik yang menjadi bagian dari proses belajar saya di kelas X RPL.":"A few exercises and practical assignments from my Grade 10 Software Engineering studies.",
    "Semua":"All", "Pemrograman":"Programming", "Desain":"Design", "Belum ada proyek pada kategori ini.":"There are no projects in this category.",
    "Kalkulator Sederhana Python":"Simple Python Calculator", "Program Python untuk melakukan operasi aritmatika dasar. Proyek ini melatih penggunaan variabel, input, percabangan, perulangan, dan alur logika yang terstruktur.":"A Python program for basic arithmetic operations. This project helped me practise variables, input, conditionals, loops, and structured logic.",
    "Aplikasi Mini Kasir OOP":"OOP Mini Cashier App", "Latihan penerapan konsep pemrograman berorientasi objek untuk mengelola transaksi, menghitung total belanja, diskon, dan kembalian.":"A practice project applying object-oriented programming concepts to manage transactions, calculate totals, discounts, and change.",
    "Desain Identitas Visual Logo":"Visual Logo Identity Design", "Latihan desain grafis yang berfokus pada pemilihan tipografi, komposisi warna, dan penyusunan elemen visual agar mudah dikenali.":"A graphic design exercise focused on typography, colour composition, and arranging visual elements for clear recognition.",
    "Perakitan Komputer":"Computer Assembly", "Praktik mengenali komponen perangkat keras, melakukan perakitan sesuai prosedur, merapikan kabel, dan memahami pemeriksaan awal sistem.":"A practical exercise in identifying hardware components, assembling them safely, cable management, and basic system checks.",
    "Komitmen untuk":"A commitment to", "terus belajar.":"keep learning.", "Sertifikat pembelajaran mandiri yang saya peroleh melalui SoloLearn. Pilih salah satu kartu untuk melihat ringkasan materi dan membuka gambar sertifikat.":"Self-learning certificates earned through SoloLearn. Select a card to read a short summary and view the certificate image.",
    "Dasar struktur dan elemen dokumen web.":"Fundamentals of HTML document structure and elements.", "Dasar styling, selector, layout, dan tampilan responsif.":"Fundamentals of styling, selectors, layouts, and responsive design.", "Dasar logika dan interaksi pada halaman web.":"Fundamentals of logic and interactivity on web pages.", "Lihat detail ↗":"View details ↗",
    "Catatan: letakkan file gambar sertifikat dengan nama yang sudah disediakan pada folder yang sama dengan file HTML. Tambahkan tanggal dan tautan verifikasi asli setelah data sertifikat tersedia.":"Note: place the certificate image files with the provided names in the same folder as the HTML files. Add the actual issue dates and verification links when available.",
    "Penyelenggara":"Provider", "Tanggal":"Date", "Verifikasi":"Verification", "Tambahkan sesuai sertifikat":"Add actual certificate date", "Tambahkan tautan/ID asli":"Add actual verification link/ID", "Pastikan gambar, tanggal, dan tautan verifikasi sesuai dengan sertifikat asli sebelum website dipublikasikan.":"Make sure the image, date, and verification link match the original certificate before publishing the website.",
    "Mari mulai":"Let's start a", "percakapan.":"conversation.", "Terbuka untuk diskusi seputar pembelajaran, proyek, dan hal-hal kreatif di bidang teknologi.":"Open to discussions about learning, projects, and creative work in technology.", "Punya ide atau":"Have an idea or", "pertanyaan?":"a question?",
    "Silakan kirim pesan melalui formulir. Karena website ini menggunakan hosting statis tanpa backend, tombol kirim akan menyiapkan email melalui aplikasi email perangkat Anda.":"Send a message using the form. Since this website uses static hosting without a backend, the submit button will prepare an email in your device's email app.",
    "Profil LinkedIn ↗":"LinkedIn Profile ↗", "Chat via WhatsApp ↗":"Chat on WhatsApp ↗", "Kirim pesan":"Send a message", "Nama lengkap":"Full name", "Nama Anda":"Your name", "Alamat email":"Email address", "Pesan":"Message", "Tuliskan pesan Anda...":"Write your message...", "Siapkan Email":"Prepare Email", "Kembali ke beranda ↑":"Back to home ↑",
    "Belajar lewat":"Learning through", "praktik.":"practice.", "02 / TENTANG SAYA":"02 / ABOUT ME", "03 / PROYEK":"03 / PROJECTS", "04 / SERTIFIKAT & PENCAPAIAN":"04 / CERTIFICATES & ACHIEVEMENTS", "05 / KONTAK":"05 / CONTACT", "PORTOFOLIO 2026":"PORTFOLIO 2026", "Daftar berikut menggambarkan tools yang pernah atau sedang saya gunakan dalam proses belajar.":"The following list represents tools I have used or am currently learning.", "TOOLS YANG SEDANG DIPELAJARI":"TOOLS I AM LEARNING", "Struktur dan tampilan web":"Web structure and layout", "Interaksi halaman web":"Web page interactions", "Logika dan pemrograman":"Logic and programming", "Desain grafis vektor":"Vector graphic design", "Pengolahan visual":"Visual editing", "Code editor":"Code editor",
    "PROFILE":"PROFILE", "STUDENT · X RPL":"STUDENT · GRADE 10 SOFTWARE ENGINEERING", "LEARN · BUILD · CREATE":"LEARN · BUILD · CREATE", "Curious":"Curious", "by nature":"by nature", "Always":"Always", "learning":"learning", "SDA / ID":"SIDOARJO / ID", "01 — PEMROGRAMAN":"01 — PROGRAMMING", "02 — DESAIN VISUAL":"02 — VISUAL DESIGN", "03 — PROBLEM SOLVING":"03 — PROBLEM SOLVING", "04 — PENGEMBANGAN DIRI":"04 — PERSONAL GROWTH", "01 / PROGRAMMING":"01 / PROGRAMMING", "02 / PROGRAMMING":"02 / PROGRAMMING", "03 / DESIGN":"03 / DESIGN", "04 / HARDWARE":"04 / HARDWARE", "PT · PEMROGRAMAN TERSTRUKTUR":"PT · STRUCTURED PROGRAMMING", "PBO · PEMROGRAMAN BERORIENTASI OBJEK":"OOP · OBJECT-ORIENTED PROGRAMMING", "KKD · KECAKAPAN KERJA DASAR":"BASIC WORK SKILLS", "TJK · TEKNIK JARINGAN KOMPUTER":"COMPUTER NETWORKING", "Basic Logic":"Basic Logic", "Graphic Design":"Graphic Design", "Visual Branding":"Visual Branding", "Basic Troubleshooting":"Basic Troubleshooting", "GET IN TOUCH":"GET IN TOUCH", "FORM 01":"FORM 01", "EMAIL":"EMAIL", "LINKEDIN":"LINKEDIN", "INSTAGRAM":"INSTAGRAM", "WHATSAPP":"WHATSAPP", "CURRICULUM VITAE":"CURRICULUM VITAE", "SOLOLEARN · CERTIFICATE 01":"SOLOLEARN · CERTIFICATE 01", "SOLOLEARN · CERTIFICATE 02":"SOLOLEARN · CERTIFICATE 02", "SOLOLEARN · CERTIFICATE 03":"SOLOLEARN · CERTIFICATE 03", "SOLOLEARN CERTIFICATE":"SOLOLEARN CERTIFICATE", "HTML5 · WEB FUNDAMENTALS":"HTML5 · WEB FUNDAMENTALS", "CSS3 · WEB DESIGN":"CSS3 · WEB DESIGN", "JAVASCRIPT · INTERACTIVITY":"JAVASCRIPT · INTERACTIVITY"
  };

  let currentLanguage = localStorage.getItem("bahasa-portofolio") === "en" ? "en" : "id";
  const originalNodes = new Map();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const key = node.nodeValue.trim();
    if (key && translations[key]) originalNodes.set(node, { key, original: node.nodeValue });
  }

  const languageButton = document.getElementById("language-toggle");
  const originalTitle = document.title;

  function applyLanguage(language) {
    currentLanguage = language;
    document.documentElement.lang = language;
    originalNodes.forEach((entry, node) => {
      const leading = entry.original.match(/^\s*/)?.[0] || "";
      const trailing = entry.original.match(/\s*$/)?.[0] || "";
      node.nodeValue = leading + (language === "en" ? translations[entry.key] : entry.key) + trailing;
    });

    document.getElementById("theme-toggle")?.setAttribute("aria-label", language === "en" ? "Toggle theme" : "Ganti tema");
    document.getElementById("menu-toggle")?.setAttribute("aria-label", language === "en" ? "Open navigation" : "Buka navigasi");

    if (languageButton) {
      languageButton.textContent = language === "en" ? "ID" : "EN";
      languageButton.setAttribute("aria-label", language === "en" ? "Switch to Bahasa Indonesia" : "Switch to English");
    }

    const titles = {"Beranda | Althaf Nail Hanafi":"Home | Althaf Nail Hanafi", "Tentang Saya | Althaf Nail Hanafi":"About Me | Althaf Nail Hanafi", "Proyek | Althaf Nail Hanafi":"Projects | Althaf Nail Hanafi", "Sertifikat | Althaf Nail Hanafi":"Certificates | Althaf Nail Hanafi", "Kontak | Althaf Nail Hanafi":"Contact | Althaf Nail Hanafi"};
    document.title = language === "en" ? (titles[originalTitle] || originalTitle) : originalTitle;
    localStorage.setItem("bahasa-portofolio", language);
  }

  languageButton?.addEventListener("click", () => applyLanguage(currentLanguage === "id" ? "en" : "id"));
  if (currentLanguage === "en") applyLanguage("en");

  // Tandai menu sesuai bagian yang sedang terlihat.
  const observedSections = document.querySelectorAll("main > section[id]");
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          nav?.querySelectorAll(".nav-link").forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    observedSections.forEach(section => sectionObserver.observe(section));
  }
});
