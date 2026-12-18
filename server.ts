import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import fs from "fs";
import archiver from "archiver";
import { exec } from "child_process";
import { promisify } from "util";

const execPromise = promisify(exec);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // API Route to download the SOURCE code
  app.get("/api/download-source", (req, res) => {
    console.log("Source ZIP request received");
    const folderName = "Poodle_Ride_Adventure";
    
    res.set({
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="${folderName}_Source.zip"`,
      "Cache-Control": "no-cache"
    });

    const archive = archiver('zip', {
      zlib: { level: 9 } // Sets the compression level.
    });

    archive.on('error', (err) => {
      console.error("Source Zip error:", err);
      if (!res.headersSent) {
        res.status(500).send(`Failed to generate source zip: ${err.message}`);
      }
    });

    archive.pipe(res);

    const rootDir = process.cwd();
    const items = fs.readdirSync(rootDir);
    
    items.forEach(item => {
      const fullPath = path.join(rootDir, item);
      const stats = fs.statSync(fullPath);
      
      // Exclude build artifacts, dependencies, and environment files
      if (['node_modules', 'dist', '.git', '.env', '.env.local', '.DS_Store', 'npm-debug.log'].includes(item)) {
        return;
      }
      
      if (stats.isDirectory()) {
        archive.directory(fullPath, `${folderName}/${item}`);
      } else {
        archive.file(fullPath, { name: `${folderName}/${item}` });
      }
    });

    archive.finalize();
  });

  // API Route to BUILD and download the PRODUCTION version
  app.get("/api/download-production", async (req, res) => {
    console.log("Production ZIP request received");
    try {
      const folderName = "Poodle_Ride_Adventure";
      const buildFolderName = "Poodle_Ride_Adventure_Build";
      const buildPath = path.join(process.cwd(), buildFolderName);

      // 1. Clean build folder if it exists to ensure no stale/corrupted files
      if (fs.existsSync(buildPath)) {
        console.log(`Cleaning existing ${buildFolderName} folder...`);
        fs.rmSync(buildPath, { recursive: true, force: true });
      }

      // 2. Run production build
      console.log("Starting production build...");
      await execPromise("npx vite build --mode production");
      console.log("Build completed successfully");
      
      // 2.5 Generate Source ZIP and place it in the build folder for static hosting
      console.log("Generating Source ZIP for static hosting...");
      const sourceZipPath = path.join(buildPath, `${folderName}_Source.zip`);
      const sourceArchive = archiver('zip', { zlib: { level: 9 } });
      const sourceOutput = fs.createWriteStream(sourceZipPath);
      
      const sourceZipFinished = new Promise((resolve, reject) => {
        sourceOutput.on('close', () => resolve(undefined));
        sourceOutput.on('error', reject);
        sourceArchive.on('error', reject);
      });

      sourceArchive.pipe(sourceOutput);
      
      const rootDir = process.cwd();
      const items = fs.readdirSync(rootDir);
      items.forEach(item => {
        const fullPath = path.join(rootDir, item);
        const stats = fs.statSync(fullPath);
        // Exclude node_modules, build folders, and the current build output folder
        if (['node_modules', 'dist', '.git', '.env', '.env.local', '.DS_Store', 'npm-debug.log', buildFolderName].includes(item)) {
          return;
        }
        if (stats.isDirectory()) {
          sourceArchive.directory(fullPath, item);
        } else {
          sourceArchive.file(fullPath, { name: item });
        }
      });
      
      await sourceArchive.finalize();
      await sourceZipFinished;
      console.log("Source ZIP generated in build folder");
      
      if (!fs.existsSync(buildPath)) {
        console.error(`${buildFolderName} folder missing after build!`);
        throw new Error(`Build failed: ${buildFolderName} folder not found`);
      }

      // 3. Generate ZIP via streaming
      res.set({
        "Content-Type": "application/zip",
        "Content-Disposition": `attachment; filename="${folderName}_Production.zip"`,
        "Cache-Control": "no-cache"
      });

      const archive = archiver('zip', {
        zlib: { level: 9 }
      });

      const zipFinished = new Promise((resolve, reject) => {
        res.on('finish', resolve);
        res.on('error', reject);
        archive.on('error', reject);
      });

      archive.pipe(res);

      // Add contents of build folder directly into the folderName subfolder in ZIP
      archive.directory(buildPath, folderName);

      // 4. Add README.md if it exists
      const readmePath = path.join(process.cwd(), 'README.md');
      if (fs.existsSync(readmePath)) {
        archive.file(readmePath, { name: `${folderName}/README.md` });
      }

      await archive.finalize();
      await zipFinished;
      console.log("Production ZIP sent successfully");
    } catch (error) {
      console.error("Production Build/Zip error:", error);
      if (!res.headersSent) {
        res.status(500).send(`Failed to generate production build: ${error instanceof Error ? error.message : String(error)}`);
      }
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const buildPath = path.join(process.cwd(), 'Poodle_Ride_Adventure_Build');
    app.use(express.static(buildPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(buildPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
