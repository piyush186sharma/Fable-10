// import redis from "../../shared/redis/redis.js"

// const protect=async (req,res,next) => {
//     try {
//         const sessionId=req.cookies?.session
//         if(!sessionId){
//             return res.status(400).json({message:"unauthorized"})
//         }
//         const session=await redis.get(`session-${sessionId}`)
//         console.log(session)
//         if(!session){
//             return res.status(400).json({message:"session expired"})
//         }
//         req.user=JSON.parse(session)
//         next()
       
//     } catch (error) {
//         return res.status(500).json({message:`protect error ${error}`})
//     }
// }

// export default protect
import redis from "../../shared/redis/redis.js";

const protect = async (req, res, next) => {
    try {
        console.log("========== AUTH CHECK ==========");

        console.log("Cookies:", req.cookies);
        console.log("Session ID:", req.cookies?.session);
        console.log("Redis status:", redis.status);

        const sessionId = req.cookies?.session;

        if (!sessionId) {
            console.log("❌ SESSION COOKIE NOT RECEIVED");

            return res.status(401).json({
                message: "session cookie missing"
            });
        }

        const session = await redis.get(`session-${sessionId}`);

        console.log("Redis session:", session);

        if (!session) {
            console.log("❌ SESSION NOT FOUND IN REDIS");

            return res.status(401).json({
                message: "session expired"
            });
        }

        req.user = JSON.parse(session);

        console.log("✅ USER AUTHENTICATED");

        next();

    } catch (error) {
        console.log("AUTH ERROR:", error);

        return res.status(500).json({
            message: `protect error ${error.message}`
        });
    }
};

export default protect;