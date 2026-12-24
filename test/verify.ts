// Setup: if the gitignored node_modules/@earendil-works/pi-coding-agent symlink is missing: mkdir -p node_modules/@earendil-works && ln -s /opt/node/lib/node_modules/@earendil-works/pi-coding-agent node_modules/@earendil-works/pi-coding-agent
import { existsSync, readFileSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import {
	createAgentSession,
	DefaultResourceLoader,
	getAgentDir,
	SessionManager,
} from "@earendil-works/pi-coding-agent";

const REPORT_PATH = "/tmp/pi-workflow-probe.json";

// Resolved from this script's location so the run does not depend on the
// process cwd.
const repoRoot = fileURLToPath(new URL("..", import.meta.url));
const extensionPaths = [
	fileURLToPath(new URL("../index.ts", import.meta.url)),
	fileURLToPath(new URL("./probe.ts", import.meta.url)),
];

// A stale report from an earlier run must not pass the assertions.
rmSync(REPORT_PATH, { force: true });

const resourceLoader = new DefaultResourceLoader({
	cwd: repoRoot,
	agentDir: getAgentDir(),
	additionalExtensionPaths: extensionPaths,
});
await resourceLoader.reload();

const { session } = await createAgentSession({
	resourceLoader,
	sessionManager: SessionManager.inMemory(),
});

try {
	// The probe writes its report in before_agent_start, which fires before
	// the model request; a provider failure after that point does not change
	// what the probe observed.
	await session.prompt("noop");
} catch (error) {
	// The report file's presence is the evidence the probe ran; only claim
	// "after the probe ran" when it is there to prove it.
	if (existsSync(REPORT_PATH)) {
		console.error("[verify] prompt failed after the probe ran:", error);
	} else {
		console.error("[verify] prompt failed — probe report missing:", error);
	}
} finally {
	session.dispose();
}

if (!existsSync(REPORT_PATH)) {
	console.error(`[verify] FAIL: ${REPORT_PATH} missing — before_agent_start never fired`);
	process.exit(1);
}

const report: {
	workflowHasSpine: boolean;
	principlesLoaded: boolean;
	commentsLoaded: boolean;
	commentsCarryRequirement: boolean;
	seamsLoaded: boolean;
	sectionsInOrder: boolean;
	commentRulesGone: boolean;
} = JSON.parse(readFileSync(REPORT_PATH, "utf8"));

const failures = Object.entries(report)
	.filter(([, value]) => value !== true)
	.map(([key]) => key);

if (failures.length > 0) {
	console.error(`[verify] FAIL: ${failures.join(", ")} — report: ${JSON.stringify(report)}`);
	process.exit(1);
}

console.log(
	"[verify] PASS:",
	Object.entries(report)
		.map(([key]) => `${key}=true`)
		.join(", "),
);
