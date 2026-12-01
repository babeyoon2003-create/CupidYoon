import { Suspense } from "react";
import GiftClientView from "@/components/gift/GiftClientView";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function GiftContent({ params }: PageProps) {
  const { slug } = await params;
  return <GiftClientView slug={slug} />;
}

export default function GiftPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex flex-col items-center justify-center p-4 linen-table text-[#1A110E]">
          <div className="w-12 h-12 rounded-full border-4 border-[#7A1E2E] border-t-transparent animate-spin mb-4" />
          <p className="text-sm text-[#5C4938] font-medium">
            မေတ္တာစာလွှာလေးကို ဖွင့်လှစ်နေပါသည်... ✨
          </p>
        </div>
      }
    >
      <GiftContent params={params} />
    </Suspense>
  );
}
