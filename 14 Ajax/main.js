const API_USERS = "https://jsonplaceholder.typicode.com/users";
// ------- fetch()
fetch(API_USERS)
    .then((response) => {
        console.log(response);
        return response.json();
    })
    .then(data => console.log("fetch then:", data));

console.log("Finish");

// --- use fetch with async/await

// TASK: get users from the server
async function showUsers() {

    // 1 - handle with .then()
    // fetch("https://jsonplaceholder.typicode.com/users")
    //     .then(response => {
    //         console.log(response);
    //         console.log(response.status);
    //         return response.json();
    //     })
    //     .then(users => console.log(users));

    // 2 - handle with [await]
    const response = await fetch("https://dummyjson.com/comments");
    console.log(response.status);

    const data = await response.json();
    console.log("async/await:", data);
    document.body.innerHTML += `<p>Comment: ${data.comments[0].body}</p>`;
}

showUsers();

//... continue ...
console.log("------ The end! Continue -------");
