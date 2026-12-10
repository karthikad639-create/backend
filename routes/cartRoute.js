
import express from "express";
import Cart from "../model/Cart.js";

const router = express.Router();

// 1. ADD PRODUCT TO CART
router.post("/", async (req, res) => {
  try {
    const cartItem = new Cart(req.body);

    const savedItem = await cartItem.save();

    res.status(201).json({
      message: "Product added to cart successfully",
      data: savedItem
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to add product",
      error: error.message
    });
  }
});

// 2. GET ALL CART ITEMS
router.get("/", async (req, res) => {
  try {
    const cartItems = await Cart.find().sort({ createdAt: -1 });

    res.status(200).json({
      count: cartItems.length,
      data: cartItems
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch cart items",
      error: error.message
    });
  }
});

// 3. GET CART ITEM BY ID
router.get("/:id", async (req, res) => {
  try {
    const cartItem = await Cart.findById(req.params.id);

    if (!cartItem) {
      return res.status(404).json({
        message: "Cart item not found"
      });
    }

    res.status(200).json({
      data: cartItem
    });
  } catch (error) {
    res.status(400).json({
      message: "Invalid cart ID",
      error: error.message
    });
  }
});

// 4. UPDATE CART ITEM
router.put("/:id", async (req, res) => {
  try {
    const cartItem = await Cart.findById(req.params.id);

    if (!cartItem) {
      return res.status(404).json({
        message: "Cart item not found"
      });
    }

    const allowedFields = [
      "productName",
      "category",
      "description",
      "price",
      "quantity",
      "status"
    ];

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        cartItem[field] = req.body[field];
      }
    }

    const updatedItem = await cartItem.save();

    res.status(200).json({
      message: "Cart item updated successfully",
      data: updatedItem
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to update cart item",
      error: error.message
    });
  }
});

// 5. DELETE SINGLE CART ITEM
router.delete("/:id", async (req, res) => {
  try {
    const deletedItem = await Cart.findByIdAndDelete(req.params.id);

    if (!deletedItem) {
      return res.status(404).json({
        message: "Cart item not found"
      });
    }

    res.status(200).json({
      message: "Cart item deleted successfully"
    });
  } catch (error) {
    res.status(400).json({
      message: "Invalid cart ID",
      error: error.message
    });
  }
});

// 6. CLEAR ENTIRE CART
router.delete("/", async (req, res) => {
  try {
    const result = await Cart.deleteMany({});

    res.status(200).json({
      message: "Cart cleared successfully",
      deletedCount: result.deletedCount
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to clear cart",
      error: error.message
    });
  }
});

export default router;
