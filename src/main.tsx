import { createRoot } from "react-dom/client";
import "./app.css";
import { App } from "./App";
import { demarrerMaj } from "./lib/maj";
createRoot(document.getElementById("racine")!).render(<App />);
demarrerMaj();
