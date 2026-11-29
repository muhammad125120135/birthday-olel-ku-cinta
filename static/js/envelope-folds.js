// static/js/envelope-folds.js

// ============================================================================
// KONTEN HALAMAN KIRI SCRAPBOOK (HALAMAN 1 - 9)
// ============================================================================
const SCRAPBOOK_PAGES = [
    {
        chapter: "Chapter 01",
        date: "12 Desember",
        greeting: "Happy 19th Birthday, Lowfy! 🎂✨",
        paragraphs: [
            "Selamat ulang tahun yang ke-19 ya, sayang. Rasanya baru kemarin kita banyak bercerita tentang hal-hal kecil, dan hari ini kamu resmi melangkah masuk ke usia baru dengan versi dirimu yang jauh lebih dewasa.",
            "Di halaman-halaman kecil ini, aku ingin merangkum sedikit cerita, doa, dan potongan kenangan kita sebagai pengingat betapa berharganya kehadiranmu."
        ],
        footer: "Page 01 • A New Chapter"
    },
    {
        chapter: "Chapter 02",
        date: "New Beginnings",
        greeting: "Langkah Baru di Dunia Kuliah 🎓",
        paragraphs: [
            "Memasuki dunia perkuliahan tentu bukan hal yang mudah. Banyak lingkungan baru, ritme baru, dan hal-hal yang harus kamu pelajari serta sesuaikan dari awal.",
            "Tapi melihat bagaimana kamu pelan-pelan beradaptasi dan tetap berusaha memberikan yang terbaik di setiap harinya selalu bikin aku kagum."
        ],
        footer: "Page 02 • Growing Every Day"
    },
    {
        chapter: "Chapter 03",
        date: "Through Busy Days",
        greeting: "Saat Hari Terasa Riwueh & Capek 💭",
        paragraphs: [
            "Aku tahu ada hari-hari di mana tugas datang bertubi-tubi, kepala terasa penuh, badan capek, atau tiba-tiba muncul rasa ragu sama diri sendiri.",
            "Kalau hari itu datang, tarik napas sebentar ya. Kamu nggak harus selalu terlihat kuat atau menyelesaikan semuanya sendirian dalam satu waktu."
        ],
        footer: "Page 03 • Take It Slow"
    },
    {
        chapter: "Chapter 04",
        date: "Side by Side",
        greeting: "Ingat, Kamu Nggak Sendirian 🤍",
        paragraphs: [
            "Seberat apa pun hari yang lagi kamu lewati, kamu nggak pernah berjalan sendirian. Ada aku yang selalu siap dengerin cerita randommu, keluh kesahmu, bahkan diamnya kamu sekalipun.",
            "Kita hadapi pelan-pelan bareng ya, satu langkah demi satu langkah."
        ],
        footer: "Page 04 • Always With You"
    },
    {
        chapter: "Chapter 05",
        date: "Little Laughs",
        greeting: "Menemani di Setiap Suasana 🌸",
        paragraphs: [
            "Aku ingin selalu ada di sisimu—bukan cuma waktu kita lagi ketawa lepas dan bercanda hal-hal receh, tapi juga waktu kamu butuh tempat bersandar setelah hari yang panjang.",
            "Semoga tawa-tawa kecil kita selalu cukup buat ngembaliin energi dan senyummu lagi."
        ],
        footer: "Page 05 • Joy & Comfort"
    },
    {
        chapter: "Chapter 06",
        date: "So Proud of You",
        greeting: "Bangga Sama Kamu, Olel ✨",
        paragraphs: [
            "Terima kasih sudah bertahan sejauh ini, sudah berjuang melewati banyak hal yang mungkin nggak semua orang tahu.",
            "Aku bangga sekali sama kamu—sama ketulusanmu, kesabaranmu, dan cara kamu tetap jadi pribadi yang hangat dan cantik luar dalam."
        ],
        footer: "Page 06 • Truly Proud"
    },
    {
        chapter: "Chapter 07",
        date: "19th Wishes",
        greeting: "Doa & Harapan di Umur 19 🌟",
        paragraphs: [
            "Di usia 19 tahun ini, semoga semesta selalu berpihak padamu. Semoga setiap langkahmu dimudahkan, kesehatanmu selalu terjaga, dan satu per satu impian yang diam-diam kamu simpan bisa terwujud.",
            "Semoga kebahagiaan selalu menemukan jalan pulang ke hatimu."
        ],
        footer: "Page 07 • May All Wishes Bloom"
    },
    {
        chapter: "Chapter 08",
        date: "Safe Place",
        greeting: "Tempat Pulang & Pelukan 🫂",
        paragraphs: [
            "Kapan pun dunia di luar terasa terlalu berisik atau melelahkan, ingat selalu kalau kamu punya tempat pulang yang aman.",
            "Peluk hangat dari jauh maupun dekat selalu siap buat bikin hatimu tenang lagi."
        ],
        footer: "Page 08 • Your Safe Harbor"
    },
    {
        chapter: "Chapter 09",
        date: "Forever & Always",
        greeting: "Terima Kasih Sudah Lahir di Dunia 💌",
        paragraphs: [
            "Terima kasih sudah hadir dan bikin hari-hariku jauh lebih berwarna. Selamat merayakan usiamu yang ke-19, kesayanganku."
        ],
        closing: "Happy Birthday once again, Lowfy!",
        signature: "I love you so much, always ♥",
        footer: "Page 09 • End of Scrapbook"
    }
];

// ============================================================================
// KOLASE HALAMAN KANAN SCRAPBOOK (HALAMAN 1 - 9 + AKSEN BUNGA)
// ============================================================================
const SCRAPBOOK_RIGHT_COLLAGES = [
    // Halaman 1: Ulang Tahun ke-19 (Lingkaran Sobek + Lego Peri + Chat + Sakura)
    `
    <div class="sb-collage sb-layout-1">
        <img src="static/scrapbook/1.png" alt="Memory 1" class="sb-item sb-p1-a" loading="eager">
        <img src="static/scrapbook/2.png" alt="Memory 2" class="sb-item sb-p1-b" loading="eager">
        <img src="static/scrapbook/18.png" alt="Fairy Sticker" class="sb-item sb-p1-fairy" loading="eager">
        <img src="static/scrapbook/21.png" alt="Chat Sticker" class="sb-item sb-blend-multiply sb-p1-chat" loading="eager">
        <img src="static/scrapbook/flower-1.png" alt="Sakura Flower" class="sb-item sb-flower sb-p1-flower" loading="eager">
    </div>
    `,
    // Halaman 2: Dunia Kuliah & Adaptasi (Kamera Pink + Foto Klip + Daisy Pink)
    `
    <div class="sb-collage sb-layout-2">
        <img src="static/scrapbook/5.png" alt="Pink Camera" class="sb-item sb-p2-cam" loading="lazy">
        <img src="static/scrapbook/17.png" alt="Clipped Photo" class="sb-item sb-p2-clip" loading="lazy">
        <img src="static/scrapbook/flower-3.png" alt="Pink Daisy" class="sb-item sb-flower sb-p2-flower" loading="lazy">
    </div>
    `,
    // Halaman 3: Tugas Padat & Hari Riwueh (Kamera Silver Panik + Toolbar MS Paint)
    `
    <div class="sb-collage sb-layout-3">
        <img src="static/scrapbook/9.png" alt="Silver Camera" class="sb-item sb-p3-cam" loading="lazy">
        <img src="static/scrapbook/20.png" alt="Paint Toolbar" class="sb-item sb-p3-tool" loading="lazy">
    </div>
    `,
    // Halaman 4: Kamu Nggak Sendirian (Kolase 2x2 Boneka Buah)
    `
    <div class="sb-collage sb-layout-4">
        <img src="static/scrapbook/12.png" alt="Strawberry Frame" class="sb-item sb-p4-f1" loading="lazy">
        <img src="static/scrapbook/13.png" alt="Apple Frame" class="sb-item sb-p4-f2" loading="lazy">
        <img src="static/scrapbook/14.png" alt="Dragonfruit Frame" class="sb-item sb-p4-f3" loading="lazy">
        <img src="static/scrapbook/15.png" alt="Avocado Frame" class="sb-item sb-p4-f4" loading="lazy">
    </div>
    `,
    // Halaman 5: Selalu Menemani (Bingkai Koran Kocak + Chat Bubble)
    `
    <div class="sb-collage sb-layout-5">
        <img src="static/scrapbook/3.png" alt="Newspaper Funny" class="sb-item sb-p5-news1" loading="lazy">
        <img src="static/scrapbook/4.png" alt="Newspaper Grid" class="sb-item sb-p5-news2" loading="lazy">
        <img src="static/scrapbook/22.png" alt="Playful Chat" class="sb-item sb-blend-multiply sb-p5-chat" loading="lazy">
    </div>
    `,
    // Halaman 6: Bangga Sama Kamu, Olel (Potret Golden Hour + Bunga Peach)
    `
    <div class="sb-collage sb-layout-6">
        <img src="static/scrapbook/6.png" alt="Golden Hour Portrait" class="sb-item sb-p6-hero" loading="lazy">
        <img src="static/scrapbook/flower-4.png" alt="Peach Blossom" class="sb-item sb-flower sb-p6-flower" loading="lazy">
    </div>
    `,
    // Halaman 7: Doa & Harapan 19 Tahun (Duet Foto Klip + Bunga Kelopak Pink)
    `
    <div class="sb-collage sb-layout-7">
        <img src="static/scrapbook/7.png" alt="Rainbow Clip" class="sb-item sb-p7-top" loading="lazy">
        <img src="static/scrapbook/8.png" alt="Red Clip Stamp" class="sb-item sb-p7-bot" loading="lazy">
        <img src="static/scrapbook/flower-2.png" alt="Soft Pink Flower" class="sb-item sb-flower sb-p7-flower" loading="lazy">
    </div>
    `,
    // Halaman 8: Tempat Pulang & Pelukan (Polaroid Cermin + Kucing Buah + Bunga Matahari)
    `
    <div class="sb-collage sb-layout-8">
        <img src="static/scrapbook/16.png" alt="Mirror Polaroid" class="sb-item sb-p8-polaroid" loading="lazy">
        <img src="static/scrapbook/19.png" alt="Berry Cats" class="sb-item sb-p8-cats" loading="lazy">
        <img src="static/scrapbook/flower-5.png" alt="Golden Sunflower" class="sb-item sb-flower sb-p8-flower" loading="lazy">
    </div>
    `,
    // Halaman 9: Penutup (Dua Photobooth Strip Berdampingan)
    `
    <div class="sb-collage sb-layout-9">
        <img src="static/scrapbook/10.png" alt="Blue Photobooth" class="sb-item sb-p9-strip1" loading="lazy">
        <img src="static/scrapbook/11.png" alt="Serasee Film Strip" class="sb-item sb-p9-strip2" loading="lazy">
    </div>
    `
];

// ============================================================================
// PEMBANGUN HTML HALAMAN KIRI & KANAN
// ============================================================================
let currentSpread = 0;
let isFlipping = false;

function buildLeftPageHTML(index) {
    const page = SCRAPBOOK_PAGES[index];
    if (!page) return "";

    const paragraphsHTML = page.paragraphs
        .map((text) => `<p class="scrapbook-paragraph">${text}</p>`)
        .join("");

    const closingHTML = page.closing
        ? `<div class="scrapbook-closing-block">
               <p class="scrapbook-closing-text">${page.closing}</p>
               <p class="scrapbook-signature">${page.signature || ""}</p>
           </div>`
        : "";

    return `
        <div class="page-lace-border page-lace-left"></div>
        <div class="scrapbook-left-inner">
            <div class="scrapbook-left-header">
                <span class="scrapbook-chapter-pill">${page.chapter}</span>
                <span class="scrapbook-date-text">${page.date}</span>
            </div>
            <div class="scrapbook-text-body">
                <h3 class="scrapbook-greeting">${page.greeting}</h3>
                ${paragraphsHTML}
                ${closingHTML}
            </div>
            <div class="scrapbook-left-footer">
                <span>${page.footer}</span>
                <span>♥</span>
            </div>
        </div>
    `;
}

function buildRightPageHTML(index) {
    const collageContent = SCRAPBOOK_RIGHT_COLLAGES[index] || "";
    return `
        <div class="page-lace-border"></div>
        <div class="scrapbook-right-inner">
            <div class="scrapbook-right-slot" data-spread="${index + 1}">
                ${collageContent}
            </div>
        </div>
        <div class="page-corner-curl"></div>
    `;
}

function preloadScrapbookImages() {
    for (let i = 1; i <= 22; i++) {
        const img = new Image();
        img.src = `static/scrapbook/${i}.png`;
    }
    for (let f = 1; f <= 5; f++) {
        const flowerImg = new Image();
        flowerImg.src = `static/scrapbook/flower-${f}.png`;
    }
}

// ============================================================================
// RENDER & NAVIGASI FLIPBOOK 3D
// ============================================================================
function updateNavigationUI(index) {
    const total = SCRAPBOOK_PAGES.length;
    const badge = document.getElementById("scrapbook-page-badge") || document.querySelector(".scrapbook-page-badge");
    if (badge) {
        badge.textContent = `${index + 1} / ${total}`;
    }

    const navButtons = document.querySelectorAll(".scrapbook-controls .btn-scrapbook-nav");
    const prevBtn = document.getElementById("btn-prev-page") || navButtons[0];
    const nextBtn = document.getElementById("btn-next-page") || navButtons[1];

    if (prevBtn) prevBtn.disabled = index <= 0;
    if (nextBtn) nextBtn.disabled = index >= total - 1;
}

function renderStaticSpread(index) {
    const leftEl = document.getElementById("scrapbook-left") || document.querySelector(".scrapbook-left");
    const rightEl = document.getElementById("scrapbook-right") || document.querySelector(".scrapbook-right");

    if (leftEl) leftEl.innerHTML = buildLeftPageHTML(index);
    if (rightEl) rightEl.innerHTML = buildRightPageHTML(index);

    updateNavigationUI(index);
}

function getOrCreateFlipLeaf(stageEl) {
    let leaf = document.getElementById("scrapbook-flip-leaf") || stageEl.querySelector(".scrapbook-flip-leaf");
    if (!leaf) {
        leaf = document.createElement("div");
        leaf.id = "scrapbook-flip-leaf";
        leaf.className = "scrapbook-flip-leaf";
        stageEl.appendChild(leaf);
    }
    return leaf;
}

function flipToSpread(targetIndex) {
    const total = SCRAPBOOK_PAGES.length;
    if (isFlipping || targetIndex < 0 || targetIndex >= total || targetIndex === currentSpread) {
        return;
    }

    const stageEl = document.getElementById("scrapbook-stage") || document.querySelector(".scrapbook-stage");
    const leftEl = document.getElementById("scrapbook-left") || document.querySelector(".scrapbook-left");
    const rightEl = document.getElementById("scrapbook-right") || document.querySelector(".scrapbook-right");

    if (!stageEl || !leftEl || !rightEl) {
        currentSpread = targetIndex;
        renderStaticSpread(currentSpread);
        return;
    }

    isFlipping = true;
    const isForward = targetIndex > currentSpread;
    const leaf = getOrCreateFlipLeaf(stageEl);

    if (isForward) {
        // Halaman kanan bawah langsung menampilkan halaman tujuan
        rightEl.innerHTML = buildRightPageHTML(targetIndex);

        leaf.innerHTML = `
            <div class="flip-leaf-face flip-leaf-front scrapbook-page scrapbook-right">
                ${buildRightPageHTML(currentSpread)}
            </div>
            <div class="flip-leaf-face flip-leaf-back scrapbook-page scrapbook-left">
                ${buildLeftPageHTML(targetIndex)}
            </div>
        `;

        leaf.style.transition = "none";
        leaf.style.transform = "rotateY(0deg)";
        leaf.classList.add("is-active");

        void leaf.offsetWidth; // Force reflow

        leaf.style.transition = "transform 0.62s cubic-bezier(0.45, 0.05, 0.25, 1)";
        leaf.style.transform = "rotateY(-180deg)";
    } else {
        // Halaman kiri bawah langsung menampilkan halaman sebelumnya
        leftEl.innerHTML = buildLeftPageHTML(targetIndex);

        leaf.innerHTML = `
            <div class="flip-leaf-face flip-leaf-front scrapbook-page scrapbook-right">
                ${buildRightPageHTML(targetIndex)}
            </div>
            <div class="flip-leaf-face flip-leaf-back scrapbook-page scrapbook-left">
                ${buildLeftPageHTML(currentSpread)}
            </div>
        `;

        leaf.style.transition = "none";
        leaf.style.transform = "rotateY(-180deg)";
        leaf.classList.add("is-active");

        void leaf.offsetWidth; // Force reflow

        leaf.style.transition = "transform 0.62s cubic-bezier(0.45, 0.05, 0.25, 1)";
        leaf.style.transform = "rotateY(0deg)";
    }

    updateNavigationUI(targetIndex);

    setTimeout(() => {
        currentSpread = targetIndex;
        renderStaticSpread(currentSpread);
        leaf.classList.remove("is-active");
        leaf.style.transition = "none";
        leaf.innerHTML = "";
        isFlipping = false;
    }, 640);
}

// ============================================================================
// INISIALISASI & HANDLER INTERAKSI
// ============================================================================
export const foldHandlers = {
    nextPage: () => flipToSpread(currentSpread + 1),
    prevPage: () => flipToSpread(currentSpread - 1),
    goToPage: (pageNumber) => flipToSpread(pageNumber - 1)
};

export function initFolds() {
    renderStaticSpread(currentSpread);
    setTimeout(preloadScrapbookImages, 600);

    // Kaitkan tombol navigasi jika belum memiliki atribut onclick inline
    const navButtons = document.querySelectorAll(".scrapbook-controls .btn-scrapbook-nav");
    const prevBtn = document.getElementById("btn-prev-page") || navButtons[0];
    const nextBtn = document.getElementById("btn-next-page") || navButtons[1];

    if (prevBtn && !prevBtn.hasAttribute("onclick")) {
        prevBtn.addEventListener("click", () => foldHandlers.prevPage());
    }
    if (nextBtn && !nextBtn.hasAttribute("onclick")) {
        nextBtn.addEventListener("click", () => foldHandlers.nextPage());
    }

    // Navigasi geser (swipe) untuk layar sentuh / HP
    const stageEl = document.getElementById("scrapbook-stage") || document.querySelector(".scrapbook-stage");
    if (stageEl) {
        let touchStartX = 0;
        let touchStartY = 0;

        stageEl.addEventListener(
            "touchstart",
            (e) => {
                if (e.touches.length !== 1) return;
                touchStartX = e.touches[0].clientX;
                touchStartY = e.touches[0].clientY;
            },
            { passive: true }
        );

        stageEl.addEventListener(
            "touchend",
            (e) => {
                if (e.changedTouches.length !== 1) return;
                const dx = e.changedTouches[0].clientX - touchStartX;
                const dy = e.changedTouches[0].clientY - touchStartY;

                if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
                    if (dx < 0) {
                        foldHandlers.nextPage();
                    } else {
                        foldHandlers.prevPage();
                    }
                }
            },
            { passive: true }
        );
    }
}