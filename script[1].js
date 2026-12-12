console.log("script.js подключён");

// Задание 1. Кнопка показывает и скрывает дополнительный текст.
const aboutButton = document.querySelector("#about-button");
const extraInfo = document.querySelector("#extra-info");

aboutButton.addEventListener("click", () => {
    extraInfo.hidden = !extraInfo.hidden;
    aboutButton.textContent = extraInfo.hidden
        ? "Показать дополнительную информацию"
        : "Скрыть дополнительную информацию";
});

// Задание 2. Мобильное меню-бургер.
const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");

menuButton.addEventListener("click", () => {
    mainNav.classList.toggle("open");
    const isOpen = mainNav.classList.contains("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
});

// Правила проверки полей формы из таблицы лабораторной работы.
const rules = {
    name(value) {
        const name = value.trim();
        if (!name) return "Введите имя";
        if (name.length < 2) return "Имя — не короче 2 символов";
        return "";
    },
    email(value) {
        const email = value.trim();
        if (!email) return "Введите e-mail";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return "Проверьте формат: name@example.ru";
        }
        return "";
    },
    phone(value) {
        const digits = value.replace(/\D/g, "");
        if (!digits) return "Введите телефон";
        if (digits.length !== 11) return "Номер должен содержать 11 цифр";
        return "";
    },
    message(value) {
        if (value.trim().length < 10) {
            return "Опишите вопрос: не меньше 10 символов";
        }
        return "";
    },
    consent(checked) {
        if (!checked) return "Нужно согласие на обработку данных";
        return "";
    }
};

// Делаем объект доступным в консоли для проверки, например rules.phone("8 900 12").
window.rules = rules;

const form = document.querySelector("#contact-form");
const successMessage = document.querySelector("#form-success");
const messageField = document.querySelector("#message");
const messageCounter = document.querySelector("#message-counter");

const fields = {
    name: document.querySelector("#name"),
    email: document.querySelector("#email"),
    phone: document.querySelector("#phone"),
    message: messageField,
    consent: document.querySelector("#consent")
};

// Задание 4. Проверка одного поля и показ/снятие сообщения об ошибке.
function validateField(fieldName) {
    const field = fields[fieldName];
    const errorElement = document.querySelector(`#${fieldName}-error`);
    const value = fieldName === "consent" ? field.checked : field.value;
    const errorText = rules[fieldName](value);

    errorElement.textContent = errorText;
    if (fieldName !== "consent") {
        field.classList.toggle("invalid", Boolean(errorText));
        field.setAttribute("aria-invalid", String(Boolean(errorText)));
    }
    return errorText;
}

// Задание 5. Отмена отправки, проверка всех полей и результат.
form.addEventListener("submit", (event) => {
    event.preventDefault();
    successMessage.textContent = "";

    const fieldNames = ["name", "email", "phone", "message", "consent"];
    let firstInvalidField = null;

    fieldNames.forEach((fieldName) => {
        const errorText = validateField(fieldName);
        if (errorText && firstInvalidField === null) {
            firstInvalidField = fields[fieldName];
        }
    });

    if (firstInvalidField) {
        firstInvalidField.focus();
        return;
    }

    successMessage.textContent = "Форма успешно отправлена!";
    form.reset();
    updateCounter();
    fieldNames.forEach((fieldName) => {
        const errorElement = document.querySelector(`#${fieldName}-error`);
        errorElement.textContent = "";
        if (fieldName !== "consent") {
            fields[fieldName].classList.remove("invalid");
            fields[fieldName].removeAttribute("aria-invalid");
        }
    });
});

// Задание 6. Счётчик символов в поле сообщения.
function updateCounter() {
    messageCounter.textContent = `${messageField.value.length} / 500`;
}

messageField.addEventListener("input", updateCounter);
updateCounter();
