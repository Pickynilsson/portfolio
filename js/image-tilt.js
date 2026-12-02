/* =========================================
   REUSABLE 3D IMAGE TILT ANIMATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const tiltImages = document.querySelectorAll(".image-tilt");

    const canHover = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!canHover || reducedMotion) return;


    /* Animation Settings */

    const maxTilt = 25;
    const hoverScale = 1.05;


    tiltImages.forEach((image) => {

        const container = image.parentElement;


        /* Mouse Movement */

        container.addEventListener("mousemove", (event) => {

            const rect = container.getBoundingClientRect();

            const mouseX = event.clientX - rect.left;
            const mouseY = event.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX =
                ((centerY - mouseY) / centerY) * maxTilt;

            const rotateY =
                ((mouseX - centerX) / centerX) * maxTilt;

            image.style.transition = "transform 0.1s ease-out";

            image.style.transform = `
                perspective(1200px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                scale(${hoverScale})
            `;

        });


        /* Return to Original Position */

        container.addEventListener("mouseleave", () => {

            image.style.transition = "transform 0.6s ease-out";

            image.style.transform = `
                perspective(1200px)
                rotateX(0deg)
                rotateY(0deg)
                scale(1)
            `;

        });

    });

});