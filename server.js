const express = require('express')
require('dotenv').config()
const app = express()
const routes = require("./routes/index.route")
const viewRoute=require("./routes/user.route")


const expressLayout = require("express-ejs-layouts")
app.set("view engine", "ejs")
app.set("layout", 'layouts/layout')
app.use(expressLayout)
app.use(express.static('public')) 

const mongoose = require('mongoose');
mongoose.connect(process.env.DB_URL)
    .then(() => console.log('Connected'))
    .catch(err => console.log(err));

app.use(viewRoute)
app.use("/"+process.env.API_VERSION,routes)


app.listen(process.env.PORT || 3000, () => {
    console.log("Server is running on port http://localhost:"+process.env.PORT)
})