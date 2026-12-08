import { connectSecure } from "./ftp-connect.js";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function deploy() {
  let client;
  let remoteDir = process.env.FTP_REMOTE_DIR || "public_html";

  const localDistPath = resolve(__dirname, "dist");
  if (!fs.existsSync(localDistPath)) {
    console.error("❌ Error: 'dist' folder not found. Please run 'npm run build' first.");
    process.exit(1);
  }

  try {
    console.log("🔌 Connecting to FTP server over FTPS (certificate verified)...");
    client = await connectSecure({ verbose: true });

    console.log("✅ Connected successfully!");

    // Navigate to remote directory
    console.log(`📂 Navigating to remote directory: ${remoteDir}...`);
    await client.ensureDir(remoteDir);

    console.log("🚀 Starting upload of the 'dist' folder...");
    
    // Upload files from local 'dist' to current remote directory
    // basic-ftp's uploadFromDir will overwrite existing files which is what we want for updates
    await client.uploadFromDir(localDistPath);

    console.log("✨ Deployment completed successfully! Your website is updated.");
  } catch (err) {
    console.error("❌ Deployment failed:", err);
    process.exit(1);
  } finally {
    client?.close();
  }
}

deploy();
