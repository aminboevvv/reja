const http = require("http");
const mongodb = require("mongodb");

let db;
const connectionString =
  "mongodb+srv://henrywork2326_db_user:XfaYkEjQGTHwcKHo@cluster0.qu92uok.mongodb.net/Reja?retryWrites=true&w=majority";

mongodb.connect(
  connectionString,
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  },
  (err, client) => {
    if (err) console.log("ERROR on the connection MongoDB");
    else {
      console.log("MongoDB connection succeed");
      module.exports = client;

      const app = require("./app");
      const server = http.createServer(app);
      let PORT = 3000;
      server.listen(PORT, function () {
        console.log(
          `The seerver is running successfully on port: ${PORT}, http://localhost:${PORT}`,
        );
      });
    }
  },
);
