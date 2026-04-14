var swiper = new Swiper(".mySwiper", {

        scrollbar: {
            el: ".swiper-scrollbar",
            draggable: true,
            hide: false
        },

        breakpoints: {
            0: {
                slidesPerView: 2,
                spaceBetween: 9,
                grid: {
                    rows: 2,
                    fill: "row",
                },
            },
            1280: {
                slidesPerView: 3,
                spaceBetween: 20,
                grid: { rows: 1 }
            },
            1712: {
                slidesPerView: 4,
                spaceBetween: 20,
            }
        },
    });
    window.addEventListener('resize', () => {
    swiper.update();
});