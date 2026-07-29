import React from "react";
import { createRoot } from "react-dom/client";
import "../assets/index-o-XvMfpE.css";
import "../assets/formula-editor.css";
import "./app.css";
import App from "./App.jsx";

const root = document.getElementById("root");
if (!root) throw new Error("Missing root element");

createRoot(root).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
