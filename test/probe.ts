import { writeFileSync } from "node:fs";
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

const REPORT_PATH = "/tmp/pi-workflow-probe.json";

export default function (pi: ExtensionAPI): void {
	pi.on("before_agent_start", (event, ctx) => {
		const sections = event.systemPromptOptions.sections;
		const principles = sections["design-principles"] ?? "";
		const report = {
			workflowHasSpine: (sections["workflow"] ?? "").includes("## Workflow"),
			principlesLoaded: principles.includes("Design Principles"),
			// Each of the three pieces must contribute a marker line; heading
			// text doubles as the content file's title.
			commentRulesLoaded: principles.includes("## Comment Rules"),
			seamsLoaded: principles.includes("## Seams"),
		};
		writeFileSync(REPORT_PATH, `${JSON.stringify(report, null, 2)}\n`);
		if (!Object.values(report).every(Boolean)) {
			ctx.ui.notify(`pi-workflow probe: sections missing — ${JSON.stringify(report)}`, "error");
		}
	});
}
