import express from "express";
import dotenv from "dotenv";
import proxy from "express-http-proxy";   // used to connect to other services

dotenv.config();    // Load environment variables from .env file

const port = process.env.PORT || 8000;

const app = express();

app.use("/auth", proxy(process.env.AUTH_SERVICE_URL));  // middleware to connect to auth service

app.get("/", (req, res) => {
    res.send("Gateway is running");
});

app.listen(port, () => (
    console.log(`Gateway started at port${port}`)
))
