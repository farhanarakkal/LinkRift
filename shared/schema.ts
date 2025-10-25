import { z } from "zod";

// User Schema
export interface User {
  _id: string;
  username: string;
  email: string;
  password: string;
}

export const insertUserSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters").max(30),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type LoginUser = z.infer<typeof loginSchema>;

// Link Schema
export interface Link {
  _id: string;
  userId: string;
  title: string;
  url: string;
  description?: string;
  category: string;
  imageUrl: string;
  createdAt: string;
}

export const insertLinkSchema = z.object({
  title: z.string().min(1, "Title is required").max(100),
  url: z.string().url("Must be a valid URL"),
  description: z.string().max(500).optional(),
  category: z.string().min(1, "Category is required"),
  imageUrl: z.string().url("Must be a valid image URL"),
});

export const updateLinkSchema = insertLinkSchema.partial();

export type InsertLink = z.infer<typeof insertLinkSchema>;
export type UpdateLink = z.infer<typeof updateLinkSchema>;

// Category Schema
export interface Category {
  _id: string;
  name: string;
}

// Predefined categories
export const CATEGORIES = [
  "AI",
  "Converter",
  "Design",
  "Tools",
  "Development",
  "Productivity",
  "Social",
  "Entertainment",
  "Education",
  "Other",
] as const;

export type CategoryType = typeof CATEGORIES[number];

// Auth response
export interface AuthResponse {
  user: Omit<User, 'password'>;
  token: string;
}
