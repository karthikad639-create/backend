import { jest } from "@jest/globals";
import bcrypt from "bcrypt";
import request from "supertest";

jest.unstable_mockModule("../model/User.js", () => ({
    default: {
        findOne: jest.fn(),
        create: jest.fn()
    }
}));

const { default: User } = await import("../model/User.js");
const { default: app } = await import("../server.js");

describe("Authentication API", () => {
    beforeEach(() => {
        jest.clearAllMocks();
        User.findOne.mockResolvedValue(null);
        User.create.mockImplementation(async (userData) => ({
            _id: "test-user-id",
            ...userData
        }));
    });

    test("registers a user and stores a hashed password", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send({
                name: "Test User",
                email: "testuser@example.com",
                password: "password123"
            });
             

        expect(response.statusCode).toBe(201);
        expect(response.body.message).toBe("User registered successfully");
        expect(response.body.user.email).toBe("testuser@example.com");

        const [createdUser] = User.create.mock.calls[0];
        expect(await bcrypt.compare("password123", createdUser.password)).toBe(true);
    });

    test("should reject registration without password", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send({
                name: "Test User",
                email: "testuser@example.com"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("Name, email and password are required");
    });

    test("should reject registration with duplicate email", async ()=> {
        User.findOne.mockResolvedValue({ email: "testuser@example.com" });
        const response = await request(app)
            .post("/api/auth/register")
            .send({
                name: "Test User",
                email: "testuser@example.com",
                password: "password123"
            });

        expect(response.statusCode).toBe(409);
        expect(response.body.message).toBe("User with this email already exists");
    });

    test("should reject incorrect password during login", async () => {
        User.findOne.mockResolvedValue({
            email: "testuser@example.com",
            password: await bcrypt.hash("password123", 10)
        });
        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: "testuser@example.com",
                password: "wrongpassword"
            });

        expect(response.statusCode).toBe(401);
        expect(response.body.message).toBe("Invalid credentials");
    });
});
