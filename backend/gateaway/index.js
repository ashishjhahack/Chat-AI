import express from "express"
import dotenv from "dotenv"
import proxy from "express-http-proxy"     // used to connect other services
import cors from "cors"
import cookieParser from "cookie-parser"
import { getCurrentUser } from "./controllers/user.controller.js"
import protect from "./middleware/auth.middleware.js"
import { proxyWithHeader } from "./utils/proxyWithHeader.js"
import morgan from "morgan"

dotenv.config();    // Load environment variables from .env file

const port = process.env.PORT || 8000;

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_URL,  // Allow requests from the frontend URL
    credentials: true  // Allow cookies to be sent with requests
}));
app.use(morgan("dev"))   // Log HTTP requests to the console for debugging
app.use(cookieParser());  // middleware to parse cookies from incoming requests
app.use(express.json());  // middleware to parse JSON request bodies

app.use("/api/auth", proxy(process.env.AUTH_SERVICE_URL));  // middleware to connect to auth service and here we using just proxy because we don't need to add any custom header for auth service as we are not checking for user authentication here. We are just forwarding the request to auth service and getting the response back. But for chat service we need to add custom header with userId so we are using proxyWithHeader middleware for chat service.
app.use("/api/chat", protect, proxyWithHeader(process.env.CHAT_SERVICE_URL));  // middleware to connect to chat service and here we adding both protect and proxyWithHeader middleware because we need to check for user authentication before forwarding the request to chat service and also we need to add custom header with userId for chat service.
app.use("/api/agent", protect, proxyWithHeader(process.env.AGENT_SERVICE_URL));

app.get("/api/me",protect,getCurrentUser);    // middleware to get current user info, protected by auth middleware

app.get("/", (req, res) => {
    res.send("Gateway is running");
});   

app.listen(port, () => (
    console.log(`Gateway started at port${port}`)
))
