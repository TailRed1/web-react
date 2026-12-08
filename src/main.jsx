import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";

import { ThemeProvider } from "./context/ThemeContext.jsx";

import "./styles/tw.css";
import "./styles/main.scss";

import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <BrowserRouter>
            <ThemeProvider initial="light">
                <App />
            </ThemeProvider>
        </BrowserRouter>
    </StrictMode>
);