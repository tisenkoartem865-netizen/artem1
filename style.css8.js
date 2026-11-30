"use strict";

// ==================================
// ЗАВДАННЯ 1. ПІДКЛЮЧЕННЯ JAVASCRIPT
// ==================================

console.log("JavaScript успішно підключено!");

// ==================================
// ЗАВДАННЯ 2. СТВОРЕННЯ ЗМІННИХ
// ==================================

console.log("ЗАВДАННЯ 2");

const studentName = "Артем";
const age = 16;
const averageGrade = 10.5;
const isStudent = true;

let emptyValue;
const nullValue = null;
const bigNumber = 12345678901234567890n;
const uniqueId = Symbol("id");

console.log(studentName, typeof studentName);
console.log(age, typeof age);
console.log(averageGrade, typeof averageGrade);
console.log(isStudent, typeof isStudent);
console.log(emptyValue, typeof emptyValue);
console.log(nullValue, typeof nullValue);
console.log(bigNumber, typeof bigNumber);
console.log(uniqueId, typeof uniqueId);

// ==================================
// ЗАВДАННЯ 3. ПЕРЕТВОРЕННЯ ТИПІВ
// ==================================

console.log("ЗАВДАННЯ 3");

const conversions = [
    ["125", Number],
    ["15.75", Number],
    [250, String],
    [true, String],
    ["false", Boolean],
    [0, Boolean],
    [1, Boolean],
    [null, Number],
    ["45px", Number],
    ["12.5kg", Number]
];

conversions.forEach(([value, converter]) => {
    const result = converter(value);

    console.log(
        "Початкове значення:", value,
        "| Початковий тип:", typeof value,
        "| Результат:", result,
        "| Новий тип:", typeof result
    );
});

// ==================================
// ЗАВДАННЯ 4. АРИФМЕТИЧНІ ОПЕРАЦІЇ
// ==================================

console.log("ЗАВДАННЯ 4");

const firstNumber = "25";
const secondNumber = "5";

const a = Number(firstNumber);
const b = Number(secondNumber);

console.log("Сума:", a + b);
console.log("Різниця:", a - b);
console.log("Добуток:", a * b);

// Операція без перетворення типів
console.log('"25" + "5" =', firstNumber + secondNumber);

// ==================================
// ЗАВДАННЯ 5. ДОСЛІДЖЕННЯ ПЕРЕТВОРЕННЯ
// ==================================

console.log("ЗАВДАННЯ 5");

console.log('Number("hello"):', Number("hello"));
console.log('Number(""):', Number(""));
console.log('Boolean("0"):', Boolean("0"));
console.log('Boolean(""):', Boolean(""));
console.log("String(null):", String(null));
console.log('"10" + 5:', "10" + 5);
console.log('"10" - 5:', "10" - 5);
console.log("typeof null:", typeof null);