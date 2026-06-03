import { renderToString } from "react-dom/server";
import App from "./App.jsx";

// Rendu statique de la page (single page, aucun état asynchrone)
export function render() {
  return renderToString(<App />);
}
