const users = [
    { name: "James", score: 30, tries: 1 },
    { name: "Mary", score: 110, tries: 4 },
    { name: "Henry", score: 80, tries: 3 },
];

let currentUser = 0;

const updateScore = function (newAmt) {
    return users[currentUser].score + newAmt;
};

const returnUsers = function () {
    return users;
};

const updateTries = function () {
    return users[currentUser].tries + 1;
};

const updateUser = function (newUser) {
    currentUser = newUser;
};

// MAIN -------------------------------------------------------------------

const results = [];

setTimeout(() => updateUser(1), Math.floor(Math.random() * 100));
setTimeout(() => updateScore(20), Math.floor(Math.random() * 100));
setTimeout(() => updateTries(), Math.floor(Math.random() * 100));
setTimeout(() => updateUser(2), Math.floor(Math.random() * 100));
setTimeout(() => updateScore(50), Math.floor(Math.random() * 100));
setTimeout(() => updateTries(), Math.floor(Math.random() * 100));
setTimeout(() => updateUser(0), Math.floor(Math.random() * 100));
setTimeout(() => updateTries(), Math.floor(Math.random() * 100));

setTimeout(() => console.log(returnUsers()), 1000);

// ------------------------------------------------------------------------