// static/js/envelope-folds.js
import { motionPlay, prefersReducedMotion, EASE_SILKY, stagger } from "./motion-utils.js";
import { playCurrentTrackDirect } from "./audio-player.js";

// ============================================================================
// KONTEN HALAMAN KIRI SCRAPBOOK (HALAMAN 1 - 9)
// ============================================================================
const SCRAPBOOK_PAGES = [
    {
        chapter: "No. 01",
        date: "12 . 12 . 2026",
        greeting: "Happy 19th Birthday, Lowfy! 🎂✨",
        paragraphs: [
            "Selamat ulang tahun yang ke-19 ya, sayang. Rasanya baru kemarin kita sibuk bertukar cerita soal hal-hal kecil, dan hari ini kamu resmi membuka bab baru dengan versi dirimu yang jauh lebih hangat dan dewasa.",
            "Di lembar-lembar kecil ini, aku kumpulkan potongan doa, cerita, dan jejak tawa kita sebagai pengingat betapa berharganya kehadiranmu."
        ],
        footer: "entry 01/09 • a brand new chapter"
    },
    {
        chapter: "No. 02",
        date: "New Horizons",
        greeting: "Langkah Baru di Dunia Kuliah 🎓",
        paragraphs: [
            "Memasuki dunia perkuliahan tentu bukan perjalanan yang sederhana. Banyak suasana baru, ritme baru, dan hal-hal asing yang harus kamu pelajari dari nol.",
            "Tapi melihat caramu pelan-pelan menyesuaikan diri dan tetap berusaha memberi yang terbaik di setiap hari selalu bikin aku diam-diam kagum."
        ],
        footer: "entry 02/09 • blooming step by step"
    },
    {
        chapter: "No. 03",
        date: "Quiet Comfort",
        greeting: "Saat Hari Terasa Riwueh & Penuh 💭",
        paragraphs: [
            "Aku tahu ada hari-hari ketika tugas datang bertubi-tubi, kepala terasa penuh, badan lelah, atau tiba-tiba muncul ragu pada diri sendiri.",
            "Kalau hari seperti itu mampir, berhenti sebentar dan tarik napas ya. Kamu nggak harus selalu terlihat kuat atau menanggung semuanya sendirian."
        ],
        footer: "entry 03/09 • breathe & take it slow"
    },
    {
        chapter: "No. 04",
        date: "Side by Side",
        greeting: "Ingat, Kamu Nggak Pernah Sendiri 🤍",
        paragraphs: [
            "Seberat apa pun hari yang sedang kamu lewati, kamu nggak berjalan sendirian. Ada aku yang selalu siap menampung cerita randommu, keluh kesahmu, bahkan diamnya kamu sekalipun.",
            "Kita lewati pelan-pelan bareng ya, satu langkah demi satu langkah."
        ],
        footer: "entry 04/09 • always in your corner"
    },
    {
        chapter: "No. 05",
        date: "Little Laughs",
        greeting: "Menemani di Setiap Suasana 🌸",
        paragraphs: [
            "Aku ingin selalu ada di sisimu—bukan cuma saat kita tertawa lepas menertawakan hal-hal receh, tapi juga saat kamu butuh bahu untuk bersandar setelah hari yang panjang.",
            "Semoga tawa-tawa kecil kita selalu cukup untuk memulihkan energi dan senyummu lagi."
        ],
        footer: "entry 05/09 • pocket full of joy"
    },
    {
        chapter: "No. 06",
        date: "So Proud",
        greeting: "Bangga Sekali Sama Kamu, Olel ✨",
        paragraphs: [
            "Terima kasih sudah bertahan sejauh ini, sudah melewati banyak hal yang mungkin nggak semua orang tahu beratnya.",
            "Aku bangga sekali sama kamu—sama ketulusanmu, kesabaranmu, dan caramu tetap menjadi pribadi yang lembut serta cantik luar dalam."
        ],
        footer: "entry 06/09 • genuinely proud of you"
    },
    {
        chapter: "No. 07",
        date: "19th Wishes",
        greeting: "Doa & Harapan di Usia 19 🌟",
        paragraphs: [
            "Di umur 19 tahun ini, semoga semesta selalu ramah padamu. Semoga setiap langkahmu dilapangkan, kesehatanmu selalu terjaga, dan satu per satu mimpi yang diam-diam kamu simpan menemukan jalannya.",
            "Semoga kebahagiaan selalu tahu jalan pulang ke hatimu."
        ],
        footer: "entry 07/09 • may all wishes bloom"
    },
    {
        chapter: "No. 08",
        date: "Safe Harbor",
        greeting: "Tempat Pulang & Pelukan 🫂",
        paragraphs: [
            "Kapan pun dunia di luar terasa terlalu bising atau melelahkan, ingat selalu kalau kamu punya rumah yang aman untuk pulang.",
            "Peluk hangat dari jauh maupun dekat selalu siap bikin hatimu tenang kembali."
        ],
        footer: "entry 08/09 • your safe place"
    },
    {
        chapter: "No. 09",
        date: "Forever & Always",
        greeting: "Terima Kasih Sudah Lahir di Dunia 💌",
        paragraphs: [
            "Terima kasih sudah hadir dan bikin hari-hariku jauh lebih berwarna. Selamat merayakan usiamu yang ke-19, kesayanganku."
        ],
        closing: "Happy Birthday once again, Lowfy!",
        signature: "I love you so much, always ♥",
        footer: "entry 09/09 • end of scrapbook"
    }
];

// ============================================================================
// KOLASE HALAMAN KANAN SCRAPBOOK (HALAMAN 1 - 9 + AKSEN BUNGA)
// ============================================================================
const SCRAPBOOK_RIGHT_COLLAGES = [
    `
    <div class="sb-collage sb-layout-1">
        <img src="static/scrapbook/1.png" alt="Memory 1" class="sb-item sb-p1-a" loading="eager">
        <img src="static/scrapbook/2.png" alt="Memory 2" class="sb-item sb-p1-b" loading="eager">
        <img src="static/scrapbook/18.png" alt="Fairy Sticker" class="sb-item sb-p1-fairy" loading="eager">
        <img src="static/scrapbook/21.png" alt="Chat Sticker" class="sb-item sb-p1-chat" loading="eager">
        <img src="static/scrapbook/flower-1.png" alt="Sakura Flower" class="sb-item sb-flower sb-p1-flower" loading="eager">
    </div>
    `,
    `
    <div class="sb-collage sb-layout-2">
        <img src="static/scrapbook/5.png" alt="Pink Camera" class="sb-item sb-p2-cam" loading="lazy">
        <img src="static/scrapbook/17.png" alt="Clipped Photo" class="sb-item sb-p2-clip" loading="lazy">
        <img src="static/scrapbook/flower-3.png" alt="Pink Daisy" class="sb-item sb-flower sb-p2-flower" loading="lazy">
    </div>
    `,
    `
    <div class="sb-collage sb-layout-3">
        <img src="static/scrapbook/9.png" alt="Silver Camera" class="sb-item sb-p3-cam" loading="lazy">
        <img src="static/scrapbook/20.png" alt="Paint Toolbar" class="sb-item sb-p3-tool" loading="lazy">
    </div>
    `,
    `
    <div class="sb-collage sb-layout-4">
        <img src="static/scrapbook/12.png" alt="Strawberry Frame" class="sb-item sb-p4-f1" loading="lazy">
        <img src="static/scrapbook/13.png" alt="Apple Frame" class="sb-item sb-p4-f2" loading="lazy">
        <img src="static/scrapbook/14.png" alt="Dragonfruit Frame" class="sb-item sb-p4-f3" loading="lazy">
        <img src="static/scrapbook/15.png" alt="Avocado Frame" class="sb-item sb-p4-f4" loading="lazy">
    </div>
    `,
    `
    <div class="sb-collage sb-layout-5">
        <img src="static/scrapbook/3.png" alt="Newspaper Funny" class="sb-item sb-p5-news1" loading="lazy">
        <img src="static/scrapbook/4.png" alt="Newspaper Grid" class="sb-item sb-p5-news2" loading="lazy">
        <img src="static/scrapbook/22.png" alt="Playful Chat" class="sb-item sb-p5-chat" loading="lazy">
    </div>
    `,
    `
    <div class="sb-collage sb-layout-6">
        <img src="static/scrapbook/6.png" alt="Golden Hour Portrait" class="sb-item sb-p6-hero" loading="lazy">
        <img src="static/scrapbook/flower-4.png" alt="Peach Blossom" class="sb-item sb-flower sb-p6-flower" loading="lazy">
    </div>
    `,
    `
    <div class="sb-collage sb-layout-7">
        <img src="static/scrapbook/7.png" alt="Rainbow Clip" class="sb-item sb-p7-top" loading="lazy">
        <img src="static/scrapbook/8.png" alt="Red Clip Stamp" class="sb-item sb-p7-bot" loading="lazy">
        <img src="static/scrapbook/flower-2.png" alt="Soft Pink Flower" class="sb-item sb-flower sb-p7-flower" loading="lazy">
    </div>
    `,
    `
    <div class="sb-collage sb-layout-8">
        <img src="static/scrapbook/16.png" alt="Mirror Polaroid" class="sb-item sb-p8-polaroid" loading="lazy">
        <img src="static/scrapbook/19.png" alt="Berry Cats" class="sb-item sb-p8-cats" loading="lazy">
        <img src="static/scrapbook/flower-5.png" alt="Golden Sunflower" class="sb-item sb-flower sb-p8-flower" loading="lazy">
    </div>
    `,
    `
    <div class="sb-collage sb-layout-9">
        <img src="static/scrapbook/10.png" alt="Blue Photobooth" class="sb-item sb-p9-strip1" loading="lazy">
        <img src="static/scrapbook/11.png" alt="Serasee Film Strip" class="sb-item sb-p9-strip2" loading="lazy">
    </div>
    `
];

const SCRAPBOOK_MEMORY_DETAILS = [
    { label: "first page", title: "a little piece of us", note: "keep this moment close", mood: "♥" },
    { label: "new horizons", title: "you are doing so well", note: "one brave step at a time", mood: "✦" },
    { label: "soft reminder", title: "breathe, my love", note: "you never have to rush", mood: "☁" },
    { label: "side by side", title: "always on your team", note: "you are never alone", mood: "♡" },
    { label: "little laughs", title: "save the silly moments", note: "they are my favorite too", mood: "☺" },
    { label: "proud of you", title: "look how far you have come", note: "more magic is on its way", mood: "★" },
    { label: "birthday wish", title: "may your wishes bloom", note: "nineteen looks lovely on you", mood: "✿" },
    { label: "safe harbor", title: "home is with you", note: "a warm hug, whenever you need it", mood: "☾" },
    { label: "forever keepsake", title: "to many more memories", note: "happy nineteenth, sweetheart", mood: "∞" }
];

const PAGE_IMAGE_MAP = [
    ["static/scrapbook/1.png", "static/scrapbook/2.png", "static/scrapbook/18.png", "static/scrapbook/21.png", "static/scrapbook/flower-1.png"],
    ["static/scrapbook/5.png", "static/scrapbook/17.png", "static/scrapbook/flower-3.png"],
    ["static/scrapbook/9.png", "static/scrapbook/20.png"],
    ["static/scrapbook/12.png", "static/scrapbook/13.png", "static/scrapbook/14.png", "static/scrapbook/15.png"],
    ["static/scrapbook/3.png", "static/scrapbook/4.png", "static/scrapbook/22.png"],
    ["static/scrapbook/6.png", "static/scrapbook/flower-4.png"],
    ["static/scrapbook/7.png", "static/scrapbook/8.png", "static/scrapbook/flower-2.png"],
    ["static/scrapbook/16.png", "static/scrapbook/19.png", "static/scrapbook/flower-5.png"],
    ["static/scrapbook/10.png", "static/scrapbook/11.png"]
];

const preloadedImages = new Set();

function prefetchAdjacentSpread(index) {
    const nextList = PAGE_IMAGE_MAP[index + 1];
    if (!nextList) return;

    const run = () => {
        nextList.forEach((src) => {
            if (preloadedImages.has(src)) return;
            preloadedImages.add(src);
            const img = new Image();
            img.decoding = "async";
            img.src = src;
        });
    };

    if ("requestIdleCallback" in window) {
        window.requestIdleCallback(run, { timeout: 1000 });
    } else {
        setTimeout(run, 300);
    }
}

// ============================================================================
// STATE & PEMBANGUN HTML HALAMAN KIRI / KANAN
// ============================================================================
let isEnvelopeOpened = false;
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
    const detail = SCRAPBOOK_MEMORY_DETAILS[index] || SCRAPBOOK_MEMORY_DETAILS[0];
    return `
        <div class="page-lace-border"></div>
        <div class="scrapbook-right-inner">
            <div class="scrapbook-right-slot" data-spread="${index + 1}">
                <div class="sb-memory-header">
                    <span>memory ${String(index + 1).padStart(2, "0")}</span>
                    <span>${detail.mood}</span>
                </div>
                <div class="sb-washi-tape sb-washi-top"></div>
                <div class="sb-washi-tape sb-washi-bottom"></div>
                <span class="sb-sparkle sb-sparkle-one">✦</span>
                <span class="sb-sparkle sb-sparkle-two">♡</span>
                <span class="sb-sparkle sb-sparkle-three">✧</span>
                ${collageContent}
                <div class="sb-memory-note">
                    <span class="sb-note-pin">✦</span>
                    <span class="sb-note-label">${detail.label}</span>
                    <strong>${detail.title}</strong>
                    <em>${detail.note}</em>
                </div>
            </div>
        </div>
        <div class="page-corner-curl"></div>
    `;
}

// ============================================================================
// ANIMASI BUKA AMPLOP BERURUTAN
// ============================================================================
function openGift(event) {
    if (event) event.stopPropagation();
    if (isEnvelopeOpened) return;
    isEnvelopeOpened = true;

    const overlay = document.getElementById("envelope-overlay");
    const card = document.getElementById("envelope-card");
    const seal = document.getElementById("wax-seal");
    const flap = document.getElementById("env-flap-top");
    const letterPeek = document.getElementById("env-letter-peek");
    const mainContent = document.getElementById("main-content");

    if (card) {
        card.classList.add("opening");
        motionPlay(card, { scale: [1, 1.03, 1] }, { duration: 0.45, ease: EASE_SILKY });
    }

    playCurrentTrackDirect(true);

    if (seal) {
        seal.classList.add("broken");
        motionPlay(seal, { scale: [1, 1.32, 0], rotate: [0, -10, 18], opacity: [1, 1, 0] }, { duration: 0.34, ease: EASE_SILKY });
    }

    setTimeout(() => {
        if (flap) {
            flap.classList.add("open");
            motionPlay(flap, { rotateX: [0, 180] }, { duration: 0.52, ease: EASE_SILKY });
            setTimeout(() => {
                flap.style.zIndex = "1";
            }, 240);
        }
    }, 220);

    setTimeout(() => {
        if (letterPeek) {
            letterPeek.classList.add("pulled");
            motionPlay(letterPeek, { y: [-14, -82], scale: [1, 1.05] }, { duration: 0.55, ease: EASE_SILKY });
        }
    }, 520);

// 4. Layar amplop terangkat & konten utama + mini player muncul (1050 ms)
    setTimeout(() => {
        if (overlay) {
            overlay.classList.add("opened");
            motionPlay(overlay, { y: ["0%", "-100%"], opacity: [1, 0] }, { duration: 0.85, ease: EASE_SILKY });
        }

        const miniPlayer = document.getElementById("mini-player");
        if (miniPlayer) {
            miniPlayer.classList.add("show-player");
            miniPlayer.style.opacity = "1";
            miniPlayer.style.pointerEvents = "auto";
        }

        if (mainContent) {
            mainContent.classList.add("visible");
            mainContent.style.opacity = "1";
            mainContent.style.pointerEvents = "auto";

            const heroItems = mainContent.querySelectorAll(".hero-stagger");
            if (heroItems.length > 0) {
                motionPlay(
                    heroItems,
                    { opacity: [0, 1], y: [24, 0], scale: [0.97, 1] },
                    { duration: 0.72, delay: stagger(0.1), ease: EASE_SILKY }
                );
            }
        }

        prefetchAdjacentSpread(currentSpread);

        setTimeout(() => {
            if (overlay) {
                overlay.style.display = "none";
            }
        }, 900);
    }, 1050);
}

// ============================================================================
// RENDER & NAVIGASI FLIPBOOK 3D SCRAPBOOK
// ============================================================================
function updateNavigationUI(index) {
    const total = SCRAPBOOK_PAGES.length;

    const badge = document.getElementById("fold-counter-badge");
    if (badge) {
        badge.textContent = `Halaman ${index + 1} / ${total}`;
    }

    const prevBtn = document.getElementById("btn-prev-fold");
    const nextBtn = document.getElementById("btn-next-fold");

    if (prevBtn) prevBtn.disabled = index <= 0;
    if (nextBtn) {
        nextBtn.disabled = index >= total - 1;
        nextBtn.textContent = index >= total - 1 ? "Selesai ♥" : "Berikutnya →";
    }
}

function renderStaticSpread(index) {
    const leftEl = document.getElementById("scrapbook-base-left");
    const rightEl = document.getElementById("scrapbook-base-right");

    if (leftEl) leftEl.innerHTML = buildLeftPageHTML(index);
    if (rightEl) rightEl.innerHTML = buildRightPageHTML(index);

    updateNavigationUI(index);
}

function flipToSpread(targetIndex) {
    const total = SCRAPBOOK_PAGES.length;
    if (isFlipping || targetIndex < 0 || targetIndex >= total || targetIndex === currentSpread) {
        return;
    }

    const leftEl = document.getElementById("scrapbook-base-left");
    const rightEl = document.getElementById("scrapbook-base-right");
    const leafEl = document.getElementById("scrapbook-flip-leaf");
    const frontEl = document.getElementById("scrapbook-flip-front");
    const backEl = document.getElementById("scrapbook-flip-back");

    const isMobileStack = window.innerWidth <= 780 || prefersReducedMotion;

    if (isMobileStack || !leftEl || !rightEl || !leafEl || !frontEl || !backEl) {
        isFlipping = true;
        const slideDir = targetIndex > currentSpread ? 14 : -14;
        currentSpread = targetIndex;
        renderStaticSpread(currentSpread);
        prefetchAdjacentSpread(currentSpread);

        if (!prefersReducedMotion && leftEl && rightEl) {
            motionPlay([leftEl, rightEl], { opacity: [0.35, 1], x: [slideDir, 0] }, { duration: 0.36, ease: EASE_SILKY });
        }

        setTimeout(() => {
            isFlipping = false;
        }, 320);
        return;
    }

    isFlipping = true;
    const isForward = targetIndex > currentSpread;

    if (isForward) {
        rightEl.innerHTML = buildRightPageHTML(targetIndex);
        frontEl.innerHTML = buildRightPageHTML(currentSpread);
        backEl.innerHTML = buildLeftPageHTML(targetIndex);

        leafEl.style.transition = "none";
        leafEl.style.transform = "rotateY(0deg)";
        leafEl.classList.add("is-active");

        void leafEl.offsetWidth;

        leafEl.style.transition = "transform 0.65s cubic-bezier(0.45, 0.05, 0.25, 1)";
        leafEl.style.transform = "rotateY(-180deg)";
    } else {
        leftEl.innerHTML = buildLeftPageHTML(targetIndex);
        frontEl.innerHTML = buildRightPageHTML(targetIndex);
        backEl.innerHTML = buildLeftPageHTML(currentSpread);

        leafEl.style.transition = "none";
        leafEl.style.transform = "rotateY(-180deg)";
        leafEl.classList.add("is-active");

        void leafEl.offsetWidth;

        leafEl.style.transition = "transform 0.65s cubic-bezier(0.45, 0.05, 0.25, 1)";
        leafEl.style.transform = "rotateY(0deg)";
    }

    updateNavigationUI(targetIndex);

    setTimeout(() => {
        currentSpread = targetIndex;
        renderStaticSpread(currentSpread);
        prefetchAdjacentSpread(currentSpread);

        leafEl.classList.remove("is-active");
        leafEl.style.transition = "none";
        frontEl.innerHTML = "";
        backEl.innerHTML = "";
        isFlipping = false;
    }, 670);
}

// ============================================================================
// HANDLER GLOBAL & INISIALISASI
// ============================================================================
function foldPrev() {
    flipToSpread(currentSpread - 1);
}

function unfoldNext() {
    flipToSpread(currentSpread + 1);
}

export const envelopeFoldHandlers = {
    openGift,
    foldPrev,
    unfoldNext,
    prevSpread: foldPrev,
    nextSpread: unfoldNext,
    prevPage: foldPrev,
    nextPage: unfoldNext,
    goToPage: (pageNumber) => flipToSpread(pageNumber - 1)
};

export function initFolds() {
    renderStaticSpread(currentSpread);

    const bookEl = document.getElementById("scrapbook-book");
    if (bookEl) {
        let touchStartX = 0;
        let touchStartY = 0;

        bookEl.addEventListener(
            "touchstart",
            (e) => {
                if (e.touches.length !== 1) return;
                touchStartX = e.touches[0].clientX;
                touchStartY = e.touches[0].clientY;
            },
            { passive: true }
        );

        bookEl.addEventListener(
            "touchend",
            (e) => {
                if (e.changedTouches.length !== 1) return;
                const dx = e.changedTouches[0].clientX - touchStartX;
                const dy = e.changedTouches[0].clientY - touchStartY;

                if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
                    if (dx < 0) {
                        unfoldNext();
                    } else {
                        foldPrev();
                    }
                }
            },
            { passive: true }
        );
    }

    document.addEventListener("keydown", (e) => {
        if (!isEnvelopeOpened) return;
        const activeTag = document.activeElement ? document.activeElement.tagName : "";
        if (activeTag === "TEXTAREA" || activeTag === "INPUT") return;

        const modal = document.getElementById("modal");
        if (modal && modal.classList.contains("show")) return;

        if (e.key === "ArrowRight") {
            unfoldNext();
        } else if (e.key === "ArrowLeft") {
            foldPrev();
        }
    });
}