console.log("Web Serverni boshlash");
const express = require("express");
const app = express(); // bu expressning app objectini bizga yuboradi
const http = require("http");

// 1: Kirish code
// bu yerda expressga kirib kelayotgan ma'lumotlarga bog'liq kodlar yoziladi
app.use(express.static("public"));
app.use(express.json()); // bu kirib kelayotgan j.son formatdagi data ni object holatiga o'tkazib beradi.
app.use(express.urlencoded({ extended: true })); //bu true bo'lsa formdan kelgan narsani qabul qilib oladi, otherwise ignore qiladi.

// :2 Session code

// 3: Views code
// buyerda BSSR(backend) da view yasaymiz
app.set("views", "views"); //folder nomi shuyera ko'rsatiladi
app.set("view engine", "ejs"); //BSSR: backendda front-end ni qurish(backend server site rendering)

// 4 Routing code
//buyerda style yozsa ham bo'ladi
app.get("/hello", function (req, res) {
  res.end(`<h1>HELLO WORLD</h1>`);
});

app.get("/gift", function (req, res) {
  res.end(`<h1>Siz sovg'alar bo'limidasiz</h1>`);
});

const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, function () {
  console.log(`The seerver is running successfully on port: ${PORT}`);
});
