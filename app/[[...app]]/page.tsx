import Authorization from "@/components/Authorization";
import Wrapper from "@/components/Wrapper";

export default async function Home({ params }: { params: Promise<{ app?: string[] }> }) {
  const { app } = await params;

  return (
    <div className="page">
      <Wrapper authorization={<Authorization />} initialApp={app?.[0]} />
    </div>
  );
}
