import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import fs from "fs";

// Programmatic file copy for generated assets
try {
  const srcPath = "C:/Users/Bhavya Desai/.gemini/antigravity/brain/d8eb7b03-2fc5-4727-81e2-122d25d0e5de/mbbs_who_we_are_1779340689997.png";
  const destPath = path.resolve(__dirname, "./src/assets/mbbs-who-we-are.png");
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
    console.log("Successfully copied generated mbbs-who-we-are image to project assets.");
  }

  const visionSrcPath = "C:/Users/Bhavya Desai/.gemini/antigravity/brain/d8eb7b03-2fc5-4727-81e2-122d25d0e5de/about_vision_mission_1779342093744.png";
  const visionDestPath = path.resolve(__dirname, "./src/assets/about-vision-mission.png");
  if (fs.existsSync(visionSrcPath)) {
    fs.copyFileSync(visionSrcPath, visionDestPath);
    console.log("Successfully copied generated about-vision-mission image to project assets.");
  }
} catch (e) {
  console.error("Error copying file:", e);
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "0.0.0.0",
    port: 5172,
    hmr: { overlay: false },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
