const swiper = new Swiper('.swiper', {
    direction: 'horizontal',

    loop: true,

    autoplay: {
        delay: 3000
    },

    speed: 1000,

    virtual: { enabled: true },

    //Ефекти не додав, бо стандартний варіант виглядає набагато краще

    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },

    pagination: {
        el: '.swiper-pagination',
        clickable: true, // Дозволяє клікати по крапках
    }
});