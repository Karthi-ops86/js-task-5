// 1. Salary Calculator
let salary = 30000;
let bonus = 5000;
let tax = 2000;

let finalSalary = salary + bonus - tax;

console.log(`Final Salary: ${finalSalary}`);


// 2. Predict the Output
let a = 10;
let b = a++;
let c = ++a;
console.log(a);
console.log(b);
console.log(c);

// 3. Logical Operators

console.log(10 > 5 && 20 < 10 || 5 === "5");
console.log(10 < 5 || 20 >= 20 && 5 == "5");
console.log(!(10 > 5));


// 4. ATM Withdrawal

let balance = 10000;
let withdrawal = 2500;

if (withdrawal <= 0) {
    console.log("Error: Withdrawal must be greater than 0");
} else if (withdrawal > balance) {
    console.log("Error: Insufficient balance");
} else if (withdrawal % 100 !== 0) {
    console.log("Error: Withdrawal must be a multiple of 100");
} else {
    balance -= withdrawal;
    console.log("Withdrawal successful!");
    console.log("Remaining balance:", balance);
}

// 5. Student Grade


let mark = 78;

if (mark >= 90) {
    console.log("Grade: A");
} else if (mark >= 80) {
    console.log("Grade: B");
} else if (mark >= 70) {
    console.log("Grade: C");
} else if (mark >= 60) {
    console.log("Grade: D");
} else {
    console.log("Fail");
}

// 6. Nested Login

let username = "admin";
let password = "1234";
let otp = 5555;

let inputUsername = "admin";
let inputPassword = "1234";
let inputOtp = 5555;

if (inputUsername === username) {
    if (inputPassword === password) {
        if (inputOtp === otp) {
            console.log("Login successful");
        } else {
            console.log("Invalid OTP");
        }
    } else {
        console.log("Invalid password");
    }
} else {
    console.log("Invalid username");
}

// 7. Number Pattern

for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// 8. Multiplication Table

let num = 7;

for (let i = 1; i <= 10; i++) {
    console.log(`${num} x ${i} = ${num * i}`);
}

// 9. Reverse Countdown

let i = 10;

while (i >= 0) {
    console.log(i);
    i--;
}

// 10. OTP System

let correctOTP = 1234;
let attempts = 0;
let maxAttempts = 3;
let enteredOTP;

while (attempts < maxAttempts) {
    enteredOTP = 1234; 
    attempts++;

    if (enteredOTP === correctOTP) {
        console.log("OTP verified");
        break;
    } else {
        console.log(`Incorrect OTP. Attempts left: ${maxAttempts - attempts}`);
    }
}

if (attempts === maxAttempts && enteredOTP !== correctOTP) {
    console.log("Account blocked");
}

// 11. Array Search
let fruits = ["apple", "banana", "orange", "grapes", "mango"];

for (let fruit of fruits) {
    console.log(fruit);
}

console.log("First fruit:", fruits[0]);
console.log("Last fruit:", fruits[fruits.length - 1]);

// 12. Object Details

let employee = {
    name: "Arun",
    empId: "STK-101",
    role: "Developer",
    salary: 45000
};

for (let key in employee) {
    console.log(`${key}: ${employee[key]}`);
}

// 13. Calculator Function

function calculator(a, b, operator) {
    switch (operator) {
        case "+": return a + b;
        case "-": return a - b;
        case "*": return a * b;
        case "/": return a / b;
        case "%": return a % b;
        default: return "Invalid operator";
    }
}

console.log(calculator(20, 5, "+"));
console.log(calculator(20, 5, "*")); 

// 14. Employee Salary
function salaryDetails(salary, bonus) {
    return salary + bonus;
}

console.log(salaryDetails(40000, 5000));

// 15. Function With Default Parameter

function employee(name, role = "Trainee") {
    console.log(`Name: ${name}, Role: ${role}`);
}

employee("karthick");             
employee("Kamal", "Developer"); 

// 16. Callback Task

function add(a, b) {
    return a + b;
}

function sub(a, b) {
    return a - b;
}

function mul(a, b) {
    return a * b;
}

function calculate(a, b, callback) {
    let result = callback(a, b);
    console.log("Result:", result);
}

calculate(10, 5, add); 
calculate(10, 5, sub); 
calculate(10, 5, mul); 

// 17. Generator Task

function* rewardGenerator() {
    yield "₹100 Cashback";
    yield "10% Discount";
    yield "₹500 Cashback";
    yield "20% Discount";
    yield "Better Luck Next Time";
}

let rewards = rewardGenerator();

console.log(rewards.next().value); 
console.log(rewards.next().value); 
console.log(rewards.next().value);
console.log(rewards.next().value); 
console.log(rewards.next().value); 


// 18. Spread Operator

let frontend = ["HTML", "CSS", "JavaScript"];
let backend = ["Node", "Express", "MongoDB"];

let fullStack = [...frontend, ...backend];

console.log(fullStack);

// 19. Array Destructuring

let student = ["karthick", "ECE", 8.5, "Developer"];

let [name, department, cgpa, role] = student;

console.log(name);       // karthick
console.log(department); // ECE
console.log(cgpa);       // 8.5
console.log(role);       // Developer

// 20. Nested Object Destructuring
let company = {
    name: "Stackly",
    employee: {
        name: "karthick",
        role: "Developer",
        salary: 50000
    }
};

let {
    employee: {
        name: employeeName,
        role,
        salary
    }
} = company;

console.log(employeeName); // karthick
console.log(role);         // Developer
console.log(salary);       // 50000


// mini project


let students = [
    {
        name: "Arun",
        department: "ECE",
        mark: 85
    },
    {
        name: "Kamal",
        department: "CSE",
        mark: 72
    },
    {
        name: "Livin",
        department: "ECE",
        mark: 92
    }
];

// 1. Print all students
function printAllStudents(list) {
    console.log("----- All Students -----");
    for (let { name, department, mark } of list) {
        console.log(`Name: ${name}, Department: ${department}, Mark: ${mark}`);
    }
}

// 2. Print only ECE students
function printECEStudents(list) {
    console.log("----- ECE Students -----");
    for (let { name, department, mark } of list) {
        if (department === "ECE") {
            console.log(`Name: ${name}, Mark: ${mark}`);
        }
    }
}

// 3. Find students who scored above 80
function studentsAbove80(list) {
    console.log("----- Students Scoring Above 80 -----");
    for (let { name, mark } of list) {
        if (mark > 80) {
            console.log(`Name: ${name}, Mark: ${mark}`);
        }
    }
}

// 4. Calculate total marks
function calculateTotal(list) {
    let total = 0;
    for (let { mark } of list) {
        total += mark;
    }
    return total;
}

// 5. Calculate average
function calculateAverage(list) {
    let total = calculateTotal(list);
    return total / list.length;
}

// 6. Display highest mark
function highestMark(list) {
    let highest = list[0].mark;
    let topStudent = list[0].name;

    for (let { name, mark } of list) {
        if (mark > highest) {
            highest = mark;
            topStudent = name;
        }
    }
    return { name: topStudent, mark: highest };
}

// 7. Display lowest mark
function lowestMark(list) {
    let lowest = list[0].mark;
    let bottomStudent = list[0].name;

    for (let { name, mark } of list) {
        if (mark < lowest) {
            lowest = mark;
            bottomStudent = name;
        }
    }
    return { name: bottomStudent, mark: lowest };
}



printAllStudents(students);
printECEStudents(students);
studentsAbove80(students);

console.log("----- Marks Summary -----");
console.log("Total Marks:", calculateTotal(students));
console.log("Average Marks:", calculateAverage(students).toFixed(2));

let { name: topName, mark: topMark } = highestMark(students);
console.log(`Highest Mark: ${topName} - ${topMark}`);

let { name: lowName, mark: lowMark } = lowestMark(students);
console.log(`Lowest Mark: ${lowName} - ${lowMark}`);