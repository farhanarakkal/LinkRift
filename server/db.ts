import { MongoClient, Db, Collection } from "mongodb";
import type { User, Link } from "@shared/schema";

class Database {
  private client: MongoClient | null = null;
  private db: Db | null = null;

  async connect(): Promise<void> {
    if (this.client) {
      return;
    }

    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error("MONGODB_URI environment variable is not set");
    }

    try {
      this.client = new MongoClient(uri);
      await this.client.connect();
      this.db = this.client.db("linkrift");
      console.log("✅ Connected to MongoDB Atlas");

      await this.createIndexes();
    } catch (error) {
      console.error("❌ Failed to connect to MongoDB:", error);
      throw error;
    }
  }

  private async createIndexes(): Promise<void> {
    if (!this.db) return;

    try {
      await this.db.collection("users").createIndex({ email: 1 }, { unique: true });
      await this.db.collection("users").createIndex({ username: 1 }, { unique: true });
      await this.db.collection("links").createIndex({ userId: 1 });
      await this.db.collection("links").createIndex({ userId: 1, createdAt: -1 });
      console.log("✅ Database indexes created");
    } catch (error) {
      console.error("⚠️  Failed to create indexes:", error);
    }
  }

  getCollection<T extends Document>(name: string): Collection<T> {
    if (!this.db) {
      throw new Error("Database not connected");
    }
    return this.db.collection<T>(name);
  }

  get users(): Collection<User> {
    return this.getCollection<User>("users");
  }

  get links(): Collection<Link> {
    return this.getCollection<Link>("links");
  }

  async disconnect(): Promise<void> {
    if (this.client) {
      await this.client.close();
      this.client = null;
      this.db = null;
      console.log("✅ Disconnected from MongoDB");
    }
  }
}

export const database = new Database();
