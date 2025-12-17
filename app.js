//Задание 1
const extractNumbers = (str) => {
    const numbers = [];

    for (let i = 0; i < str.length; i++) {
        if (!isNaN(str[i])) {
            numbers.push(Number(str[i]));
        }
    }

    return numbers;
};
console.log(extractNumbers("a1fg5hj6")); 

//Задание 2 
const fibonacci = (a = 0, b = 1) => {
    if (a > 100) return;

    console.log(a);

    setTimeout(() => {
        fibonacci(b, a + b);
    }, 1000);
};

fibonacci();

//задание 3 
const APY = 'https://fakestoreapi.com/products'

const getProducts = async () => {
    try {
        const response = await fetch(`${APY}`);
        const data = await response.json();

        data.forEach(({ title }) => {
            console.log(title);
        });

    } catch (error) {
        console.error('Ошибка запроса:', error);
    }
};
getProducts();

//задание 4 
const buttons = document.querySelectorAll('.color-btn');

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        document.body.style.backgroundColor = btn.textContent;
    });
});

//задание 5 
const btn = document.querySelector('#toggle-btn');
const box = document.querySelector('#box');

btn.onclick = () => {
    box.classList.toggle('hide');
};

//Задание 6
const counter = document.querySelector('#counter');
let count = 0;

const interval = setInterval(() => {
    count++;
    counter.innerText = count;

    if (count === 100) {
        clearInterval(interval);
    }
}, 1);

//Задание 6
const fetchBtn = document.querySelector('#fetch-btn');

fetchBtn.onclick = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    const data = await response.json();
    console.log(data);
};