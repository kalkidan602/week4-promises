// Callback example
function greet(name, callback) {
    callback("Hello " + name);
}

greet("Kalkidan", function(message) {
    console.log("Callback:", message);
});


// Promise example
const myPromise = new Promise((resolve, reject) => {
    let success = true;

    if (success) {
        resolve("Promise completed successfully");
    } else {
        reject("Promise failed");
    }
});

myPromise
    .then(result => {
        console.log("Promise:", result);
    })
    .catch(error => {
        console.log("Error:", error);
    });


// Async/Await example
function getStudentInfo() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("Student: Kalkidan");
        }, 1000);
    });
}

async function displayStudent() {
    const info = await getStudentInfo();
    console.log("Async/Await:", info);
}

displayStudent();


// Generator example
function* numbers() {
    yield 1;
    yield 2;
    yield 3;
}

const gen = numbers();

console.log("Generator:", gen.next().value);
console.log("Generator:", gen.next().value);
console.log("Generator:", gen.next().value);