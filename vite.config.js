import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());

  if (env.VITE_ENVTYPE === "test") {
    console.log("테스트url 버전 !!!!");
  }

  return {
    plugins: [react()],
    base: "/conference",
    build: {
      // copyPublicDir: false,
      outDir: "conference"
    },
    define: {
      "process.env": {
        VITE_ENVTYPE: env.VITE_ENVTYPE,
        VITE_BASEURL: env.VITE_BASEURL
      }
    }
  };
});
