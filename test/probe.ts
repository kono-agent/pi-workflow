import { writeFileSync } from "node:fs";
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

const REPORT_PATH = "/tmp/pi-workflow-probe.json";

export default function (pi: ExtensionAPI): void {
	pi.on("before_agent_start", (event, ctx) => {
		const sections = event.systemPromptOptions.sections;
		const report = {
			workflowHasSpine: (sections["workflow"] ?? "").includes("## Workflow"),
			principlesLoaded: (sections["design-principles"] ?? "").includes("Design Principles"),
		};
		writeFileSync(REPORT_PATH, `${JSON.stringify(report, null, 2)}\n`);
		if (!report.workflowHasSpine || !report.principlesLoaded) {
			ctx.ui.notify(`pi-workflow probe: sections missing — ${JSON.stringify(report)}`, "error");
		}
	});
}
