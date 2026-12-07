// Storage types:
// 1. localStorage - stores data with no expiration date
// 2. sessionStorage - stores data for one session (data is lost when the browser tab is closed)
// 3. cookies - stores data with expiration date, sent to the server with each request

const key = "number-list";

const plusBtn = document.querySelector('button');
let numbers = [];

const p = document.querySelector('p');

plusBtn.onclick = () => {
    // ... application logic ...
    const item = +prompt("Enter number:");
    numbers.push(item);

    p.textContent += " - " + item;
}

function load() {
    // JSON.parse() - convert JSON string to object
    const storedNumbers = localStorage.getItem(key);
    if (storedNumbers != null)
        numbers = JSON.parse(storedNumbers);

    p.textContent += numbers.join(' - ');
}
function save() {
    // JSON.stringify() - convert object to JSON string

    // --- save data ---
    localStorage.setItem(key, JSON.stringify(numbers));
}

//window.addEventListener('beforeunload', save);
//window.addEventListener('load', load);
// or
//window.onbeforeunload = save;
//window.onload = load;