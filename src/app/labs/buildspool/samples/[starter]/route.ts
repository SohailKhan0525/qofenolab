import { buildSample, getStarter, starters } from "@/lib/buildspool/samples";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return starters.map(({ id }) => ({ starter: id }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ starter: string }> }) {
  const starter = getStarter((await params).starter);
  if (!starter) return new Response("Sample unavailable.", { status: 404 });
  return new Response(buildSample(starter, starter.brief), {
    headers: { "Content-Type": "text/html; charset=utf-8", "X-Content-Type-Options": "nosniff" },
  });
}
