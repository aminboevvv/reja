console.log("Web Serverni boshlash");
const express = require("express");
const res = require("express/lib/response");
const app = express(); // bu expressning app objectini bizga yuboradi
// const http = require("http");
// const fs = require("fs");

//MongoDB chaqirish
const db = require("./server").db();
const mongodb = require("mongodb");

// let user;
// fs.readFile("database/user.json", "utf8", (err, data) => {
//   if (err) {
//     console.log("ERROR:", err);
//   } else {
//     user = JSON.parse(data);
//   }
// });

// 1: Kirish code

app.use(express.static("public"));
app.use(express.json()); // bu kirib kelayotgan j.son formatdagi data ni object holatiga o'tkazib beradi.
app.use(express.urlencoded({ extended: true }));
// bu yerda expressga kirib kelayotgan ma'lumotlarga bog'liq kodlar yoziladi

// :2 Session code

// 3: Views code
// buyerda BSSR(backend) da view yasaymiz
app.set("views", "views"); //folder nomi shuyera ko'rsatilad  i
app.set("view engine", "ejs"); //BSSR: backendda front-end ni qurish(backend server site rendering)

// 4 Routing code
//buyerda style yozsa ham bo'ladi(pastda 18-dars kodlari ham bor)
// app.get("/hello", function (req, res) {
//   res.end(`<h1>HELLO WORLD</h1>`);
// });

// app.get("/gift", function (req, res) {
//   res.end(`<h1>Siz sovg'alar bo'limidasiz</h1>`);
// });
//"REJA" da qo'shilgan yangi item shu yerga kelib tushishi uchun yozilgan kod
//   console.log(req.body); bu req ni faqat body qismini oladi
//res.end, res.render, res.json
//GET/POST
//http req has 3 parts, starting part(url part), authetication header part, body part
app.post("/create-item", (req, res) => {
  console.log("user entered /create-item");
  console.log(req.body);
  const new_reja = req.body.reja;
  db.collection("plans").insertOne({ reja: new_reja }, (err, data) => {
    console.log(data.ops);
    res.json(data.ops[0]);
  });
});

// app.get("/author", (_req, res) => {
//   res.render("author", { user: user });
// });

app.post("/delete-item", (req, res) => {
  const id = req.body.id;
  db.collection("plans").deleteOne(
    { _id: new mongodb.ObjectId(id) },
    function (err, data) {
      res.json({ state: "success" });
    },
  );
});

app.post("/edit-item", (req, res) => {
  const data = req.body;
  console.log(data);
  db.collection("plans").findOneAndUpdate(
    { _id: new mongodb.ObjectId(data.id) },
    { $set: { reja: data.new_input } },
    function (err, data) {
      res.json({ state: "success" });
    },
  );
});

app.post("/delete-all", (req, res) => {
  if (req.body.delete_all) {
    db.collection("plans").deleteMany(function () {
      res.json({ state: "hamma rejalar o'chirildi" });
    });
  }
});

app.get("/", function (req, res) {
  console.log("user entered /");
  db.collection("plans")
    .find()
    .toArray((err, data) => {
      if (err) {
        console.log(err);
        res.end("something went wrong");
      } else {
        res.render("reja", { items: data });
      }
    });
});

module.exports = app;
