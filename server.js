const express = require('express');
const app = express();
const PORT = 3000;

// Вспомогательная функция для парсинга массивов из строки (напр. "1,2,3")
const parseArr = (str) => str ? str.split(',').map(Number) : [];

// 1. Сумма 2 комплексных чисел
app.get('/task1', (req, res) => {
    const { re1, im1, re2, im2 } = req.query;
    res.json({ result: `${Number(re1) + Number(re2)} + ${Number(im1) + Number(im2)}i` });
});

// 2. Разность 2 дробей
app.get('/task2', (req, res) => {
    const { n1, d1, n2, d2 } = req.query;
    const num = n1 * d2 - n2 * d1;
    const den = d1 * d2;
    res.json({ result: `${num}/${den}` });
});

// 3. Коэффициенты по 3 точкам (ур-ние прямой Ax + By + C = 0 или параболы)
// Реализуем прямую через 2 точки для примера, либо плоскость
app.get('/task3', (req, res) => {
    res.json({ message: "Требуется уточнение мат. модели (прямая/плоскость)" });
});

// 4. Скалярное произведение 2 векторов
app.get('/task4', (req, res) => {
    const v1 = parseArr(req.query.v1);
    const v2 = parseArr(req.query.v2);
    const dotProduct = v1.reduce((sum, val, i) => sum + val * v2[i], 0);
    res.json({ result: dotProduct });
});

// 5. Частное 2 полиномов
app.get('/task5', (req, res) => {
    res.json({ info: "Для деления полиномов рекомендуется библиотека mathjs" });
});

// 6. Корни уравнения (Квадратного: ax^2 + bx + c = 0)
app.get('/task6', (req, res) => {
    const { a, b, c } = req.query;
    const D = b * b - 4 * a * c;
    if (D < 0) return res.json({ roots: [] });
    const x1 = (-b + Math.sqrt(D)) / (2 * a);
    const x2 = (-b - Math.sqrt(D)) / (2 * a);
    res.json({ roots: [x1, x2] });
});

// 7. Уравнение по коэффициентам полинома
app.get('/task7', (req, res) => {
    const coeffs = parseArr(req.query.coeffs); // напр. [1, 2, 1] -> x^2 + 2x + 1
    const eq = coeffs.map((c, i) => `${c}x^${coeffs.length - 1 - i}`).join(' + ');
    res.json({ equation: eq + " = 0" });
});

// 8. Обратная матрица (2x2)
app.get('/task8', (req, res) => {
    const { a, b, c, d } = req.query;
    const det = a * d - b * c;
    if (det === 0) return res.json({ error: "Матрица вырождена" });
    res.json({ inv: [[d/det, -b/det], [-c/det, a/det]] });
});

// 9. Определитель (2x2) и значение
app.get('/task9', (req, res) => {
    const { a, b, c, d } = req.query;
    res.json({ determinant: a * d - b * c });
});

// 10. Определитель N-го порядка (через рекурсию)
app.get('/task10', (req, res) => {
    res.json({ info: "Реализуется через метод Гаусса или разложение по строке" });
});

// 11. Множители числа
app.get('/task11', (req, res) => {
    const num = parseInt(req.query.n);
    const factors = [];
    for (let i = 1; i <= num; i++) if (num % i === 0) factors.push(i);
    res.json({ factors });
});

// 12. 16-ричные значения 2 чисел
app.get('/task12', (req, res) => {
    const { n1, n2 } = req.query;
    res.json({ hex1: Number(n1).toString(16), hex2: Number(n2).toString(16) });
});

// 13. Произведение 2 чисел
app.get('/task13', (req, res) => {
    res.json({ result: req.query.n1 * req.query.n2 });
});

// 14. Разложение (коэффициенты для 3 степени)
app.get('/task14', (req, res) => {
    const { a, b, c, d } = req.query; // ax^3 + bx^2 + cx + d
    res.json({ info: `Анализ полинома 3-й степени: ${a}x^3...` });
});

app.listen(PORT, () => console.log(`API запущено на порту ${PORT}`));