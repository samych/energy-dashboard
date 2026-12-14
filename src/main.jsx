import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App.jsx";

// Typography and application styles
import "./design-system/eprs-fonts.css";
import "./App.css";

// Application entry point
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
