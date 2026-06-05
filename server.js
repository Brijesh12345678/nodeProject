require("dotenv").config();

const express = require("express");
const bodyParser = require('body-parser')
const sequelize = require("./config/database");

const userRoutes = require("./routes/user.routes");

const app = express();

// parse application/x-www-form-urlencoded
// app.use(bodyParser.urlencoded())

// parse application/json
app.use(bodyParser.json())

app.use(express.json());
app.get("/", (req, res) => {
  res.send("Welcome to the User API");
});
app.use("/api", userRoutes);

 app.listen(process.env.PORT, () => {
      console.log(
        `Server Running on Port ${userRoutes}`
      );
    });
// sequelize
//   .sync()
//   .then(() => {
//     console.log("Database Connected");

   
//   })
//   .catch((err) => {
//     console.log(err);
//   });