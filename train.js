// MITASK-M

// bu function son va uning kvadratidan iborat objectni array qilib qaytarishi kerak

const list = [2, 4, 6, 3, 5];

const newList = list.map(ele => ({son: ele, kvadrat: ele*ele}));
console.log("karraJadval:", newList);






// MITASK-L

// bu funksiyada gapda o'rni almashtirilmagan holda so'zlar teskari yozilishi kerak

// function reverseSentence(gap) {
//     return   gap
//     .split(" ")
//     .map(soz  => soz.split("").reverse().join(""))
//     .join(" ")
// }


// console.log(reverseSentence("It is winter now"));



// MITAS-K 

// bu funksiyada so'zdagi unli harflar soni return qilinishi kerak

// function countVowels(harflar) {
// let count = 0;

// for (let harf of harflar) {
// if ("aeiou".includes(harf)) {
// count++;
// }
// }

// return count;
// }

// console.log(countVowels("australia"));



//MITASK-F
//bu funksiyada juft harflar || bitta so'zda ikkita harf qatnashsa ham true qaytaradi. Agar ikkalasidan hechbiri sodir bo'lmasa false qaytaradi


// function hasDoubleLetter(word) {
//   for (let i = 0; i < word.length - 1; i++) {
//     if (word[i] === word[i + 1] || word.slice(i + 1).includes(word[i])) {
//       return true;
//     }
//   }

//   return false;
// }

// console.log(hasDoubleLetter("alligator")); //bu funksiyada juft harflar yoki bitta so'zda ikkita harf qatnashsa ham true qaytaradi. Agar ikkalasidan hechbiri sodir bo'lmasa false qaytaradi



//MITASK-E

// function getReverse(word) {
//   const letter = word.split("");
//   letter.reverse();
//   const reversed = letter.join("");
//   return reversed;
// }

// console.log(getReverse("institutions"));








//MITASK-D

// const moment = require("moment");

// class Shop {
//   constructor(bread, noodles, coke) {
//     this.bread = bread;
//     this.noodles = noodles;
//     this.coke = coke;
//   }
//   remains() {
//     const time = moment().format("HH:mm:ss");
//     console.log(
//       `At ${time}, there are ${this.bread} breads, ${this.noodles} noodles, and ${this.coke} cokes in the shop.`,
//     );
//   }

//   selling(product, quantity) {
//     const time = moment().format("HH:mm:ss");
//     if (product === "bread") {
//       this.bread -= quantity;
//     } else if (product === "noodles") {
//       this.noodles -= quantity;
//     } else if (product === "coke") {
//       this.coke -= quantity;
//     }
//     console.log(`At ${time}, ${quantity} ${product} sold.`);
//   }

//   receive(product, quantity) {
//     const time = moment().format("HH:mm:ss");
//     if (product === "bread") {
//       this.bread += quantity;
//     } else if (product === "noodles") {
//       this.noodles += quantity;
//     } else if (product === "coke") {
//       this.coke += quantity;
//     }
//     console.log(`At ${time}, ${quantity} ${product} received`);
//   }
// }

// const shop = new Shop(4, 5, 2);
// shop.remains();
// shop.selling("bread", 3);
// shop.receive("coke", 4);
// shop.remains();

//MITASK-3 pastda

// function checkContent(birinchi, ikkinchi) {
//   if (birinchi.length !== ikkinchi.length) {
//     return false;
//   }

//   return birinchi.split("").every(function (letter) {
//     return (
//       birinchi.split(letter).length - 1 === ikkinchi.split(letter).length - 1
//     );
//   });
// }

// console.log(checkContent("grammarly", "yalgmrarm"));

//MIT TASK-2 pastda
// function countDigits(text) {
//   let count = 0;
//   for (let i = 0; i < text.length; i++) {
//     if (text[i] >= "0" && text[i] <= "9") count++;
//   }
//   console.log("count:", count);
//   return count;
// }

// countDigits("t2h3is4i5sa6na7rra8yw9ich6in2clu5d1e4nu4mbe6rsa7nd6le7tter3s");

// MIT TASK-1 pastda
// function countLetter(c, pneumonoultramicroscopicsilicovolcanoconiosis) {
//   let count = 0;
//   for (
//     let i = 0;
//     i < pneumonoultramicroscopicsilicovolcanoconiosis.length;
//     i++
//   ) {
//     if (pneumonoultramicroscopicsilicovolcanoconiosis[i] === c) {
//       count++;
//     }
//   }
//   return count;
// }

// const result = countLetter(
//   "c",
//   "pneumonoultramicroscopicsilicovolcanoconiosis",
// );
// console.log("result:", result);

//21-22-dars kodlari
// console.log("Jack Ma maslahatlari");
// const list = [
//   "yaxshi talaba bo'ling", //0-20
//   "to'g'ri boshliq tanlang va ko'proq xatolar qiling", //20-30
//   "o'zingnizga ishlashni boshlang", //30-40
//   "siz kuchli bo'lgan narsalarni qiling", //40-50
//   "yoshlarga investitsiya qiling", //50-60
//   "endi dam oling, foydasi yo'q", //60
// ];

// // pastda CALLBACK functioni ishlatilgan kod bor
// function maslahatBering(a, callback) {
//   if (typeof a !== "number") callback("insert number", "null");
//   else if (a <= 20) callback(null, list[0]);
//   else if (a > 20 && a <= 30) callback(null, list[1]);
//   else if (a > 30 && a <= 40) callback(null, list[2]);
//   else if (a > 40 && a <= 50) callback(null, list[3]);
//   else if (a > 50 && a <= 60) callback(null, list[4]);
//   else {
//     setInterval(function () {
//       callback(null, list[5]);
//     }, 1000);
//   }
// }

// console.log("passed here 0");
// maslahatBering(65, (err, data) => {
//   if (err) console.log("ERROR:", err);
//   else {
//     console.log("javob:", data); //callback functionni foydali tarai -> function bajarilishini kutib o'tirmasdan keyingi qatorga o'tib ketishi
//   }
// });
// console.log("passed here 1");

//pastda ASYNC FUNCTION kodlari
//definition part
// async function maslahatBering(a) {
//   if (typeof a !== "number") callback("insert number");
//   else if (a <= 20) return list[0];
//   else if (a > 20 && a <= 30) return list[1];
//   else if (a > 30 && a <= 40) return list[2];
//   else if (a > 40 && a <= 50) return list[3];
//   else if (a > 50 && a <= 60) return list[4];
//   else {
//     return new Promise((resolve, reject) => {
//       //   setTimeout(() => {
//       setInterval(() => {
//         resolve(list[5]);
//       }, 1000);
//     });
//   }
// }

// setTimeout(function () {
//   return (null, list[5]);
// }, 5000);

//async/await
//call via ASYNC/AWAIT

//async functionda setTimeout qo'llanilsa oldin kiritilgan call amalga oshishini kutib, keyingina pastki qatorlarga o'tadi
// async function run() {
//   let javob = await maslahatBering(25);
//   console.log(javob);
//   javob = await maslahatBering(70);
//   console.log(javob);
//   javob = await maslahatBering(65);
//   console.log(javob);
// }
// run();

//async functionnin tepada definition qismida ishlatdik va pastda call qismida faqat .then va .catch ni ishlatdik
//call via THEN/CATCH

// console.log("passed here 0");
// maslahatBering(30)
//   .then((data) => {
//     console.log("javob:", data);
//   })
//   .catch((err) => {
//     console.log("ERROR:", err);
//   });

// console.log("passed here 1");
