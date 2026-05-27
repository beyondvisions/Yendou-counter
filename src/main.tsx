import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

const container = document.getElementById("root");
if (!container) {
  throw new Error(
    "Root element not found. Make sure index.html has <div id='root'>."
  );
}

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>
);
