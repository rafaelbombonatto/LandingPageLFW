import type { Express } from "express";
import { createServer, type Server } from "http";
import { Client } from "@replit/object-storage";
import { storage } from "./storage";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // put application routes here
  // prefix all routes with /api

  const objectStorage = new Client();
  const menus: Record<string, { objectName: string; fileName: string }> = {
    marmitas: { objectName: "menus/marmitas.pdf", fileName: "Marmitas.pdf" },
    salgados: { objectName: "menus/salgados.pdf", fileName: "Salgados.pdf" },
    sucos: { objectName: "menus/sucos.pdf", fileName: "Sucos.pdf" },
    doces: { objectName: "menus/doces.pdf", fileName: "Doces.pdf" },
  };

  app.get("/api/menus/:category", (req, res) => {
    const menu = menus[req.params.category];
    if (!menu) {
      res.status(404).json({ message: "Cardápio não encontrado." });
      return;
    }

    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${menu.fileName}"`,
      "Cache-Control": "public, max-age=3600",
      "X-Content-Type-Options": "nosniff",
    });

    const fileStream = objectStorage.downloadAsStream(menu.objectName);
    fileStream.on("error", (error) => {
      console.error(`Failed to stream ${menu.objectName}:`, error);
      if (!res.headersSent) {
        res.status(502).json({ message: "Não foi possível abrir o cardápio." });
      } else {
        res.destroy(error);
      }
    });
    fileStream.pipe(res);
    res.on("close", () => {
      if (!res.writableEnded) fileStream.destroy();
    });
  });

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

  return httpServer;
}
