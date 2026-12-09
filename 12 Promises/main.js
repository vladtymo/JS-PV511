const textBlock = document.querySelector('#textBlock');
const h1 = document.querySelector('h1');

setInterval(() => {
    textBlock.innerHTML += `<span>*</span>`;
}, 100);

// -=-=-=-=-=-=-=- Callbacks -=-=-=-=-=-=-=-
console.log("Before process!");

// JS - single-threading language, but allow asynchronous

setTimeout(() => {
    let result = 1;
    for (let i = 1; i <= 6; i++) {
        result *= i;
    }
    console.log("Factorial of 6 = ", result);

    setTimeout(() => {
        console.log("Pow: ", Math.pow(2, 16)); // 3 sec
    }, 1000);
}, 2000);       // 2 sec

// ---------- Promise
// create and automatically start the Promise
// syntax: new Promise((resolve, reject) => { work });

// Promise states: pending -> fullfiled/rejected

// create the promise that return 4^8
const hardWork = new Promise((resolve, reject) => {
    // do work...

    console.log("Start doing hard work...");
    if (Math.random() < 0.5) // 50%
        reject(new Error("Something went wrong!")); // error
    else {
        setTimeout(() => {
            const result = Math.pow(4, 8);
            console.log('Hard work is done!');
            resolve(result); // success result
        }, 1000);
    }
});

// handle hardWork promise
// .then() - handling the fulfilled state of the promise
// .catch() - handling the rejected state of the promise
hardWork
    .then((res) => {
        console.log("Promise was successfully finished!" + " - " + res);
        h1.style.backgroundColor = "lightgreen";
    }) // on fullfiled
    .catch((err) => {
        console.warn(err.message);
        h1.style.backgroundColor = "lightcoral";
    }) // on rejected

// create the promise that grenerate users and return them
function getUsers() {
    return new Promise((res, rej) => {
        if (Math.random() < 0.3) // 30%
            rej(new Error("Something went wrong with user generation!"));

        // create user array
        const users = [];
        for (let i = 0; i < 1000000; i++) {
            users.push({ id: 1000 + i, name: `Test${i}` });
        }

        res(users);
    });
}

// -------- .then() - handling the promise result
// Promise states: pending -> fullfiled / rejected

// handle getUsers promise
getUsers()
    .then((users) => {
        console.log("Users generated successfully");
        console.log(users);
    })
    .catch((err) => console.warn(err.message));


// TASK: get data from the database asynchronously
function getActiveUser(ip) {
    return new Promise((res, rej) => {
        if (ip === '198.0.0.3')
            setTimeout(() => {
                b = 30;
                res({ id: 1002, login: 'vlad ' });
                console.log("end!");
            }, 1000);
        else
            rej(new Error("Invalid IP address!"));
    });
};

const ip = "198.0.0.3"; // prompt("Enter IP:");

// --- chain of promises 
getActiveUser(ip)
    .then(res => {
        console.log("Active user:", res);
        // async work
        return getActiveUser("0.0.0.0");
    })
    .then((res) => console.log(res))
    .catch(err => console.log(err.message)); // break the chain and handle error

//... continue ...
console.log("------ The end! Continue -------");