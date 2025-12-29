import { Router } from "express";
import { db } from "../db";
import { generateReply } from "../services/llm";
import crypto from "crypto";

const router = Router();

router.post("/message", async (req, res) => {
  const { message, sessionId } = req.body;

  if (!message || message.trim().length === 0) {
    return res.status(400).json({ error: "Message cannot be empty" });
  }

  const conversationId = sessionId || crypto.randomUUID();

  db.run(
    "INSERT OR IGNORE INTO conversations VALUES (?, ?)",
    [conversationId, new Date().toISOString()]
  );

  db.run(
    "INSERT INTO messages (conversationId, sender, text, timestamp) VALUES (?, ?, ?, ?)",
    [conversationId, "user", message, new Date().toISOString()]
  );

  db.all(
    "SELECT text FROM messages WHERE conversationId = ? ORDER BY timestamp",
    [conversationId],
    async (_, rows) => {
      const history = rows.map((r: any) => r.text);
      const reply = await generateReply(history, message);

      db.run(
        "INSERT INTO messages (conversationId, sender, text, timestamp) VALUES (?, ?, ?, ?)",
        [conversationId, "ai", reply, new Date().toISOString()]
      );

      res.json({ reply, sessionId: conversationId });
    }
  );
});

export default router;
