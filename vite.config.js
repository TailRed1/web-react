import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    plugins: [
        react(),
        tailwindcss(),
    ],

    server: {
        proxy: {
            "/echo": {
                target: "https://postman-echo.com",
                changeOrigin: true,
                secure: true,

                rewrite: (path) =>
                    path.replace(
                        /^\/echo/,
                        ""
                    ),
            },
        },
    },
});