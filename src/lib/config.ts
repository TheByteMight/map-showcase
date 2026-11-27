/**
 * Project-wide configuration loaded from PUBLIC_* environment variables
 * (see .env.example) with safe fallback defaults for local development.
 */
export const PROJECT_NAME = import.meta.env.PUBLIC_PROJECT_NAME || "Campus Map";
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
