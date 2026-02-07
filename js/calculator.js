// Calculator logic (external JS, slide-faithful)

// DOM references
const first = document.getElementById("first-number");
const second = document.getElementById("second-number");
const output = document.getElementById("output");

function addNums() {
    const result = Number(first.value) + Number(second.value);
    output.innerHTML = String(result);
    output.style.color = "";
}

function subNums() {
    const result = Number(first.value) - Number(second.value);
    output.innerHTML = String(result);
    output.style.color = result < 0 ? "red" : "";
}

function mulNums() {
    const result = Number(first.value) * Number(second.value);
    output.innerHTML = String(result);
    output.style.color = "";
}

function divNums() {
    const result = Number(first.value) / Number(second.value);
    output.innerHTML = String(result);
    output.style.color = "";
}

function powNums() {
    let result = 1;
    const base = Number(first.value);
    const exp = Number(second.value);

    for (let i = 0; i < exp; i += 1) {
        result *= base;
    }

    output.innerHTML = String(result);
    output.style.color = "";
}

function clearAll() {
    first.value = "";
    second.value = "";
    output.innerHTML = "";
    output.style.color = "";
}

