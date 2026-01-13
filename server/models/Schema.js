import mongoose from "mongoose";

/* 1. User Schema */
const UserSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true, index: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  role: {
    type: String,
    enum: ["ADMIN", "PROVIDER", "CUSTOMER", "JOB_SEEKER"],
    required: true
  },
  avatar: { type: String, default: "" },
  joinedAt: String
}, { timestamps: true });

/* 2. Product Schema */
const ProductSchema = new mongoose.Schema({
  id: String,
  name: String,
  price: Number,
  image: String,
  description: String,
  discount: { type: Number, default: 0 },
  quantity: { type: Number, default: 0 }
});

/* 3. Service Profile Schema */
const ServiceProfileSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  providerId: String,
  businessName: String,
  category: String,
  description: String,
  city: String,
  phone: String,
  products: [ProductSchema],
  isApproved: { type: Boolean, default: false }
}, { timestamps: true });

/* 4. Job Schema */
const JobSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  serviceId: String,
  title: String,
  description: String,
  salaryRange: String
}, { timestamps: true });

/* 5. Job Application Schema */
const ApplicationSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  jobId: String,
  seekerId: String,
  status: { type: String, default: "pending" }
}, { timestamps: true });

/* EXPORT MODELS */
export const User = mongoose.model("User", UserSchema);
export const Service = mongoose.model("Service", ServiceProfileSchema);
export const Job = mongoose.model("Job", JobSchema);
export const Application = mongoose.model("Application", ApplicationSchema);
