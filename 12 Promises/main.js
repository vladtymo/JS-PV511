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

// ----------------- sync vs async function
function getUsers() {
    if (Math.random() < 0.3) // 30%
        throw new Error("Something went wrong with user generation!");

    // create user array
    const users = [];
    for (let i = 0; i < 1000000; i++) {
        users.push({ id: 1000 + i, name: `Test${i}` });
    }

    return users;
}

// create the promise that grenerate users and return them
function getUsersAsync() {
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

// ---- synchronous call
const users = getUsers(); // 10s delay
console.log(users);

// ---- asynchronous call
// const promise = getUsersAsync(); // do not wait and continue app
// console.log(promise);

getUsersAsync()
    .then(users => console.log(users))
    .catch(err => console.warn(err.message));

// ------- chain of promises 
getUsersAsync()                                    // first async work
    .then(users => {
        console.log("User count:", users.length);
        return getUsersAsync();                    // second async work
    })
    .then((users) => console.log(users))
    .catch(err => console.log(err.message)); // break the chain and handle error    

//... continue ...
console.log("------ The end! Continue -------");