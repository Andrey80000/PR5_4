const modalAuth = document.querySelector('.modal-auth');
const buttonAuth = document.querySelector('.button-auth');
const buttonOut = document.querySelector('.button-out');
const buttonCloseAuth = document.querySelector('.close-auth');
const buttonLogin = document.querySelector('.button-login');
const userName = document.querySelector('.user-name');
const loginInput = document.querySelector('#login');

modalAuth.addEventListener('submit', function(event) {
    event.preventDefault();
});

buttonAuth.addEventListener('click', function() {
    modalAuth.classList.add('is-open');
    disableScroll();
    Auth();
});

buttonOut.addEventListener('click', function() {
    localStorage.removeItem('userLogin');
    loginInput.value = "";
    Auth();
})

modalAuth.addEventListener('click', function(event) {
    if (event.target.classList.contains('is-open')) {
        modalAuth.classList.remove('is-open');
        enableScroll();
    }
})

window.disableScroll = function() {
    document.body.dbScrollY = window.scrollY

    document.body.style.cssText = `
        position: fixed;
        top: ${-window.scrollY}px;
        left: 0;
        width: 100%;
        overflow: hidden;
        heigh: 100vh;
    `
}

window.enableScroll = function() {
    document.body.style.cssText = '';
    window.scroll({top: document.body.dbScrollY})
}

const Auth = () => {
    loginInput.removeAttribute('style');

    const check = () => {
        const login = localStorage.getItem('userLogin');
        if (login) {
            userName.style.display = 'block';
            buttonAuth.style.display = 'none';
            buttonOut.style.display = 'block';
            userName.textContent = login;
        } else {
            userName.style.display = 'none';
            buttonAuth.style.display = 'block';
            buttonOut.style.display = 'none';
            userName.textContent = "";
        }
    }

    check();

    buttonCloseAuth.onclick = () => {
        modalAuth.classList.remove('is-open');
        enableScroll();
    }

    buttonLogin.onclick = () => {
        if (loginInput.value) {
            localStorage.setItem('userLogin', loginInput.value);
            modalAuth.classList.remove('is-open');
            check();
            enableScroll();
        } else {
            loginInput.style.borderColor = 'red';
        }
    }
}

const goodsList = [
    {
        title: "Піца Везувій",
        img: "img/pizza-plus/pizza-vesuvius.jpg",
        ing: "Соус томатний, сир «Моцарелла», шинка, пепероні, перець «Халапіння», соус «Тобаско», томати.",
        price: "545 ₴"
    },
    {
        title: "Піца BBQ",
        img: "img/pizza-plus/pizza-girls.jpg",
        ing: "Соус томатний, пісне тісто, нежирний сир, кукурудза, цибуля,маслини, гриби, помідори, болгарський перець.",
        price: "150 ₴"
    },
    {
        title: "іца Оле-Оле",
        img: "img/pizza-plus/pizza-oleole.jpg",
        ing: "Соус томатний, сир «Моцарелла», черрі, маслини, зелень, майонез.",
        price: "440 ₴"
    },
    {
        title: "Піца Плюс",
        img: "img/pizza-plus/pizza-plus.jpg",
        ing: "Соус томатний, сир «Моцарелла», сир «Чеддер», томат, пепероні, телятина, гриби, бекон, болгарський перець.",
        price: "405 ₴"
    },
    {
        title: "Піца Гавайська",
        img: "img/pizza-plus/pizza-hawaiian.jpg",
        ing: "Соус томатний, сир «Моцарелла», шинка, ананаси.",
        price: "340 ₴"
    },
    {
        title: "Піца Класика",
        img: "img/pizza-plus/pizza-classic.jpg",
        ing: "Соус томатний, сир «Моцарелла», сир «Пармезан», шинка, салямі, гриби.",
        price: "310 ₴"
    }
];

const restaurantsList = [
    {
        title: "Піца плюс",
        img: "img/pizza-plus/preview.jpg",
        time: "50 хвилин",
        rating: "4.5",
        price: "від 200 ₴",
        category: "Піца"
    },
    {
        title: "Танукі",
        img: "img/tanuki/preview.jpg",
        time: "60 хвилин",
        rating: "4.5",
        price: "От 1 200 ₴",
        category: "Суші, роли"
    },
    {
        title: "FoodBand",
        img: "img/food-band/preview.jpg",
        time: "40 хвилин",
        rating: "4.5",
        price: "От 150 ₴",
        category: "Піца"
    },
    {
        title: "Ikigai",
        img: "img/palki-skalki/preview.jpg",
        time: "55 хвилин",
        rating: "4.5",
        price: "От 250 ₴",
        category: "Піца"
    },
    {
        title: "Пузата хата",
        img: "img/gusi-lebedi/preview.jpg",
        time: "75 хвилин",
        rating: "4.5",
        price: "От 300 ₴",
        category: "Українські страви"
    },
    {
        title: "PizzaBurger",
        img: "img/pizza-burger/preview.jpg",
        time: "45 хвилин",
        rating: "4.5",
        price: "От 700 ₴",
        category: "Піца"
    }
];

const menu = document.querySelector('.menu');
const restaurants = document.querySelector('.restaurants');
const cardsMenu = document.querySelector('.cards-menu');
const cardsRestaurants = document.querySelector('.cards-restaurants');
const logo = document.querySelector(".logo");
const containerPromo = document.querySelector('.container-promo');

function createCardGood(good) {
    const card = document.createElement('section');
    card.className = 'card';

    card.insertAdjacentHTML('beforeend', `
        <img src="${good.img}" alt="image" class="card-image" />
		<div class="card-text">
            <div class="card-heading">
                <h3 class="card-title card-title-reg">${good.title}</h3>
            </div>
            <div class="card-info">
                <div class="ingredients">${good.ing}</div>
            </div>
            <div class="card-buttons">
                <button class="button button-primary button-add-cart">
                    <span class="button-card-text">У кошик</span>
                    <span class="button-cart-svg"></span>
                </button>
                <strong class="card-price-bold">${good.price}</strong>
            </div>
		</div>
    `);

    cardsMenu.insertAdjacentElement('beforeend', card);
}

function createCardRestaurant(restaurant) {
    const card = document.createElement('section');
    card.className = 'card-restaurant';
    card.classList.add('card');

    card.insertAdjacentHTML('beforeend', `
        <img src="${restaurant.img}" alt="image" class="card-image" />
        <div class="card-text">
            <div class="card-heading">
                <h3 class="card-title">${restaurant.title}</h3>
                <span class="card-tag tag">${restaurant.time}</span>
            </div>
            <div class="card-info">
                <div class="rating">
                    ${restaurant.rating}
                </div>
                <div class="price">${restaurant.price}</div>
                <div class="category">${restaurant.category}</div>
            </div>
        </div>
    `);

    cardsRestaurants.insertAdjacentElement('beforeend', card);
}

function renderCards(list) {
    if (list == restaurantsList) {
        restaurantsList.forEach(restaurant => {
            createCardRestaurant(restaurant);
        });
    }

    if (list == goodsList) {
        goodsList.forEach(good => {
            createCardGood(good);
        });
    }
}

function openGoods(event) {
    const login = localStorage.getItem('userLogin');

    if (login) {
        const target = event.target;

        const restaurant = target.closest('.card-restaurant');

        if (restaurant) {
            cardsRestaurants.textContent = '';
            containerPromo.classList.add('hide');
            restaurants.classList.add('hide');
            menu.classList.remove('hide');

            renderCards(goodsList);

            console.log(restaurant);
        }
    } else {
        modalAuth.classList.add('is-open');
        disableScroll();
        Auth();
    }
}

cardsRestaurants.addEventListener('click', openGoods);
logo.addEventListener('click', function() {
    cardsMenu.textContent = '';
    containerPromo.classList.remove('hide');
    restaurants.classList.remove('hide');
    menu.classList.add('hide');

    renderCards(restaurantsList);
});

renderCards(restaurantsList);

Auth();