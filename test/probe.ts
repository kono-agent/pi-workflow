import { writeFileSync } from "node:fs";
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

const REPORT_PATH = "/tmp/pi-workflow-probe.json";

export default function (pi: ExtensionAPI): void {
	pi.on("before_agent_start", (event, ctx) => {
		const sections = event.systemPromptOptions.sections;
		const principles = sections["design-principles"] ?? "";
		const principlesAt = principles.indexOf("# Design Principles");
		const commentsAt = principles.indexOf("## Comments");
		const seamsAt = principles.indexOf("## Seams");
		const report = {
			workflowHasSpine: (sections["workflow"] ?? "").includes("## Workflow"),
			principlesLoaded: principlesAt >= 0,
			commentsLoaded: commentsAt >= 0,
			// The requirement's distinctive phrase, not just its heading.
			commentsCarryRequirement: principles.includes("cannot infer from the code"),
			seamsLoaded: seamsAt >= 0,
			// The comment-requirement section sits between the principles and the seams.
			sectionsInOrder: principlesAt >= 0 && commentsAt > principlesAt && seamsAt > commentsAt,
			// The generalized comment rules were replaced, not appended to.
			commentRulesGone: !principles.includes("## Comment Rules"),
		};
		writeFileSync(REPORT_PATH, `${JSON.stringify(report, null, 2)}\n`);
		if (!Object.values(report).every(Boolean)) {
			ctx.ui.notify(`pi-workflow probe: sections missing — ${JSON.stringify(report)}`, "error");
		}
	});
}
