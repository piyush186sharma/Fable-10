
import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
import router from "./routes/auth.route.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 8001;

app.use(express.json());

app.use("/", router);

app.get("/", (req, res) => {
    res.json({ message: "hello from auth" });
});

const startServer = async () => {
    try {
        await connectDb();

        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Auth server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
};

startServer();
