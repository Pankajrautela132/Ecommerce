// import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App.jsx";
import Routing from "./Routing.jsx";
import { CartProvider } from "./pages/CartContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <CartProvider>
        <App />
        <Routing />
      </CartProvider>
    </BrowserRouter>
  </StrictMode>
);
