import { readFileSync } from "node:fs";
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

const contentDir = new URL("./content/", import.meta.url);

function loadContent(name: string): string {
	return readFileSync(new URL(name, contentDir), "utf8");
}

export default function (pi: ExtensionAPI): void {
	const spine = loadContent("spine.md");
	// The design-principles section is three pieces under one section key:
	// the principles body, then comment rules and seams rules, each under
	// its own level-2 heading (the heading lives in its content file).
	const designPrinciples = ["design-principles.md", "comment-rules.md", "seams.md"]
		.map((name) => loadContent(name).trimEnd())
		.join("\n\n");

	pi.on("before_agent_start", (event) => {
		event.systemPromptOptions.sections["workflow"] = spine;
		event.systemPromptOptions.sections["design-principles"] = designPrinciples;
	});
}
