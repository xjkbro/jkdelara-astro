/**
 * Client for jkdelara-api, the content API both jkdelara.com and
 * jsondelara.com read. This site is static, so it fetches at build time:
 * rebuild to pick up changes made in the CMS. API_URL includes the version.
 */
export const API_URL = (import.meta.env.PUBLIC_API_URL || "https://api.jkdelara.com/v1").replace(/\/+$/, "");

export interface Profile {
	name: string;
	headline: string;
	/** A sentence or two, for intros and meta descriptions */
	short_bio: string;
	location: string | null;
	photo: string | null;
	/** The newest ongoing job in experience; null between jobs */
	current_role: {
		title: string;
		organization: string;
		location: string | null;
		start: string;
	} | null;
	bio_html: string;
	bio_markdown: string;
}

// A failed request fails the build, so a broken API never ships an empty page:
// the site already deployed keeps serving until the next good build.
async function request<T>(path: string): Promise<T> {
	const res = await fetch(`${API_URL}${path}`);
	if (!res.ok) throw new Error(`API ${API_URL}${path}: ${res.status}`);
	return res.json();
}

export interface Experience {
	slug: string;
	title: string;
	organization: string;
	location: string | null;
	/** "YYYY-MM" or "YYYY" */
	start: string;
	/** null while ongoing */
	end: string | null;
	type: "work" | "internship" | "education";
	featured: boolean;
	summary: string;
	highlights: string[];
}

/** The short list for the home page, newest first. */
export function getFeaturedExperience(): Promise<Experience[]> {
	return request<Experience[]>("/experience?featured=true");
}

let profile: Promise<Profile> | undefined;

export function getProfile(): Promise<Profile> {
	profile ??= request<Profile>("/profile");
	return profile;
}

/** The profile as one line, for meta descriptions. */
export function describe(p: Profile): string {
	return p.location ? `${p.short_bio} Based in ${p.location}.` : p.short_bio;
}
