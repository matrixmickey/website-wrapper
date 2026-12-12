export const apps = [
    { slug: "a-game-of-a-game-of-thrones", name: "A Game Of A Game Of Thrones", url: process.env.NEXT_PUBLIC_A_GAME_OF_A_GAME_OF_THRONES_URL },
    { slug: "college-bowl-pool", name: "College Bowl Pool", url: process.env.NEXT_PUBLIC_COLLEGE_BOWL_POOL_URL },
];

/** Remembers the last app a user viewed so "/" (e.g. after logout) reopens it. */
export const LAST_APP_COOKIE = "lastApp";

export const isAppSlug = (slug: string | undefined): slug is string => apps.some((app) => app.slug === slug);
