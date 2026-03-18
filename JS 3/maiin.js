const input = document.getElementById("numInput");
const elementTxt = document.getElementById("elements");
const sumTxt = document.getElementById("sum");
const highTxt = document.getElementById("high");
const lowTxt = document.getElementById("low");

let arr = [];

function insertNumber() {
    const val = parseFloat(input.value);

    if (!isNaN(val)) {
        arr.push(val);
        input.value = "";
        input.focus();
        updateUI();
    }
}

function updateUI() {
    elementTxt.innerHTML = arr.join("<br>");

    if (arr.length > 0) {
        const sum = arr.reduce((acc, curr) => acc + curr, 0);
        const highest = Math.max(...arr);
        const lowest = Math.min(...arr);

        sumTxt.innerText = sum;
        highTxt.innerText = highest;
        lowTxt.innerText = lowest;
    }
}

function deleteAll() {
    arr = [];
    elementTxt.innerHTML = "";
    sumTxt.innerText = "";
    highTxt.innerText = "";
    lowTxt.innerText = "";
}