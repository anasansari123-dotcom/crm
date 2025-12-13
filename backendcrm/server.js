const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
// const { sendError, notFound } = require("./middleware/commonHandler");
const app = require("./app");

dotenv.config();
connectDB();



app.listen(5000, () => console.log("CRM Running on 5000"));
