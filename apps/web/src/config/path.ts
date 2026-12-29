export const paths = {
	home: {
		path: "/",
		getHref: () => "/",
	},
	auth: {
		register: {
			path: "/register",
			getHref: (redirectTo?: string | null | undefined) =>
				`/register${redirectTo ? `?redirectTo=${encodeURIComponent(redirectTo)}` : ""}`,
		},
		signIn: {
			path: "/auth/signin",
			getHref: (redirectTo?: string | null | undefined) =>
				`/auth/signin${redirectTo ? `?redirectTo=${encodeURIComponent(redirectTo)}` : ""}`,
		},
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
