
let array = [];

function generateArray() {
    array = [];
    const container = document.getElementById("array");
    container.innerHTML = "";

    for (let i = 0; i < 30; i++) {
        let value = Math.floor(Math.random() * 200) + 20;
        array.push(value);

        let bar = document.createElement("div");
        bar.style.height = value + "px";
        bar.classList.add("bar");
        container.appendChild(bar);
    }
}

async function bubbleSort() {
    let bars = document.getElementsByClassName("bar");
    for (let i = 0; i < array.length; i++) {
        for (let j = 0; j < array.length - i - 1; j++) {
            if (array[j] > array[j + 1]) {
                [array[j], array[j + 1]] = [array[j + 1], array[j]];

                bars[j].style.height = array[j] + "px";
                bars[j + 1].style.height = array[j + 1] + "px";

                await new Promise(r => setTimeout(r, 50));
            }
        }
    }
}

async function selectionSort() {
    let bars = document.getElementsByClassName("bar");
    for (let i = 0; i < array.length; i++) {
        let minIdx = i;
        for (let j = i + 1; j < array.length; j++) {
            if (array[j] < array[minIdx]) {
                minIdx = j;
            }
        }
        [array[i], array[minIdx]] = [array[minIdx], array[i]];

        bars[i].style.height = array[i] + "px";
        bars[minIdx].style.height = array[minIdx] + "px";

        await new Promise(r => setTimeout(r, 50));
    }
}
