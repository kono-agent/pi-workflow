import { readFileSync } from "node:fs";
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

const contentDir = new URL("./content/", import.meta.url);

function loadContent(name: string): string {
	return readFileSync(new URL(name, contentDir), "utf8");
}

export default function (pi: ExtensionAPI): void {
	const spine = loadContent("spine.md");
	const designPrinciples = loadContent("design-principles.md");

	pi.on("before_agent_start", (event) => {
		event.systemPromptOptions.sections["workflow"] = spine;
		event.systemPromptOptions.sections["design-principles"] = designPrinciples;
	});
}
