export const paths = {
	home: {
		path: "/",
		getHref: () => "/",
	},
	register: {
		path: "/register",
		getHref: (redirectTo?: string | null | undefined) =>
			`/register${redirectTo ? `?redirectTo=${encodeURIComponent(redirectTo)}` : ""}`,
	},
	login: {
		path: "/login",
		getHref: (redirectTo?: string | null | undefined) =>
			`/login${redirectTo ? `?redirectTo=${encodeURIComponent(redirectTo)}` : ""}`,
	},
	dashboard: {
		path: "/dashboard",
		getHref: () => "/dashboard",
	},
	routines: {
		path: "/routines",
		getHref: () => "/routines",
	},
	exercises: {
		path: "/exercises",
		getHref: () => "/exercises",
	},
	profile: {
		path: "/profile",
		getHref: () => "/profile",
	},
} as const;
