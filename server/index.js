import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import { Service } from "./models/Schema.js";


dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connect
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Backend is working");
});

// GET services
app.get("/api/services", async (req, res) => {
  const services = await Service.find();
  res.json(services);
});

// ADD service
app.post("/api/services", async (req, res) => {
  const newService = new Service(req.body);
  await newService.save();
  res.json({ message: "Service saved" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
