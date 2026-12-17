import Link from "next/link";
import { LiveAmbianceBackdrop } from "@/components/home/ambiance-backdrop";
import { AmbiancePicker } from "@/components/home/ambiance-picker";
import { buttonVariants } from "@/components/ui/button";

export default function Home() {
  return (
    // Header (h-14 + 1px border) and scene fill exactly one dynamic viewport height.
    <main className="relative isolate flex h-[calc(100dvh-3.5rem-1px)] min-h-80 w-full flex-col items-center justify-end overflow-hidden p-4">
      <div className="absolute inset-0 -z-10">
        <LiveAmbianceBackdrop />
      </div>
      {/* Solid walnut panel: contrast does not depend on the illustration. Kept low, under the board. */}
      <div className="bg-noyer shadow-plateau flex w-full max-w-md flex-col items-center gap-3 rounded-lg border p-4 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">
          Progresse en réfléchissant
        </h1>
        <Link href="/jouer" className={buttonVariants({ size: "lg" })}>
          Nouvelle partie
        </Link>
        <AmbiancePicker />
      </div>
    </main>
  );
}
