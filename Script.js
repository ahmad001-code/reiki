// console.log("hello js");
// const heading = document.querySelector("h1");

// const nav = document.querySelector("nav");
// const img = document.querySelector("img");
// const navAndCta = document.querySelector(".nav-and-cta");

// const dark = document.getElementsByClassName("dark-btn");
// console.log(dark);
// // console.log(navAndCta);
// // console.log(nav);
// console.log(heading);
// heading.textContent = " this is not reiki";
// heading.style.color = "red";
// const number = [1, [[33, 44, 77], 55], 3, 4, 5];

// const [a, [[b10, b11, b12], b2], c, d] = number;

// const boxer = {
//   name: "tyson",
//   age: "54",
//   fights: "40",
//   Nockouts: "20",
//   childs: ["ali", "sana", "tariq", "sahib"],
// };

// const { name, age, Nockouts } = boxer;
// const digit = [4, 5, 7, 9];
// digit.forEach((dig) => {
//   console.log(dig);
// });
// number.forEach((num) => {
//   console.log(num);
// });
// const newDigits = digit.map((number, index, arr) => {
//   return number + 4;
//   console.log(index, arr);
// });
// console.log(newDigits);

// console.log(name, age, Nockouts);
// console.log(boxer);
// console.log(number);
// console.log(a, b10, b11, b12, b2, c, d);

// const name = "Ahmadullah";
// const last = name.slice(3);
// const lastName = "RAHIMI";
// const fullName = "        " + name + " " + lastName;
// for (n of fullName) {
// }
// const price = "330$";
// const priceAfn = price.replace("$", "AFN");
// console.log(name.length);
// console.log(priceAfn);
// console.log(last);
// console.log(lastName.concat(" " + name));
// console.log(fullName.trim().toLocaleLowerCase());

// class computers {
//   name;
//   year;
//   generation;
//   constructor(n, y, g) {
//     this.name = n;
//     this.year = y;
//     this.generation = g;
//   }
// }

// class dell extends computers {
//   color;
//   storage;
// }
// const myLaptop = new dell("dell", 2020, 11, "black", 512);
// console.log(myLaptop);

// const arry = [1, 2, 3, 4, 5, "ahmad", "yes"];

// console.log(arry[arry.length - 1]);

// const day = prompt("Enter the day of weak in numbers");
// switch (day) {
//   case "1":
//     console.log("fight");
//     break;
//   case "2":
//     console.log("sleep");
//     break;
//   default:
//     console.log("coding");
// }
const me = {
  name: "ahmad",
  age: 19,
  group: "c",
  benifit: [66, -100, 200, 657, -76, -987, 6357, 966],
};
let earn = 0;
console.log(me["name"]);
console.log(me.age);
for (let i of me.benifit) {
  earn += i;
}
console.log(earn);
