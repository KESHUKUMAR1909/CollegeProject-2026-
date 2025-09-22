const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./utils/connectDB"); 
dotenv.config();



// Importing the Routes here
const userRoutes = require('./routes/userRoutes.js')

const app = express();

app.use(express.json());



// Adding the Routes
app.use('/user' , userRoutes);

const MONGO_URL = process.env.MONGO_URL;
connectDB(MONGO_URL);

// Test Route
app.get("/ping", (req, res) => {
  res.send("Express setup successfully 🚀");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(` Server started on PORT ${PORT}`);
});
