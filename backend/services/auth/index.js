import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js"
import router from "./routes/auth.route.js"


dotenv.config();    // Load environment variables from .env file

const port = process.env.PORT || 8001;

const app = express();


app.use("/", router);  // Use the router defined in routes/index.js for handling requests

app.get("/", (req, res) => {
    res.send("Auth service is running");
});

app.listen(port, () => {
    console.log(`Auth service started at port ${port}`)
    connectDb()
})
