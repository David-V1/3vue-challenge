import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@/styles/tokens/primitives.css";
import "@/styles/tokens/semantics.css";
import "@/styles/global.css";
import { App } from "./App.tsx";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<App />
	</StrictMode>
);
