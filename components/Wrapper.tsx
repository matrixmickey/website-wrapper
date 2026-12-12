"use client";

import { useEffect, useState } from "react";
import { apps, isAppSlug, LAST_APP_COOKIE } from "@/lib/apps";

export default function Wrapper({authorization, initialApp}: {authorization: React.ReactNode, initialApp?: string}) {
    const [selectedSlug, setSelectedSlug] = useState(
        isAppSlug(initialApp) ? initialApp : apps[0].slug
    );
    const selectedApp = apps.find((app) => app.slug === selectedSlug)!;

    useEffect(() => {
        document.cookie = `${LAST_APP_COOKIE}=${selectedSlug}; path=/; max-age=31536000; samesite=lax; secure`;
    }, [selectedSlug]);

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
