const resultBlock = document.querySelector('#resultBlock');

const promise1 = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Promise 1 is done!");
    }, 2000); // 2s
});
const promise2 = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Promise 2 is done!");
    }, 4000); // 4s
});

// ------------ Promise methods
Promise.all([promise1, promise2])
    .then((data) => console.log("All promises have done!")) // 4s
    .catch((err) => console.log(err));

Promise.race([promise1, promise2])
    .then((data) => console.log("Any promise has done!")) // 2s
    .catch((err) => console.log(err));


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

// ------------- [async] & [await] -------------
// introduced in ES8
// [await] - wait the promise asynhronously
// [async] - allows to use await operator in function 

async function showActiveUser() {
    // 1 - using .then() method
    // getActiveUser("198.0.0.3")
    //     .then((user) => {
    //         console.log(user);
    //         resultBlock.textContent = `Active user: ${user.login}`;

    //         return getActiveUser("198.0.0.3");
    //     })
    //     .then((user) => {
    //         console.log(user);
    //         resultBlock.textContent = `Active user: ${user.login}`;
    //     });

    // 2 - using async/await
    let user = await getActiveUser("198.0.0.3");
    // ... continue when the promise is finished
    
    resultBlock.textContent = `Active user: ${user.login}`;

    user = await getActiveUser("198.0.0.3");
    resultBlock.textContent = `Active user: ${user.login}`;
}

showActiveUser();

//await getActiveUser("198.0.0.3"); // we can now use await at the top level

// use await with IIFE
(async function () {
    console.log("IIFE:", await getActiveUser("198.0.0.3"));
}());

// ------------- *additional example: get users from the server
async function showUsers() {

    // 1 - handle with .then()
    fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => {
            console.log("Status code:", response.status);
            return response.json();
        })
        .then(users => console.log(users));

    // 2 - handle with [await]
    const response = await fetch("https://dummyjson.com/comments");
        
    const data = await response.json();
    console.log("async/await:", data);
    document.body.innerHTML += `<p>Comment: ${data.comments[0].body}</p>`;
}

showUsers();

//... continue ...
console.log("------ The end! Continue -------");
