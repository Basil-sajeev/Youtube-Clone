const express = require("express");
const app = express();
const mongoose = require("mongoose");
require('dotenv').config()
const userRoute = require("./routes/user");
const VideoRoute = require("./routes/video");
const CommentRoute=require("./routes/comment")
const bodyParser = require('body-parser');
const fileUpload = require('express-fileupload');
const cors = require('cors');


const connectWithDatabase = async () => {
    try {
        const res= await mongoose
            .connect(process.env.MONGO_URI)
            console.log("connected with database...");
    }
    catch (err)
    {
        console.log(err)
    }
}
 
connectWithDatabase();

app.use(cors())
app.use(fileUpload({
    useTempFiles: true,
        // tempFileDir :'/tmp/'
}))
app.use(bodyParser.json());

app.use('/user', userRoute);
app.use('/video', VideoRoute);
app.use('/comment',CommentRoute)

app.get("/", (req, res) => {
    console.log("getting requst from client");
    res.json("heellllllloooooooooo");
})




const PORT = process.env.PORT || 3000;


app.listen(PORT, () => { console.log("sdsd") })
