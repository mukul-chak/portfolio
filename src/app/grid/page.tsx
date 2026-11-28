import { headers } from "next/headers";
import Frame from "@/components/layout/Frame";
import Header from "@/components/layout/Header";
import WorkGrid from "@/components/sections/WorkGrid";

export default async function Grid() {
  const tz = (await headers()).get("x-vercel-ip-timezone") ?? undefined;
  return (
    <Frame>
      <Header tz={tz} settled />
      {/* The list page's outer rule, so the header's verticals carry on down. */}
      <div aria-hidden className="pointer-events-none fixed inset-x-0 bottom-0 top-0 z-[17]">
        <div className="mx-auto h-full max-w-frame px-5 sm:px-8 xl:px-0">
          <div className="h-full rule-x" />
        </div>
      </div>
      <WorkGrid />
    </Frame>
  );
}
