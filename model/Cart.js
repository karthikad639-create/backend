
import mongoose from "mongoose";

const cartSchema = new mongoose.Schema(
  {
    productName: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
      minlength: 2,
      maxlength: 100
    },

    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true
    },

    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      maxlength: 500
    },

    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price cannot be negative"]
    },

    quantity: {
      type: Number,
      default: 1,
      min: [1, "Quantity must be at least 1"],
      validate: {
        validator: Number.isInteger,
        message: "Quantity must be a whole number"
      }
    },

    totalPrice: {
      type: Number,
      default: 0
    },

    status: {
      type: String,
      enum: ["Active", "Ordered"],
      default: "Active"
    }
  },
  {
    timestamps: true
  }
);

// Automatically calculate total price
cartSchema.pre("validate", function () {
  this.totalPrice = this.price * this.quantity;
});

export default mongoose.model("Cart", cartSchema);
