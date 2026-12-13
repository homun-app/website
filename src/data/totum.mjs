export const TOTUM_REPO = "https://github.com/homun-app/totum-daemon";

export const TOTUM_AGENTS = [
	{ name: "Claude Code", host: "MacBook Pro", status: "approval", glyph: "▲", action: "Run database migration on staging?", time: "now", cta: "Approve" },
	{ name: "Codex", host: "Build Server", status: "working", glyph: "●", action: "Running 48 integration tests", time: "1m", cta: null },
	{ name: "Gemini CLI", host: "Linux Box", status: "input", glyph: "○", action: "Keep legacy v1 endpoint or deprecate?", time: "2m", cta: "Reply" },
	{ name: "Homun", host: "Office Mac Mini", status: "approval", glyph: "▲", action: "Account Manager: send Acme renewal", time: "3m", cta: "Approve" },
	{ name: "Cursor", host: "MacBook Pro", status: "completed", glyph: "✓", action: "Refactored auth middleware", time: "9m", cta: null },
];

export const TOTUM_STATUS_GLYPHS = [
	{ id: "approval", label: "Approval", glyph: "▲", desc: "Action paused — needs your explicit OK", tone: "amber" },
	{ id: "error", label: "Error", glyph: "☒", desc: "Runtime or adapter failure reported", tone: "red" },
	{ id: "input", label: "Input", glyph: "○", desc: "Agent is waiting for a reply", tone: "blue" },
	{ id: "working", label: "Working", glyph: "●", desc: "Actively executing a task", tone: "green" },
	{ id: "completed", label: "Done", glyph: "✓", desc: "Finished cleanly", tone: "muted" },
	{ id: "paused", label: "Paused", glyph: "‖", desc: "Suspended by user or policy", tone: "muted" },
	{ id: "offline", label: "Offline", glyph: "◌", desc: "Host or adapter unreachable", tone: "dim" },
];

export const TOTUM_PILLARS = [
	{
		kicker: "Agent-Agnostic",
		title: "Every AI tool, one inbox",
		body: "Monitor Claude Code, Codex, Gemini CLI, Cursor, OpenCode, GitHub Copilot, and Homun together—no matter which computer they run on.",
	},
	{
		kicker: "Rust Daemon",
		title: "Per-account isolation by design",
		body: "totum-daemon runs unprivileged per OS user on macOS, Linux, and Windows, with an embedded redb journal, strict ACLs, and out-of-process adapters.",
	},
	{
		kicker: "Mobile & Foldable-First",
		title: "Built for Cover, Full, and Flex",
		body: "The Flutter Android/iOS client adapts from quick cover-screen triage swipes to full multi-pane timelines and file diffs.",
	},
	{
		kicker: "Zero-Trust Policy",
		title: "Never trust an agent's risk label",
		body: "The hub enforces effective risk classes locally. High-risk commands always require explicit confirmation and deduplicated receipts.",
	},
];

export const TOTUM_SHIPPED = [
	{ id: "D1–D3", title: "Per-account OS isolation & autostart", detail: "Strict owner/ACL verification across macOS, Linux, and Windows (CI-verified in TB-08), atomic config store, and exclusive state lock." },
	{ id: "D4 & D7", title: "Embedded redb journal & registry", detail: "Epoch-tracked event journal, snapshots, retention floors, and deterministic adapter lifecycle reconciliation." },
	{ id: "D5 & M3", title: "Local admin & controller channels", detail: "Peer-UID verified Unix sockets (macOS/Linux) and SID-protected named pipes (Windows) with watch, decide, and reply CLI." },
	{ id: "D8–D10", title: "Policy authz, cursors & redacted logs", detail: "Hierarchical grants, idempotent command dispatch, opaque stream cursors, and prompt-free diagnostic logs." },
	{ id: "D11–D13", title: "Hub identity, QR pairing & pinned TLS channel", detail: "A software hub key with an explicit reset, SPAKE2+ pairing from a QR code, and a resident mutual TLS 1.3 controller channel with a pinned certificate." },
	{ id: "M1–M7", title: "Claude Code adapter & live approvals", detail: "Normalized Claude Code sessions, approvals, input replies, and background runs supervised by the resident hub." },
];

export const TOTUM_NEXT = [
	{ phase: "Phase 4", title: "More Product Adapters", detail: "Codex, Gemini CLI, Cursor, and Homun on the same hub model, after Claude Code." },
	{ phase: "Phase 5–7", title: "Flutter App Distribution & Relay", detail: "The Android and iOS client on the pinned TLS channel, then an untrusted E2EE relay fallback." },
];
