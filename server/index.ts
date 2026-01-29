import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();

  // Determine static path based on environment
  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "..", "dist")
      : path.resolve(__dirname, "..", "dist");

  // Serve static files
  app.use(express.static(staticPath));

  // Handle client-side routing - serve index.html for all routes
  app.get("*", (_req, res) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });

  const port = process.env.PORT || 3000;

  // Only start server if not in serverless environment
  if (process.env.VERCEL !== "1") {
    app.listen(port, () => {
      console.log(`Server running on http://localhost:${port}/`);
    });
  }
}

startServer().catch(console.error);

export default async (req: any, res: any) => {
  const app = express();

  const staticPath = path.resolve(__dirname, "..", "dist");

  app.use(express.static(staticPath));

  app.get("*", (_req: any, res: any) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });

  return app(req, res);
};
