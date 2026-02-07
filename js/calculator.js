const form = document.getElementById("calc-form");
const first = document.getElementById("first-number");
const second = document.getElementById("second-number");
const output = document.getElementById("output");

form.addEventListener("submit", (e) => {
    e.preventDefault();
});

function getValues() {
    const a = Number(first.value);
    const b = Number(second.value);

    if (Number.isNaN(a) || Number.isNaN(b)) {
        return null;
    }
    return { a, b };
}

function display(result) {
    output.innerHTML = String(result);
    output.style.color = (typeof result === "number" && result < 0) ? "red" : "";
}

document.getElementById("btn-add").addEventListener("click", () => {
    const v = getValues();
    if (v !== null) display(v.a + v.b);
});

document.getElementById("btn-sub").addEventListener("click", () => {
    const v = getValues();
    if (v !== null) display(v.a - v.b);
});

document.getElementById("btn-mul").addEventListener("click", () => {
    const v = getValues();
    if (v !== null) display(v.a * v.b);
});

document.getElementById("btn-div").addEventListener("click", () => {
    const v = getValues();
    if (v !== null) display(v.a / v.b);
});

document.getElementById("btn-pow").addEventListener("click", () => {
    const v = getValues();
    if (v === null || !Number.isInteger(v.b)) return;

    let result = 1;
    for (let i = 0; i < Math.abs(v.b); i += 1) {
        result *= v.a;
    }

    display(v.b < 0 ? 1 / result : result);
});

document.getElementById("btn-clear").addEventListener("click", () => {
    first.value = "";
    second.value = "";
    output.innerHTML = "";
    output.style.color = "";
});
