import express from "express"
import { agent } from "../controllers/agent.controller.js"
import multer from "../config/multer.js"

const router=express.Router()

// Multer is used to handle file uploads in the agent route. It processes incoming files and makes them available in the request object for further handling by the agent controller.
router.post("/chat",multer.single("file"),agent)

export default router