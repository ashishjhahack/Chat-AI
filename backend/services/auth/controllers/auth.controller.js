import { getAuth } from "firebase-admin/auth"
import { app } from "../config/firebase.js"
import User from "../models/user.model.js"
import { createConnection } from "mongoose"
import redis from "../../../shared/redis/redis.js"

export const login = async (req, res) => {
    try {
        const { token } = req.body
        const decoded = await getAuth(app).verifyIdToken(token)
        let user = await User.findOne({
            firebaseUid: decoded.uid
        })

        if (!user) {    // If the user does not exist in the database, create a new user
            user = await User.create({
                firebaseUid: decoded.uid,
                name: decoded.name,
                email: decoded.email,
                avatar: decoded.picture
            })
        }

        const sessionId = crypto.randomUUID()
        // Store the session ID in Redis with an expiration time of 7 days. The session ID is associated with the user's ID, and the session data is stored as a JSON string.
        // using Redis because it is a fast, in-memory data store that is well-suited for managing session data. It allows for quick retrieval and expiration of session information, making it ideal for handling user sessions in a scalable way.
        await redis.set(`user-session-${user?._id}`,
            sessionId
            , "EX", 7 * 24 * 60 * 60)
        await redis.set(`session-${sessionId}`, JSON.stringify({
            userId: user._id,
            name: user.name,
            email: user.email,
            avatar: user.avatar,
            plan: user.plan,
            credits: user.credits,
            totalCredits: user.totalCredits,
            planExpiresAt: user.planExpiresAt
        }), "EX", 7 * 24 * 60 * 60)



        // Set a cookie named "session" with the sessionId value. This cookie will be sent to the client and stored in the browser for 7 days.
        res.cookie("session", sessionId, {  
            httpOnly: true,
            secure: false,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        return res.status(200).json(user)

    } catch (error) {
        return res.status(500).json({ message: `login error ${error}` })
    }
}


export const logOut = async (req, res) => {
    try {
        const sessionId = req.cookies?.session
        await redis.del(`session-${sessionId}`)    // delete the session

        res.clearCookie("session")
        return res.status(200).json({ message: "logout successfully" })
    } catch (error) {
        return res.status(500).json({ message: `logout error ${error}` })
    }
}


// export const updateUserPayment = async (req, res) => {
//     try {
//         const { plan, credits, userId } = req.body
//         const user = await User.findById(userId)
//         if (!user) {
//             return res.status(404).json({ message: "User not found" })
//         }
//         user.plan = plan
//         user.credits += credits
//         user.totalCredits += credits
//         user.planExpiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
//         await user.save()

//         const sessionId = await redis.get(`user-session-${user?._id}`)
//         console.log("sessionId", sessionId)
//         await redis.set(`session-${sessionId}`, JSON.stringify({
//             userId: user._id,
//             name: user.name,
//             email: user.email,
//             avatar: user.avatar,
//             plan: user.plan,
//             credits: user.credits,
//             totalCredits: user.totalCredits,
//             planExpiresAt: user.planExpiresAt
//         }), "EX", 7 * 24 * 60 * 60)

//         return res.status(200).json({ success: true })

//     } catch (error) {
//         return res.status(500).json({ message: `update user payment error ${error}` })
//     }
// }


// export const deductCredits = async (req, res) => {
//     try {
//         const { userId, agent } = req.body
        
//         const COST = {

//             chat: 1,

//             search: 5,

//             coding: 10,

//             pdf: 10,

//             ppt: 10,

//             vision: 10

//         };

//         const user=await User.findById(userId)

//         if(!user){
//             return res.status(400).json({message:"user not found"})
//         }

//        const requiredCredits=COST[agent] || 1
//         if(user.credits<requiredCredits){
//          return res.status(400).json({message:"Not enough credits."})
//         }
//         user.credits-=requiredCredits
//         await user.save()

//        const sessionId = await redis.get(`user-session-${user?._id}`)
//         console.log("sessionId", sessionId)
//         await redis.set(`session-${sessionId}`, JSON.stringify({
//             userId: user._id,
//             name: user.name,
//             email: user.email,
//             avatar: user.avatar,
//             plan: user.plan,
//             credits: user.credits,
//             totalCredits: user.totalCredits,
//             planExpiresAt: user.planExpiresAt
//         }), "EX", 7 * 24 * 60 * 60)

//         return res.status(200).json({ success: true ,credits:user.credits})
//     } catch (error) {
//  return res.status(500).json({ message: `deduct credits error ${error}` })
//     }
// }