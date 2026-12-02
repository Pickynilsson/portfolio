/* =========================================
   REUSABLE IMAGE LIGHTBOX
========================================= */

const imageLightbox =
    document.getElementById("image-lightbox");

if (imageLightbox) {

    const lightboxImage =
        imageLightbox.querySelector(".lightbox-image");

    const lightboxClose =
        imageLightbox.querySelector(".lightbox-close");

    const lightboxTriggers =
        document.querySelectorAll("[data-lightbox-src]");

    let activeTrigger = null;
    let previousOverflow = "";


    /* =====================================
       1. OPEN LIGHTBOX
    ===================================== */

    lightboxTriggers.forEach((trigger) => {

        trigger.addEventListener("click", () => {

            const imageSource =
                trigger.dataset.lightboxSrc;

            const previewImage =
                trigger.querySelector("img");

            if (!imageSource || imageLightbox.open) {
                return;
            }

            activeTrigger = trigger;

            lightboxImage.src = imageSource;

            lightboxImage.alt = previewImage
                ? previewImage.alt
                : "Enlarged project image";

            previousOverflow =
                document.body.style.overflow;

            imageLightbox.showModal();

            document.body.style.overflow = "hidden";

            lightboxClose.focus();

        });

    });


    /* =====================================
       2. CLOSE BUTTON
    ===================================== */

    lightboxClose.addEventListener("click", () => {

        imageLightbox.close();

    });


    /* =====================================
       3. CLICK OUTSIDE THE IMAGE
    ===================================== */

    imageLightbox.addEventListener("click", (event) => {

        if (event.target === imageLightbox) {

            imageLightbox.close();

        }

    });


    /* =====================================
       4. RESTORE PAGE AFTER CLOSING
    ===================================== */

    imageLightbox.addEventListener("close", () => {

        document.body.style.overflow =
            previousOverflow;

        lightboxImage.removeAttribute("src");

        if (activeTrigger) {

            activeTrigger.focus();

            activeTrigger = null;

        }

    });

}