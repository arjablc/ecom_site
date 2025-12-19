import express from "express";
import dotenv from "dotenv/config";
import connectToDatabase from "./db.js";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import foodRouter from "./routes/foodRouter.js";
import userRouter from "./routes/userRouter.js";
import cartRouter from "./routes/cartRouter.js";
import paymentRoutes from "./routes/PaymentRoutes.js";
import http from "http";
import { Server as SocketIOServer } from "socket.io";

const PORT = process.env.PORT || 5000;
const app = express();
const server = http.createServer(app); // 👈 Use raw http server for socket.io

// ✅ Setup Socket.IO
const io = new SocketIOServer(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  },
});

// 📡 Handle socket connections
io.on("connection", (socket) => {
  console.log("🔌 A user connected");

  // Optionally send initial message
  socket.emit("statusUpdate", "Waiting for updates...");

  socket.on("disconnect", () => {
    console.log("❌ A user disconnected");
  });
});

// Make io accessible elsewhere if needed
app.set("io", io);

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cookieParser());

// Custom CORS middleware - allow all origins
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, PATCH, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization, Cache-Control, Expires, pragma, token");
  
  // Handle preflight requests
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  
  next();
});

app.use("/images", express.static("uploads"));
app.use("/api/food", foodRouter);
app.use("/api/user", userRouter);
app.use("/api/cart", cartRouter);
app.use("/api/payment", paymentRoutes);

// ✅ New endpoint for changing order status
app.post("/api/order/status", (req, res) => {
  const { status } = req.body;
  const io = app.get("io"); // Get socket.io instance

  // Broadcast the status to all connected clients
  io.emit("statusUpdate", status);

  res.json({ success: true, message: `Status updated to: ${status}` });
});

connectToDatabase().then(() => {
  server.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
  });
});
