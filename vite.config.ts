// import react from '@vitejs/plugin-react'
// import { defineConfig } from 'vite'
// import tailwindcss from '@tailwindcss/vite'
// import flowbiteReact from "flowbite-react/plugin/vite";

// // https://vite.dev/config/
// export default defineConfig({
//   devtools: {
//     // Remove this `apply` property to enable devtools for build as well
//     apply: 'serve',
//   },
//   plugins: [react(), tailwindcss(), flowbiteReact(),],
// })

import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import flowbiteReact from "flowbite-react/plugin/vite";

const isGitHubActions = globalThis.process?.env?.GITHUB_ACTIONS === "true";

export default defineConfig({
  base: isGitHubActions ? "/Social-App/" : "/",
  devtools: {
    apply: "serve",
  },
  plugins: [react(), tailwindcss(), flowbiteReact()],
});
