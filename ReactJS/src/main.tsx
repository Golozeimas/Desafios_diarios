import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Formatado from "./Formatacao/Formatado";
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Formatado/>
  </StrictMode>
);