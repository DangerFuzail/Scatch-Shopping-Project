const mongoose = require("mongoose");
const config = require("config");

mongoose
  .connect(`${config.get("MONGODB_URL")}/scatch`)
  .then(function () {
    console.log("MongoDB Connected Successfully!");
  })
  .catch(function (err) {
    console.log("MongoDB Connection Error:", err.message);
  });

module.exports = mongoose.connection;
