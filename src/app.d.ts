// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}

	interface ImportMetaEnv {
		readonly PUBLIC_PROJECT_NAME?: string;
		readonly PUBLIC_TEAM_NAME?: string;
		readonly PUBLIC_REPO_URL?: string;
		readonly PUBLIC_ANALOG_URL?: string;
		readonly PUBLIC_TEAMLEAD_EMAIL?: string;
		readonly PUBLIC_TEAM_MEMBERS?: string;
		readonly PUBLIC_SITE_URL?: string;
		readonly PUBLIC_CLARITY_ID?: string;
	}
}

export {};
