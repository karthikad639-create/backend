
import request from "supertest";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

import app from "../app.js";
import Cart from "../model/Cart.js";

let mongoServer;
let createdId;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();

  await mongoose.connect(mongoServer.getUri());
});

afterEach(async () => {
  await Cart.deleteMany({});
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe("Cart API Testing", () => {

  const product = {
    productName: "Laptop",
    category: "Electronics",
    description: "Dell laptop with 8GB RAM",
    price: 50000,
    quantity: 2
  };

  // TEST 1: ADD PRODUCT
  test("POST /api/cart - Add product", async () => {
    const response = await request(app)
      .post("/api/cart")
      .send(product);

    expect(response.statusCode).toBe(201);

    expect(response.body.data.productName).toBe("Laptop");
    expect(response.body.data.category).toBe("Electronics");
    expect(response.body.data.totalPrice).toBe(100000);

    createdId = response.body.data._id;
  });

  // TEST 2: GET ALL PRODUCTS
  test("GET /api/cart - Get all products", async () => {
    await Cart.create(product);

    const response = await request(app)
      .get("/api/cart");

    expect(response.statusCode).toBe(200);
    expect(response.body.count).toBe(1);
    expect(response.body.data.length).toBe(1);
  });

  // TEST 3: GET PRODUCT BY ID
  test("GET /api/cart/:id - Get product by ID", async () => {
    const item = await Cart.create(product);

    const response = await request(app)
      .get(`/api/cart/${item._id}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.data.productName).toBe("Laptop");
  });

  // TEST 4: UPDATE PRODUCT
  test("PUT /api/cart/:id - Update product", async () => {
    const item = await Cart.create(product);

    const response = await request(app)
      .put(`/api/cart/${item._id}`)
      .send({
        quantity: 3,
        price: 40000
      });

    expect(response.statusCode).toBe(200);
    expect(response.body.data.quantity).toBe(3);
    expect(response.body.data.totalPrice).toBe(120000);
  });

  // TEST 5: DELETE PRODUCT
  test("DELETE /api/cart/:id - Delete product", async () => {
    const item = await Cart.create(product);

    const response = await request(app)
      .delete(`/api/cart/${item._id}`);

    expect(response.statusCode).toBe(200);

    const deletedItem = await Cart.findById(item._id);

    expect(deletedItem).toBeNull();
  });

  // TEST 6: CLEAR CART
  test("DELETE /api/cart - Clear all products", async () => {
    await Cart.create([product, {
      ...product,
      productName: "Mobile"
    }]);

    const response = await request(app)
      .delete("/api/cart");

    expect(response.statusCode).toBe(200);
    expect(response.body.deletedCount).toBe(2);

    const remainingItems = await Cart.countDocuments();

    expect(remainingItems).toBe(0);
  });

  // TEST 7: INVALID PRODUCT
  test("POST /api/cart - Reject invalid product", async () => {
    const response = await request(app)
      .post("/api/cart")
      .send({
        productName: "Laptop"
      });

    expect(response.statusCode).toBe(400);
  });

  // TEST 8: PRODUCT NOT FOUND
  test("GET /api/cart/:id - Return 404 for missing product", async () => {
    const item = await Cart.create(product);

    await Cart.findByIdAndDelete(item._id);

    const response = await request(app)
      .get(`/api/cart/${item._id}`);

    expect(response.statusCode).toBe(404);
  });

});
