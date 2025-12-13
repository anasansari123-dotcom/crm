const express = require('express');
const app = express();
const { sendError, notFound } = require("./middleware/commonHandler");

app.use(express.json());

//  User APIs
app.use("/api/user", require("./routes/user/userAuthRoutes"));

//  Admin APIs
app.use("/api/admin", require("./routes/admin/adminAuthRoutes"));

//  Wrong API
app.use(notFound);

// Common Error
app.use(sendError);
// app.get('/', (req, res) => {
//   res.send('CRM API Running...');
// });

module.exports = app;
