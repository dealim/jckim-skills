import { readFileSync, realpathSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import type { ExtensionAPI } from "@oh-my-pi/pi-coding-agent";

// Injects the jckim-using-harness skill body in front of the conversation of every
// main session. Subagent sessions are left alone.

const BOOTSTRAP_MARKER = "jckim-using-harness bootstrap";
// Only a message that opens with this header counts as an existing bootstrap. A plain
// `includes(marker)` check would also match a kept user or assistant message that merely
// quotes the marker, and the bootstrap would then silently stop being injected.
const BOOTSTRAP_HEADER = `<EXTREMELY_IMPORTANT>\n${BOOTSTRAP_MARKER}\n`;

// install.sh symlinks this file into ~/.omp/agent/extensions, so resolve the link
// to find the skills folder of the repository it lives in.
const extensionDir = dirname(realpathSync(fileURLToPath(import.meta.url)));
const bootstrapSkillPath = resolve(extensionDir, "../skills/jckim-using-harness/SKILL.md");

// Module state is shared by every session in the process; only the read-only cache lives here.
let cachedBootstrap: string | null | undefined;

export default function jckimHarnessExtension(pi: ExtensionAPI) {
	let injectBootstrap = true;

	pi.on("session_start", async () => {
		injectBootstrap = true;
	});

	pi.on("session_compact", async () => {
		injectBootstrap = true;
	});

	// Messages returned here reach the provider but are never written to session
	// history, so the bootstrap is re-inserted into every request.
	pi.on("context", async (event, ctx) => {
		if (ctx.agent.kind === "sub") return;
		if (!injectBootstrap) return;
		if (event.messages.some(messageContainsBootstrap)) return;

		const bootstrap = getBootstrapContent();
		if (!bootstrap) return;

		const bootstrapMessage = {
			role: "user" as const,
			content: [{ type: "text" as const, text: bootstrap }],
			timestamp: Date.now(),
		};

		const insertAt = firstNonCompactionSummaryIndex(event.messages);
		return {
			messages: [...event.messages.slice(0, insertAt), bootstrapMessage, ...event.messages.slice(insertAt)],
		};
	});
}

function getBootstrapContent(): string | null {
	if (cachedBootstrap !== undefined) return cachedBootstrap;
	try {
		const body = stripFrontmatter(readFileSync(bootstrapSkillPath, "utf8"));
		cachedBootstrap = `${BOOTSTRAP_HEADER}

The jckim-using-harness skill is included below and is already loaded for this session. Follow it now; do not read skill://jckim-using-harness again.

${body}
</EXTREMELY_IMPORTANT>`;
	} catch {
		cachedBootstrap = null;
	}
	return cachedBootstrap;
}

function stripFrontmatter(content: string): string {
	const match = content.match(/^---\n[\s\S]*?\n---\n([\s\S]*)$/);
	return (match ? match[1] : content).trim();
}

function messageContainsBootstrap(message: unknown): boolean {
	if (!message || typeof message !== "object" || !("content" in message)) return false;
	const { content } = message;
	if (typeof content === "string") return content.startsWith(BOOTSTRAP_HEADER);
	if (!Array.isArray(content)) return false;
	return content.some(
		(part: unknown) =>
			!!part &&
			typeof part === "object" &&
			"type" in part &&
			part.type === "text" &&
			"text" in part &&
			typeof part.text === "string" &&
			part.text.startsWith(BOOTSTRAP_HEADER),
	);
}

function firstNonCompactionSummaryIndex(messages: readonly { role?: unknown }[]): number {
	let index = 0;
	while (messages[index]?.role === "compactionSummary") index += 1;
	return index;
}
