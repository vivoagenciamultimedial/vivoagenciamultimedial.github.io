import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import VivoParallaxPrototype from "./VivoParallaxPrototype.jsx";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <VivoParallaxPrototype />
  </React.StrictMode>
);
