
import express from "express";
import authRoute from "./routes/authRoute.js";
import taskRoute from "./routes/taskRoute.js";
import userRoute from "./routes/UserRoutes.js";
import cartRoute from "./routes/cartRoute.js";

const app = express();

// Middleware
app.use(express.json());

// Existing routes
app.use("/api/auth", authRoute);
app.use("/api/tasks", taskRoute);
app.use("/api/users", userRoute);

// New cart route
app.use("/api/cart", cartRoute);

// Default route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Backend API is running successfully"
  });
});

export default app;
