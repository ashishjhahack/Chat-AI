import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js"
import router from "./routes/auth.route.js"
import cors from "cors";
import cookieParser from "cookie-parser";

dotenv.config();    // Load environment variables from .env file

const port = process.env.PORT || 8001;

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_URL,  // Allow requests from the frontend URL
    credentials: true  // Allow cookies to be sent with requests
}));

app.use(cookieParser());  // middleware to parse cookies from incoming requests

app.use(express.json());  // middleware to parse JSON request bodies

app.use("/", router);  // Use the router defined in routes/index.js for handling requests

app.get("/api/me",protect,getCurrentUser);

app.get("/", (req, res) => {
    res.send("Auth service is running");
});

app.listen(port, () => {
    console.log(`Auth service started at port ${port}`)
    connectDb()
})
