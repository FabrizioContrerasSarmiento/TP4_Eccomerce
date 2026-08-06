import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    orderNumber: {
      type: Number,
      unique: true,
      required: true,
    },

    customer: {
      firstName: String,
      lastName: String,
      email: String,
      phone: String,
    },

    shipping: {
      address: String,
      city: String,
      postalCode: String,
      notes: String,
    },

    products: [
      {
        name: String,
        image: String,
        price: Number,
        quantity: Number,
        wheel: String,
        energy: String,
        interior: String,
        dashboard: String,
      },
    ],

    total: {
      type: Number,
      required: true,
    },

    status: {
      type: String,
      enum: ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.models.Order || mongoose.model("Order", orderSchema);
