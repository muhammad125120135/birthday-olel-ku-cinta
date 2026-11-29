// static/js/envelope-folds.js
import { motionPlay, prefersReducedMotion, EASE_SILKY, stagger } from "./motion-utils.js";
import { playCurrentTrackDirect } from "./audio-player.js";

// ============================================================================
// PENGHAPUS LATAR BELAKANG OTOMATIS (EDGE FLOOD-FILL + ANTI-ALIAS FEATHER)
// ============================================================================
const processedCutoutCache = new Map();

function processImageSrcRemoveBackground(src) {
    if (!src) return Promise.resolve(src);
    if (processedCutoutCache.has(src)) {
        return processedCutoutCache.get(src);
    }

    const promise = new Promise((resolve) => {
        const img = new Image();
        img.decoding = "async";

        img.onload = () => {
            try {
                const w = img.naturalWidth;
                const h = img.naturalHeight;
                if (!w || !h) {
                    resolve(src);
                    return;
                }

                const canvas = document.createElement("canvas");
                canvas.width = w;
                canvas.height = h;
                const ctx = canvas.getContext("2d", { willReadFrequently: true });
                ctx.drawImage(img, 0, 0, w, h);

                const imgData = ctx.getImageData(0, 0, w, h);
                const data = imgData.data;

                // 1. Periksa piksel tepi: jika sudah transparan (>35%), jangan diubah
                let transparentBorder = 0;
                let totalBorder = 0;
                const borderSamples = [];

                const inspectBorderPixel = (x, y) => {
                    const idx = (y * w + x) * 4;
                    const a = data[idx + 3];
                    totalBorder++;
                    if (a < 30) {
                        transparentBorder++;
                    } else {
                        borderSamples.push([data[idx], data[idx + 1], data[idx + 2]]);
                    }
                };

                for (let x = 0; x < w; x += 2) {
                    inspectBorderPixel(x, 0);
                    inspectBorderPixel(x, h - 1);
                }
                for (let y = 1; y < h - 1; y += 2) {
                    inspectBorderPixel(0, y);
                    inspectBorderPixel(w - 1, y);
                }

                if (totalBorder > 0 && transparentBorder / totalBorder > 0.35) {
                    resolve(src);
                    return;
                }

                // 2. Deteksi warna latar belakang dominan dari sudut-sudut gambar
                const corners = [
                    [0, 0],
                    [w - 1, 0],
                    [0, h - 1],
                    [w - 1, h - 1]
                ].map(([cx, cy]) => {
                    const i = (cy * w + cx) * 4;
                    return { r: data[i], g: data[i + 1], b: data[i + 2], a: data[i + 3] };
                });

                const colorDist = (r1, g1, b1, r2, g2, b2) =>
                    Math.hypot(r1 - r2, g1 - g2, b1 - b2);

                // Cari sudut yang warnanya cocok dengan mayoritas sudut lain
                let bg = null;
                for (let i = 0; i < corners.length; i++) {
                    if (corners[i].a < 180) continue;
                    let matches = 0;
                    for (let j = 0; j < corners.length; j++) {
                        if (
                            corners[j].a >= 180 &&
                            colorDist(corners[i].r, corners[i].g, corners[i].b, corners[j].r, corners[j].g, corners[j].b) < 42
                        ) {
                            matches++;
                        }
                    }
                    if (matches >= 3) {
                        bg = corners[i];
                        break;
                    }
                }

                // Jika sudut tidak seragam, jangan potong agar foto full-frame tetap aman
                if (!bg) {
                    resolve(src);
                    return;
                }

                // 3. BFS Flood-Fill dari seluruh tepi luar untuk menghapus background luar
                const visited = new Uint8Array(w * h);
                const queue = new Int32Array(w * h);
                let head = 0;
                let tail = 0;
                const HARD_TOL = 46;

                const tryEnqueue = (x, y) => {
                    const p = y * w + x;
                    if (visited[p]) return;
                    const idx = p * 4;
                    const a = data[idx + 3];
                    if (a < 25) {
                        visited[p] = 1;
                        queue[tail++] = p;
                        return;
                    }
                    const d = colorDist(data[idx], data[idx + 1], data[idx + 2], bg.r, bg.g, bg.b);
                    if (d <= HARD_TOL) {
                        visited[p] = 1;
                        queue[tail++] = p;
                    }
                };

                for (let x = 0; x < w; x++) {
                    tryEnqueue(x, 0);
                    tryEnqueue(x, h - 1);
                }
                for (let y = 1; y < h - 1; y++) {
                    tryEnqueue(0, y);
                    tryEnqueue(w - 1, y);
                }

                while (head < tail) {
                    const p = queue[head++];
                    const x = p % w;
                    const y = (p - x) / w;

                    if (x > 0) tryEnqueue(x - 1, y);
                    if (x < w - 1) tryEnqueue(x + 1, y);
                    if (y > 0) tryEnqueue(x, y - 1);
                    if (y < h - 1) tryEnqueue(x, y + 1);
                }

                // Jika hampir tidak ada piksel yang terhapus, kembalikan gambar asli
                if (tail < 16) {
                    resolve(src);
                    return;
                }

                // 4. Jadikan piksel background transparan + haluskan tepi anti-alias (feather)
                const SOFT_TOL = 82;
                for (let p = 0; p < w * h; p++) {
                    const idx = p * 4;
                    if (visited[p]) {
                        data[idx + 3] = 0;
                        continue;
                    }

                    const x = p % w;
                    const y = (p - x) / w;
                    const nearRemoved =
                        (x > 0 && visited[p - 1]) ||
                        (x < w - 1 && visited[p + 1]) ||
                        (y > 0 && visited[p - w]) ||
                        (y < h - 1 && visited[p + w]);

                    if (nearRemoved) {
                        const d = colorDist(data[idx], data[idx + 1], data[idx + 2], bg.r, bg.g, bg.b);
                        if (d < SOFT_TOL) {
                            const alphaFactor = Math.max(0.08, Math.min(1, (d - 22) / (SOFT_TOL - 22)));
                            data[idx + 3] = Math.round(data[idx + 3] * alphaFactor);
                        }
                    }
                }

                ctx.putImageData(imgData, 0, 0);
                canvas.toBlob((blob) => {
                    if (blob) {
                        resolve(URL.createObjectURL(blob));
                    } else {
                        resolve(src);
                    }
                }, "image/png");
            } catch (_) {
                // Jika dibuka lewat file:// lokal tanpa server, kembalikan src asli dengan aman
                resolve(src);
            }
        };

        img.onerror = () => resolve(src);
        img.src = src;
    });

    processedCutoutCache.set(src, promise);
    return promise;
}

function applyCutoutTransparency(container) {
    if (!container) return;
    const images = container.querySelectorAll("img.sb-item");
    images.forEach((imgEl) => {
        const rawSrc = imgEl.getAttribute("src");
        if (!rawSrc || rawSrc.startsWith("blob:")) return;

        processImageSrcRemoveBackground(rawSrc).then((cleanUrl) => {
            if (cleanUrl && cleanUrl !== rawSrc) {
                imgEl.src = cleanUrl;
                // Hapus multiply fallback karena background sudah benar-benar transparan
                imgEl.classList.remove("sb-blend-multiply");
            }
        });
    });
}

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
    `
    <div class="sb-collage sb-layout-1">
        <img src="static/scrapbook/1.png" alt="Memory 1" class="sb-item sb-p1-a" loading="eager">
        <img src="static/scrapbook/2.png" alt="Memory 2" class="sb-item sb-p1-b" loading="eager">
        <img src="static/scrapbook/18.png" alt="Fairy Sticker" class="sb-item sb-p1-fairy" loading="eager">
        <img src="static/scrapbook/21.png" alt="Chat Sticker" class="sb-item sb-blend-multiply sb-p1-chat" loading="eager">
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
        <img src="static/scrapbook/22.png" alt="Playful Chat" class="sb-item sb-blend-multiply sb-p5-chat" loading="lazy">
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

function preloadAndCleanScrapbookImages() {
    for (let i = 1; i <= 22; i++) {
        processImageSrcRemoveBackground(`static/scrapbook/${i}.png`);
    }
    for (let f = 1; f <= 5; f++) {
        processImageSrcRemoveBackground(`static/scrapbook/flower-${f}.png`);
    }
}

// ============================================================================
// ANIMASI BUKA AMPLOP BERURUTAN (SEGEL -> FLAP -> SURAT -> OVERLAY)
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

    // 1. Segel lilin lepas (0 ms)
    if (seal) {
        seal.classList.add("broken");
        motionPlay(seal, { scale: [1, 1.32, 0], rotate: [0, -10, 18], opacity: [1, 1, 0] }, { duration: 0.34, ease: EASE_SILKY });
    }

    // 2. Tutup atas amplop terbuka ke atas (220 ms)
    setTimeout(() => {
        if (flap) {
            flap.classList.add("open");
            motionPlay(flap, { rotateX: [0, 180] }, { duration: 0.52, ease: EASE_SILKY });
            setTimeout(() => {
                flap.style.zIndex = "1";
            }, 240);
        }
    }, 220);

    // 3. Kertas surat menyembul keluar dari dalam amplop (520 ms)
    setTimeout(() => {
        if (letterPeek) {
            letterPeek.classList.add("pulled");
            motionPlay(letterPeek, { y: [-14, -82], scale: [1, 1.05] }, { duration: 0.55, ease: EASE_SILKY });
        }
    }, 520);

    // 4. Layar amplop terangkat & konten utama muncul (1050 ms)
    setTimeout(() => {
        if (overlay) {
            overlay.classList.add("opened");
            motionPlay(overlay, { y: ["0%", "-100%"], opacity: [1, 0] }, { duration: 0.85, ease: EASE_SILKY });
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

    if (prevBtn) {
        prevBtn.disabled = index <= 0;
    }
    if (nextBtn) {
        nextBtn.disabled = index >= total - 1;
        nextBtn.textContent = index >= total - 1 ? "Selesai ♥" : "Berikutnya →";
    }
}

function renderStaticSpread(index) {
    const leftEl = document.getElementById("scrapbook-base-left");
    const rightEl = document.getElementById("scrapbook-base-right");

    if (leftEl) leftEl.innerHTML = buildLeftPageHTML(index);
    if (rightEl) {
        rightEl.innerHTML = buildRightPageHTML(index);
        applyCutoutTransparency(rightEl);
    }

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
        applyCutoutTransparency(rightEl);

        frontEl.innerHTML = buildRightPageHTML(currentSpread);
        applyCutoutTransparency(frontEl);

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
        applyCutoutTransparency(frontEl);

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
    setTimeout(preloadAndCleanScrapbookImages, 350);

    // Navigasi geser (swipe) untuk layar sentuh / HP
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

    // Navigasi tombol panah keyboard (← / →) setelah amplop dibuka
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