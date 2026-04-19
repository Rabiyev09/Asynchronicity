// task 1 
setTimeout(() => {
    console.log('Привет, мир!');
}, 2000);

// task 2
setInterval(() => {
    console.log('Прошло 1 секунда');
}, 1000);

// task 3
let i = 0;
const interval = setInterval(() => {
    console.log(new Date().toLocaleTimeString());
    if (++i === 5) clearInterval(interval);
}, 1000);


// task 4
function fetchData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Данные получены!");
        }, 3000);
    });
}
fetchData().then(console.log);

// task 5
function fetchDataWithError() {
    return new Promise((reject) => {
        setTimeout(() => {
            reject("Ошибка загрузки!");
        }, 2000);
    });
}
fetchDataWithError()
    .then(result => {
        console.log(result); // не выполнится
    })
    .catch(error => {
        console.log(error); // "Ошибка загрузки!"
    });

// task 6 
async function fetchDataAsync() {
    const result = await fetchData();
    console.log(result);
}
fetchDataAsync();

// task 7
async function fetchDataWithErrorAsync() {
    try {
        const result = await fetchDataWithError();
        console.log(result); // не выполнится
    } catch (error) {
        console.log(error);
    }
}
fetchDataWithErrorAsync();

// task 8 
function task1() {
    return new Promise(resolve => {
        setTimeout(() => resolve("Task first done"), 1000);
    });
}

function task2() {
    return new Promise(resolve => {
        setTimeout(() => resolve("Task second done"), 2000);
    });
}

async function runTasks() {
    const result1 = await task1();
    console.log(result1);

    const result2 = await task2();
    console.log(result2);
}

runTasks();

// task 9
function taskA() {
    return new Promise(resolve => {
        setTimeout(() => resolve("Task A done"), 2000);
    });
}

function taskB() {
    return new Promise(resolve => {
        setTimeout(() => resolve("Task B done"), 3000);
    });
}

Promise.all([taskA(), taskB()])
    .then(results => {
        console.log(results[0]);
        console.log(results[1]);
    });

// task 10
async function delayedMessage(message, delay) {
    await new Promise(resolve => setTimeout(resolve, delay));
    console.log(message);
}
delayedMessage("Hello after 2 sec", 2000);