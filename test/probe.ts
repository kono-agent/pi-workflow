import { writeFileSync } from "node:fs";
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

const REPORT_PATH = "/tmp/pi-workflow-probe.json";

export default function (pi: ExtensionAPI): void {
	pi.on("before_agent_start", (event, ctx) => {
		const sections = event.systemPromptOptions.sections;
		const principles = sections["design-principles"] ?? "";
		// Strict h1: a substring check would also match "# Design Principles"
		// inside "## Design Principles" (offset 1).
		const principlesLoaded = principles.startsWith("# Design Principles");
		// The first principle marker pins the eight principles between the h1
		// and the Seam Discipline section.
		const firstPrincipleAt = principles.indexOf("## Experience First");
		const commentsAt = principles.indexOf("## Comment Discipline");
		const seamsAt = principles.indexOf("## Seam Discipline");
		const report = {
			workflowHasSpine: (sections["workflow"] ?? "").includes("## Workflow"),
			principlesLoaded,
			commentsLoaded: commentsAt >= 0,
			// The requirement's distinctive phrase, not just its heading.
			commentsCarryRequirement: principles.includes("cannot infer from the code"),
			seamsLoaded: seamsAt >= 0,
			// The eight principles sit between the h1 and Seam Discipline;
			// Seam Discipline sits before Comment Discipline.
			sectionsInOrder:
				principlesLoaded &&
				firstPrincipleAt > 0 &&
				firstPrincipleAt < seamsAt &&
				seamsAt < commentsAt,
			// The generalized comment rules were replaced, not appended to.
			commentRulesGone: !principles.includes("## Comment Rules"),
		};
		writeFileSync(REPORT_PATH, `${JSON.stringify(report, null, 2)}\n`);
		if (!Object.values(report).every(Boolean)) {
			ctx.ui.notify(`pi-workflow probe: sections missing — ${JSON.stringify(report)}`, "error");
		}
	});
}
