import React from "react";
import { createRoot } from "react-dom/client";
import "./styles/base.css";
import "./styles/buttons.css";
import "./styles/model-viewer.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
