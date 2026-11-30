const RUN_TASK = 1;

// ===== ЗАВДАННЯ 1. Парне чи непарне =====
if (RUN_TASK === 1) {
    const input = prompt("Введіть ціле число:");

    if (input === null || input.trim() === "") {
        console.log("Потрібно ввести ціле число");
    } else {
        const number = Number(input);

        if (!Number.isInteger(number)) {
            console.log("Потрібно ввести ціле число");
        } else if (number % 2 === 0) {
            console.log(`Число ${number} парне`);
        } else {
            console.log(`Число ${number} непарне`);
        }
    }
}

// ===== ЗАВДАННЯ 2. Знак числа =====
if (RUN_TASK === 2) {
    const input = prompt("Введіть число:");

    if (input === null || input.trim() === "") {
        console.log("Некоректне введення");
    } else {
        const number = Number(input);

        if (Number.isNaN(number)) {
            console.log("Некоректне введення");
        } else if (number > 0) {
            console.log(`Число ${number} додатне`);
        } else if (number < 0) {
            console.log(`Число ${number} від'ємне`);
        } else {
            console.log("Це нуль");
        }
    }
}

// ===== ЗАВДАННЯ 3. Більше з двох чисел =====
if (RUN_TASK === 3) {
    const input1 = prompt("Введіть перше число:");
    const input2 = prompt("Введіть друге число:");

    if (input1 === null || input2 === null ||
        input1.trim() === "" || input2.trim() === "") {
        console.log("Некоректне введення");
    } else {
        const a = Number(input1);
        const b = Number(input2);

        if (Number.isNaN(a) || Number.isNaN(b)) {
            console.log("Потрібно ввести числа");
        } else if (a > b) {
            console.log(`Більше число: ${a}`);
        } else if (b > a) {
            console.log(`Більше число: ${b}`);
        } else {
            console.log("Числа рівні");
        }
    }
}

// ===== ЗАВДАННЯ 4. Рівень навчальних досягнень =====
if (RUN_TASK === 4) {
    const input = prompt("Введіть оцінку від 1 до 12:");

    if (input === null || input.trim() === "") {
        console.log("Оцінка має бути цілим числом від 1 до 12");
    } else {
        const score = Number(input);

        if (!Number.isInteger(score) || score < 1 || score > 12) {
            console.log("Оцінка має бути цілим числом від 1 до 12");
        } else if (score <= 3) {
            console.log("Початковий рівень");
        } else if (score <= 6) {
            console.log("Середній рівень");
        } else if (score <= 9) {
            console.log("Достатній рівень");
        } else {
            console.log("Високий рівень");
        }
    }
}

// ===== ЗАВДАННЯ 5. Пора року =====
if (RUN_TASK === 5) {
    const input = prompt("Введіть номер місяця від 1 до 12:");

    if (input === null || input.trim() === "") {
        console.log("Такого місяця немає");
    } else {
        const month = Number(input);

        if (!Number.isInteger(month) || month < 1 || month > 12) {
            console.log("Такого місяця немає");
        } else if (month === 12 || month === 1 || month === 2) {
            console.log("Зима");
        } else if (month >= 3 && month <= 5) {
            console.log("Весна");
        } else if (month >= 6 && month <= 8) {
            console.log("Літо");
        } else {
            console.log("Осінь");
        }
    }
}

// ===== ЗАВДАННЯ 6. Порада щодо одягу =====
if (RUN_TASK === 6) {
    const input = prompt("Введіть температуру повітря:");

    if (input === null || input.trim() === "") {
        console.log("Некоректне введення");
    } else {
        const t = Number(input);

        if (Number.isNaN(t)) {
            console.log("Потрібно ввести число");
        } else if (t < -10) {
            console.log("Дуже холодно, краще залишитися вдома");
        } else if (t >= -10 && t <= 0) {
            console.log("Зимова куртка, шапка й рукавиці");
        } else if (t > 0 && t <= 10) {
            console.log("Демісезонна куртка");
        } else if (t > 10 && t <= 20) {
            console.log("Светр або вітровка");
        } else {
            console.log("Футболка");
        }
    }
}

// ===== ЗАВДАННЯ 7. Високосний рік =====
if (RUN_TASK === 7) {
    const input = prompt("Введіть рік:");

    if (input === null || input.trim() === "") {
        console.log("Некоректне введення");
    } else {
        const year = Number(input);

        if (!Number.isInteger(year) || year <= 0) {
            console.log("Введіть правильний рік");
        } else {
            const isLeap =
                (year % 4 === 0 && year % 100 !== 0) ||
                year % 400 === 0;

            if (isLeap) {
                console.log(`${year} — високосний рік`);
            } else {
                console.log(`${year} — звичайний рік`);
            }
        }
    }
}

// ===== ЗАВДАННЯ 8. Квиток у кіно =====
if (RUN_TASK === 8) {
    const input = prompt("Введіть свій вік:");

    if (input === null || input.trim() === "") {
        console.log("Введення скасовано або вік не вказано");
    } else {
        const age = Number(input);

        if (!Number.isInteger(age) || age < 0 || age > 120) {
            console.log("Некоректний вік");
        } else {
            const isWeekend = confirm("Сьогодні вихідний?");
            const isStudent = confirm("Ви студент?");

            const basePrice = isWeekend ? 200 : 150;
            let price;

            if (age < 6) {
                price = 0;
            } else if (age <= 17 || age >= 60) {
                price = basePrice * 0.7;
            } else if (isStudent) {
                price = basePrice * 0.8;
            } else {
                price = basePrice;
            }

            console.log(`Вартість квитка: ${price} грн`);
        }
    }
}

// ===== ЗАВДАННЯ 9. Вхід до системи =====
if (RUN_TASK === 9) {
    const correctLogin = "student";
    const correctPassword = "js2026";

    const loginInput = prompt("Введіть логін:");

    if (loginInput === null) {
        console.log("Вхід скасовано");
    } else if (loginInput.trim() === "") {
        console.log("Логін не може бути порожнім");
    } else {
        const login = loginInput.trim().toLowerCase();

        if (login !== correctLogin) {
            console.log("Користувача не знайдено");
        } else {
            const password = prompt("Введіть пароль:");

            if (password === null) {
                console.log("Вхід скасовано");
            } else if (password === correctPassword) {
                console.log("Вітаємо, student!");
            } else {
                console.log("Неправильний пароль");
            }
        }
    }
}

// ===== ЗАВДАННЯ 10. Трикутник =====
if (RUN_TASK === 10) {
    const inputA = prompt("Введіть першу сторону:");
    const inputB = prompt("Введіть другу сторону:");
    const inputC = prompt("Введіть третю сторону:");

    if (inputA === null || inputB === null || inputC === null ||
        inputA.trim() === "" || inputB.trim() === "" ||
        inputC.trim() =