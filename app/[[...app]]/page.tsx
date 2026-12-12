import Authorization from "@/components/Authorization";
import Wrapper from "@/components/Wrapper";
import { isAppSlug, LAST_APP_COOKIE } from "@/lib/apps";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function Home({ params }: { params: Promise<{ app?: string[] }> }) {
  const { app } = await params;

  // Bare "/" (e.g. returning from Auth0 logout): reopen the app the user was last viewing.
  if (!app?.[0]) {
    const lastApp = (await cookies()).get(LAST_APP_COOKIE)?.value;
    if (isAppSlug(lastApp)) {
      redirect(`/${lastApp}`);
    }
  }

  return (
    <div className="page">
      <Wrapper authorization={<Authorization />} initialApp={app?.[0]} />
    </div>
  );
}
