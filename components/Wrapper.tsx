"use client";

import { useState } from "react";

const apps = [
    { slug: "a-game-of-a-game-of-thrones", name: "A Game Of A Game Of Thrones", url: process.env.NEXT_PUBLIC_A_GAME_OF_A_GAME_OF_THRONES_URL },
    { slug: "college-bowl-pool", name: "College Bowl Pool", url: process.env.NEXT_PUBLIC_COLLEGE_BOWL_POOL_URL },
];

export default function Wrapper({authorization, initialApp}: {authorization: React.ReactNode, initialApp?: string}) {
    const [selectedSlug, setSelectedSlug] = useState(
        apps.find((app) => app.slug === initialApp)?.slug ?? apps[0].slug
    );
    const selectedApp = apps.find((app) => app.slug === selectedSlug)!;

    function selectApp(slug: string) {
        setSelectedSlug(slug);
        window.history.replaceState(null, "", `/${slug}`);
    }

    return (
        <>
        <div className="header">
            <div className="body">
            <select value={selectedSlug} onChange={(e) => selectApp(e.target.value)}>
                {apps.map((app) => (
                    <option key={app.slug} value={app.slug}>{app.name}</option>
                ))}
            </select>
            </div>
            {authorization}
        </div>
        <iframe className="body" src={selectedApp.url}></iframe>
        </>
    );
}
