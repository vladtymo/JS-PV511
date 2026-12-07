// ------------- JSON (JavaScript Object Notation)

// toJSON() method is used to customize JSON serialization for specific class
class User {
    constructor(name, age, city, password) {
        this.name = name;
        this.age = age;
        this.city = city;
        this.password = password;
    }

    toJSON() {
        return {
            name: this.name,
            age: this.age,
        };
    }
}

let data1 = "Hello JSON!";
let data2 = 123788;

let data3 = ['A', 'B', 'C', 'F', 'D'];
let data4 = { name: "John", age: 30, city: "New York" };

let data5 = {
    message: "Hello!",
    date: new Date(2025, 0, 1),
    letters: ['A', 'B', 'C', 'F', 'D'],
    sender: new User("Vlad", 26, "Rivne", "secret")
}

// JSON.stringify() converts a JavaScript object into a JSON string (serialization)
// JSON.parse() converts a JSON string back into a JavaScript object (deserialization)

console.log(JSON.stringify(data1));
console.log(JSON.stringify(data2));
console.log(JSON.stringify(data3));
console.log(JSON.stringify(data4));

let data5Json = JSON.stringify(data5);
console.log(data5Json);
console.log(typeof data5Json);

localStorage.setItem('data5', data5Json);

let parsedData5 = JSON.parse(localStorage.getItem('data5'));
console.log(parsedData5);
console.log(typeof parsedData5);
