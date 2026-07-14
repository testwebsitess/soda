import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // API routes FIRST
  app.post("/api/contact", (req, res) => {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: "Name, email, and message are required." });
    }
    
    // Log the simulated email dispatch to the specified email endpoint from user metadata
    console.log(`\n==================================================`);
    console.log(`[EMAIL DISPATCH] Forwarding inquiry to u6674514@gmail.com`);
    console.log(`Sender: ${name} (${email})`);
    console.log(`Subject: ${subject || "General Inquiry"}`);
    console.log(`Message: ${message}`);
    console.log(`==================================================\n`);
    
    return res.status(200).json({
      success: true,
      message: "Thank you for reaching out! Your inquiry has been sent to our team.",
      recipient: "u6674514@gmail.com"
    });
  });

  // Serve static assets / handle Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
