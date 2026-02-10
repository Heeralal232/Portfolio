
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import AllData from "./context/AllData";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <AllData>

    <BrowserRouter>
      <App />
    </BrowserRouter>
  
  </AllData>
);

