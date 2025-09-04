// console.log("Hello 123");
// console.log("Dinh Phuc Nguyen");

/**
 * Varriables
 * Data type
 * - String
 * - Number
 * - Boolean: True or False
 * - undefined
 * - null
 */

let user = "Nguyen";
console.log("User la: " + user);

let firstName = "Dinh";
console.log("First Name: " + firstName);

let lastName = "Phuc Nguyen";
console.log("Last Name: " + lastName);

let age = 18;
console.log("Age: " + age);

let numberStudent = 30;
console.log("Numer Student: " + numberStudent);

let isLogin = false;
let gender = true;

let bottle = null;
console.log(bottle);

/**
 * + - * / */

let number_1 = "5";
let number_2 = 5;
let result_12 = number_1 + number_2;
console.log(result_12);

// -
let number_3 = 10;
let number_4 = 7;
let result_34 = number_3 - number_4;
console.log(result_34);

// *
let number_5 = 2;
let number_6 = 5;
let result_56 = number_5 * number_6;
console.log(result_56);

// /
let number_7 = 9;
let number_8 = 2;
let result_78 = number_7 / number_8;
console.log(result_78);

// %
let result_78_2 = number_7 % number_8;
console.log(result_78_2);

// ++ --
let count = 0;
let newCount = ++count; // Tăng 1 trước khi gán
console.log("count: " + count);
console.log("newCount: " + newCount);

let count_2 = 0;
let newCount_2 = count_2++; // Tăng 1 sau khi gán
console.log("count_2: " + count_2);
console.log("newCount_2: " + newCount_2);

//  += *= -= /= %=
let number_9 = 5;
// number_9 = number_9 + 4;
number_9 += 4;

console.log(number_9);

// Khai bao bien const:
// Biến này không gán ngược lại được, nếu đã gọi là 1 thì không gán thành 2
// Cái gì không thay đổi thì gán bằng cost
const student_1 = "Phuoc Loc";
const PI = 3.14;
