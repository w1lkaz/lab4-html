"use strict";

// Исходные данные питомцев
const pets = [
    {"id": 1, "name": "Мурка", "type": "кошка", "age": 24, "gender": "женский", "weight": 3.8, "adopted": false, "image": "img/img2.webp", "features": ["Домашняя длинношёрстная", "Размер: средний"]},
    {"id": 2, "name": "Барсик", "type": "кошка", "age": 48, "gender": "мужской", "weight": 5, "adopted": true, "image": "img/img1.webp", "features": ["Домашняя короткошёрстная", "Размер: средний"]},
    {"id": 3, "name": "Муся", "type": "кошка", "age": 12, "gender": "женский", "weight": 3, "adopted": false, "image": "img/7img.webp", "features": ["Домашняя короткошёрстная", "Размер: средний"]},
    {"id": 4, "name": "Рыжик", "type": "кошка", "age": 36, "gender": "мужской", "weight": 5, "adopted": false, "image": "img/img8.webp", "features": ["Домашняя длинношёрстная", "Размер: средний"]},
    {"id": 5, "name": "Соня", "type": "кошка", "age": 18, "gender": "женский", "weight": 4, "adopted": false, "image": "img/img9.webp", "features": ["Домашняя короткошёрстная", "Размер: средний"]},
    {"id": 6, "name": "Кузя", "type": "кошка", "age": 30, "gender": "мужской", "weight": 4, "adopted": false, "image": "img/img10.jpg", "features": ["Похожа на шотландскую вислоухую", "Размер: средний"]},
    {"id": 7, "name": "Буся", "type": "кошка", "age": 6, "gender": "женский", "weight": 2, "adopted": false, "image": "img/img17.webp", "features": ["Британская короткошёрстная", "Размер: маленький"]},
    {"id": 8, "name": "Рекс", "type": "собака", "age": 36, "gender": "мужской", "weight": 32, "adopted": false, "image": "img/3img.jpg", "features": ["Похожа на немецкую овчарку", "Размер: крупный"]},
    {"id": 9, "name": "Белка", "type": "собака", "age": 12, "gender": "женский", "weight": 4, "adopted": true, "image": "img/img4.webp", "features": ["Похожа на той-пуделя", "Размер: маленький"]},
    {"id": 10, "name": "Боня", "type": "собака", "age": 24, "gender": "женский", "weight": 8, "adopted": false, "image": "img/img11.webp", "features": ["Похожа на мопса", "Размер: маленький"]},
    {"id": 11, "name": "Арчи", "type": "собака", "age": 48, "gender": "мужской", "weight": 3, "adopted": false, "image": "img/img12.webp", "features": ["Похожа на йоркширского терьера", "Размер: маленький"]},
    {"id": 12, "name": "Найда", "type": "собака", "age": 30, "gender": "женский", "weight": 20, "adopted": false, "image": "img/img13.webp", "features": ["Метис, предположительно", "Размер: средний"]},
    {"id": 13, "name": "Джек", "type": "собака", "age": 18, "gender": "мужской", "weight": 8, "adopted": false, "image": "img/img14.webp", "features": ["Похожа на таксу", "Размер: маленький"]},
    {"id": 14, "name": "Альма", "type": "собака", "age": 60, "gender": "женский", "weight": 25, "adopted": false, "image": "img/img15.webp", "features": ["Метис, предположительно", "Размер: средний"]},
    {"id": 15, "name": "Шарик", "type": "собака", "age": 24, "gender": "мужской", "weight": 10, "adopted": false, "image": "img/img16.webp", "features": ["Метис, предположительно", "Размер: маленький"]}
];

// Класс питомца
class Pet {
    constructor(data) {
        this.id = data.id;
        this.name = data.name;
        this.type = data.type;
        this.age = data.age;
        this.gender = data.gender;
        this.weight = data.weight;
        this.adopted = data.adopted;
        this.image = data.image;
        this.features = data.features;
    }

    render() {
        const card = document.createElement("article");
        card.setAttribute("class", "pet-card pet-grid__item");
        card.dataset.id = this.id;

        if (this.adopted) {
            card.classList.add("pet-card_adopted");
            const ribbon = document.createElement("span");
            ribbon.className = "pet-card__ribbon";
            ribbon.textContent = "Дома";
            card.append(ribbon);
        }

        if (this.image) {
            const image = document.createElement("img");
            image.className = "pet-card__image";
            image.setAttribute("src", this.image);
            image.setAttribute("alt", `${this.type} ${this.name}`);
            card.append(image);
        }

        const title = document.createElement("h4");
        title.className = "pet-card__title";
        title.textContent = this.name;

        const text = document.createElement("p");
        text.className = "pet-card__text";
        text.textContent = `Возраст: ${this.age} мес. Пол: ${this.gender}. Вес: ${this.weight} кг. ${this.features.join(", ")}`;
        card.append(title, text);

        // Подробная страница пока существует только для Мурки
        if (this.id === 1) {
            const link = document.createElement("a");
            link.className = "button button_primary pet-card__link";
            link.setAttribute("href", "detail.html");
            link.textContent = "Подробнее о Мурке";
            card.append(link);
        }
        return card;
    }
}

// Динамическая отрисовка каталога
function renderCatalog() {
    const cats = document.querySelector("#cats");
    const dogs = document.querySelector("#dogs");
    if (!cats || !dogs) return;

    pets.forEach(data => {
        const pet = new Pet(data);
        if (pet.type === "кошка") {
            cats.append(pet.render());
        } else {
            dogs.append(pet.render());
        }
    });
    analyzePets();
}

// Аналитика по варианту 11
function analyzePets() {
    const cats = pets.filter(pet => pet.type === "кошка" && !pet.adopted);
    const averageAge = cats.reduce((sum, pet) => sum + pet.age, 0) / cats.length;
    const dogs = pets.filter(pet => pet.type === "собака");
    const heaviestDog = dogs.reduce((max, pet) => pet.weight > max.weight ? pet : max);

    console.log("Средний возраст кошек в приюте:", averageAge.toFixed(2), "мес.");
    console.log("Собака с максимальным весом:", heaviestDog.name, "—", heaviestDog.weight, "кг");
}

renderCatalog();
