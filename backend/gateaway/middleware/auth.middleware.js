import redis from "../../shared/redis/redis.js"

// middleware to protect routes and check if user is authenticated and also to get the user data from redis and store it in req.user   
const protect=async (req,res,next) => {
    try {
        const sessionId=req.cookies?.session
        if(!sessionId){
            return res.status(400).json({message:"unauthorized"})
        }
        const session=await redis.get(`session-${sessionId}`)
        console.log(session)
        if(!session){
            return res.status(400).json({message:"session expired"})
        }
        req.user=JSON.parse(session)    // we store the data here in req.user
        next()
       
    } catch (error) {
        return res.status(500).json({message:`protect error ${error}`})
    }
}

export default protect