document.addEventListener("DOMContentLoaded", () => {
    // 1. Toggle Navigasi Mobile
    const navToggle = document.querySelector(".nav-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (navToggle && navMenu) {
        navToggle.addEventListener("click", () => {
            const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
            navToggle.setAttribute("aria-expanded", String(!isExpanded));
            navMenu.classList.toggle("open");
        });

        // Tutup menu mobile otomatis saat tautan diklik
        const navLinks = navMenu.querySelectorAll("a");
        navLinks.forEach((link) => {
            link.addEventListener("click", () => {
                navToggle.setAttribute("aria-expanded", "false");
                navMenu.classList.remove("open");
            });
        });
    }

    // 2. Perpindahan Tab Menu (Paket Hemat vs Menu Ala Carte)
    const tabButtons = document.querySelectorAll(".tab-btn");
    const menuPanels = document.querySelectorAll(".menu-panel");

    tabButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const targetId = button.getAttribute("data-target");

            tabButtons.forEach((btn) => {
                btn.classList.remove("active");
                btn.setAttribute("aria-selected", "false");
            });

            menuPanels.forEach((panel) => {
                panel.classList.remove("active");
            });

            button.classList.add("active");
            button.setAttribute("aria-selected", "true");

            const targetPanel = document.getElementById(targetId);
            if (targetPanel) {
                targetPanel.classList.add("active");
            }
        });
    });

    // 3. Salin Plus Code Lokasi ke Clipboard
    const copyBtn = document.getElementById("copy-address-btn");
    const copyFeedback = document.getElementById("copy-feedback");
    const plusCode = "6955+CQ4 Pringgokusuman, Kota Yogyakarta";

    if (copyBtn && copyFeedback) {
        copyBtn.addEventListener("click", async () => {
            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(plusCode);
                } else {
                    const tempInput = document.createElement("textarea");
                    tempInput.value = plusCode;
                    document.body.appendChild(tempInput);
                    tempInput.select();
                    document.execCommand("copy");
                    document.body.removeChild(tempInput);
                }
                copyFeedback.textContent = "Plus Code berhasil disalin: " + plusCode;
            } catch (err) {
                copyFeedback.textContent = "Gagal menyalin otomatis. Silakan salin manual: " + plusCode;
            }

            setTimeout(() => {
                copyFeedback.textContent = "";
            }, 4000);
        });
    }
});
