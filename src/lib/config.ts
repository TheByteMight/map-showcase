/**
 * Project-wide configuration loaded from PUBLIC_* environment variables
 * (see .env.example) with safe fallback defaults for local development.
 */
export const PROJECT_NAME = import.meta.env.PUBLIC_PROJECT_NAME || "Campus Map";
export const CLARITY_ID = import.meta.env.PUBLIC_CLARITY_ID || "";
export const TEAM_NAME = import.meta.env.PUBLIC_TEAM_NAME || "ByteMight";
export const LICENSE_NAME = "MIT License";

export const SITE_URL =
	import.meta.env.PUBLIC_SITE_URL || "https://campus-map.bytemight.dev";

export const REPO_URL =
	import.meta.env.PUBLIC_REPO_URL ||
	"https://github.com/the-byte-might/campus-map";

export const ANALOG_URL =
	import.meta.env.PUBLIC_ANALOG_URL || "https://example.com/previous-project";

export const TEAMLEAD_EMAIL =
	import.meta.env.PUBLIC_TEAMLEAD_EMAIL || "teamlead@bytemight.dev";

export type Member = {
	handle: string;
	role: string;
};

const DEFAULT_TEAM: Member[] = [
	{ handle: "team-lead", role: "Team Lead" },
	{ handle: "backend-dev-1", role: "Backend Developer" },
	{ handle: "backend-dev-2", role: "Backend Developer" },
	{ handle: "frontend-dev", role: "Frontend Developer" },
];

function parseTeamMembers(raw?: string): Member[] {
	if (!raw?.trim()) return DEFAULT_TEAM;

	const parsed = raw
		.split(",")
		.map((entry) => entry.trim())
		.filter(Boolean)
		.map((entry) => {
			const sep = entry.indexOf(":");
			const rawHandle = sep === -1 ? entry : entry.slice(0, sep);
			const rawRole = sep === -1 ? "" : entry.slice(sep + 1);
			return {
				handle: rawHandle.trim().replace(/^@+/, ""),
				role: rawRole.trim() || "Contributor",
			};
		})
		.filter((member) => member.handle.length > 0);

	return parsed.length > 0 ? parsed : DEFAULT_TEAM;
}

export const TEAM: Member[] = parseTeamMembers(
	import.meta.env.PUBLIC_TEAM_MEMBERS,
);
