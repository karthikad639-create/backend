
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import AuthRoutes from "./routes/authRoute.js";
import UserRoutes from "./routes/UserRoutes.js";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 5001;

const app = express();

app.use(express.json());

app.use(cors({
    origin: "http://localhost:5173"
}));

// HOME ROUTE
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Authentication API is running successfully"
    });
});

// AUTHENTICATION ROUTES
app.use("/api/auth", AuthRoutes);
app.use("/api/users", UserRoutes);

// SERVER CONNECTION
const startServer = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Atlas connected");

        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("MongoDB Connection Failed", error);
        process.exit(1);
    }
};

export default app;

if (process.env.NODE_ENV !== "test" && !process.env.JEST_WORKER_ID) {
    startServer();
}
