import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
    },
    phone: {
      type: String,
      required: [true, "Phone is required"],
    },
    tag: {
      type: String,
      enum: ["Work", "Personal", "Freelance", "Other"],
      default: "Personal",
    },
    favorite: {
      type: Boolean,
      default: false,
    },
     lastInteraction: {
      type: Date,
      default: null,
    },
    addedTime: {
      type: String,
      default: () => new Date().toLocaleString(),
    },
  },
  { timestamps: true }
);

const Contact = mongoose.model("Contact", contactSchema);

export default Contact;