import type { Express } from "express";
import { createServer, type Server } from "http";
import { database } from "./db";
import {
  hashPassword,
  comparePassword,
  generateToken,
  authMiddleware,
  type AuthRequest,
} from "./auth";
import {
  insertUserSchema,
  loginSchema,
  insertLinkSchema,
  updateLinkSchema,
  type AuthResponse,
} from "@shared/schema";
import { ObjectId } from "mongodb";

export async function registerRoutes(app: Express): Promise<Server> {
  await database.connect();

  app.post("/api/auth/register", async (req, res) => {
    try {
      const validatedData = insertUserSchema.parse(req.body);

      const existingUser = await database.users.findOne({
        $or: [
          { email: validatedData.email },
          { username: validatedData.username },
        ],
      });

      if (existingUser) {
        res.status(400).json({
          message:
            existingUser.email === validatedData.email
              ? "Email already registered"
              : "Username already taken",
        });
        return;
      }

      const hashedPassword = await hashPassword(validatedData.password);

      const result = await database.users.insertOne({
        _id: new ObjectId().toString(),
        username: validatedData.username,
        email: validatedData.email,
        password: hashedPassword,
      });

      const user = await database.users.findOne({ _id: result.insertedId.toString() });

      if (!user) {
        res.status(500).json({ message: "Failed to create user" });
        return;
      }

      const token = generateToken(user._id);
      const { password, ...userWithoutPassword } = user;

      const response: AuthResponse = {
        user: userWithoutPassword,
        token,
      };

      res.status(201).json(response);
    } catch (error) {
      console.error("Register error:", error);
      res.status(400).json({
        message: error instanceof Error ? error.message : "Registration failed",
      });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const validatedData = loginSchema.parse(req.body);

      const user = await database.users.findOne({ email: validatedData.email });

      if (!user) {
        res.status(401).json({ message: "Invalid email or password" });
        return;
      }

      const isValidPassword = await comparePassword(
        validatedData.password,
        user.password
      );

      if (!isValidPassword) {
        res.status(401).json({ message: "Invalid email or password" });
        return;
      }

      const token = generateToken(user._id);
      const { password, ...userWithoutPassword } = user;

      const response: AuthResponse = {
        user: userWithoutPassword,
        token,
      };

      res.json(response);
    } catch (error) {
      console.error("Login error:", error);
      res.status(400).json({
        message: error instanceof Error ? error.message : "Login failed",
      });
    }
  });

  app.get("/api/auth/me", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const user = await database.users.findOne({ _id: req.userId });

      if (!user) {
        res.status(404).json({ message: "User not found" });
        return;
      }

      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      console.error("Get user error:", error);
      res.status(500).json({ message: "Failed to get user" });
    }
  });

  app.get("/api/links", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const links = await database.links
        .find({ userId: req.userId })
        .sort({ createdAt: -1 })
        .toArray();

      res.json(links);
    } catch (error) {
      console.error("Get links error:", error);
      res.status(500).json({ message: "Failed to fetch links" });
    }
  });

  app.post("/api/links", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const validatedData = insertLinkSchema.parse(req.body);

      const link = {
        _id: new ObjectId().toString(),
        userId: req.userId!,
        title: validatedData.title,
        url: validatedData.url,
        description: validatedData.description,
        category: validatedData.category,
        imageUrl: validatedData.imageUrl,
        createdAt: new Date().toISOString(),
      };

      await database.links.insertOne(link);

      res.status(201).json(link);
    } catch (error) {
      console.error("Create link error:", error);
      res.status(400).json({
        message: error instanceof Error ? error.message : "Failed to create link",
      });
    }
  });

  app.put("/api/links/:id", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const { id } = req.params;
      const validatedData = updateLinkSchema.parse(req.body);

      const existingLink = await database.links.findOne({
        _id: id,
        userId: req.userId,
      });

      if (!existingLink) {
        res.status(404).json({ message: "Link not found" });
        return;
      }

      const updateData: any = {};
      if (validatedData.title !== undefined) updateData.title = validatedData.title;
      if (validatedData.url !== undefined) updateData.url = validatedData.url;
      if (validatedData.description !== undefined)
        updateData.description = validatedData.description;
      if (validatedData.category !== undefined)
        updateData.category = validatedData.category;
      if (validatedData.imageUrl !== undefined)
        updateData.imageUrl = validatedData.imageUrl;

      await database.links.updateOne(
        { _id: id, userId: req.userId },
        { $set: updateData }
      );

      const updatedLink = await database.links.findOne({
        _id: id,
        userId: req.userId,
      });

      res.json(updatedLink);
    } catch (error) {
      console.error("Update link error:", error);
      res.status(400).json({
        message: error instanceof Error ? error.message : "Failed to update link",
      });
    }
  });

  app.delete("/api/links/:id", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const { id } = req.params;

      const result = await database.links.deleteOne({
        _id: id,
        userId: req.userId,
      });

      if (result.deletedCount === 0) {
        res.status(404).json({ message: "Link not found" });
        return;
      }

      res.status(204).send();
    } catch (error) {
      console.error("Delete link error:", error);
      res.status(500).json({ message: "Failed to delete link" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
