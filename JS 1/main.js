const num1Txt = document.getElementById("num1");
const num2Txt = document.getElementById("num2");

const sumResult = document.getElementById("sum");
const diffResult = document.getElementById("diff");
const prodResult = document.getElementById("prod");
const quotResult = document.getElementById("quot");

function calculate() {
    const val1 = num1Txt.value;
    const val2 = num2Txt.value;

    if (val1 !== "" && val2 !== "") {
        const n1 = parseFloat(val1);
        const n2 = parseFloat(val2);

        sumResult.innerText = n1 + n2;
        diffResult.innerText = n1 - n2;
        prodResult.innerText = n1 * n2;

        if (n2 !== 0) {
            quotResult.innerText = (n1 / n2).toFixed(2);
        } else {
            quotResult.innerText = "Error (Div by 0)";
        }
    } else {
        alert("Please enter both numbers!");
    }
}

function clearEntries() {
    num1Txt.value = "";
    num2Txt.value = "";
    sumResult.innerText = "";
    diffResult.innerText = "";
    prodResult.innerText = "";
    quotResult.innerText = "";
}