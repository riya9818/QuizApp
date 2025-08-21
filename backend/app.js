var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");
require("dotenv").config();

var indexRouter = require("./routes/index");
var usersRouter = require("./routes/userRoutes");
//var professorRouter = require("./routes/professor");
var adminRouter = require("./routes/adminRoutes");
var questionRouter = require("./routes/questionRoutes");
var cors = require("cors");

var app = express();
app.use(cors());

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

app.use("/", indexRouter);
app.use("/users", usersRouter);
app.use("/api/admin", adminRouter);
app.use("/api/questions", questionRouter);

//getting - started.js
const mongoose = require("mongoose");

main().catch((err) => console.log(err));

/**
async function main() {
  const connectDB = await mongoose.connect(
    "mongodb+srv://iammereeya:riya123@professor.ic68dpl.mongodb.net/"
  );
  console.log("connected to MongoDB", connectDB.connection.host);
  // use`await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');`; //if your database has auth enabled
} **/
async function main() {
  await mongoose
    .connect(process.env.MONGO_URI, {
      dbName: "professor_database",
    })
    .then((data) => {
      console.log("Database connected successfully", data.connection.name);
    });

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

module.exports = app;
