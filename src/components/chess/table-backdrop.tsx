import Image from "next/image";
import { cn } from "@/lib/utils";
import table from "../../../public/illustrations/partie/table_noyer_dessus.webp";

/**
 * Walnut table seen from above, covering its positioned parent (which must be `relative isolate`).
 * By default the picture is cropped to the parent and stays on screen while the page scrolls; in
 * portrait, the crop is centred on the table's free zone (58 % of the width).
 *
 * With `whole`, wide screens show the entire square table (side `--table-side`, set by the parent),
 * centred, and extend the wood on both sides with a blurred close-up of the same picture.
 */
export function TableBackdrop({ whole = false }: { whole?: boolean }) {
  return (
    <div aria-hidden className="absolute inset-0 -z-10 overflow-clip">
      {whole && (
        <div className="wide:block absolute inset-0 hidden">
          <Image
            src={table}
            alt="" // decorative
            fill
            sizes="25vw" // blurred: a small file is enough
            // Zoomed on the free zone, so no second candle or teacup shows on the sides.
            className="origin-[58%_50%] scale-200 object-cover blur-md brightness-60"
          />
        </div>
      )}
      <div
        className={cn(
          "sticky top-0 h-lvh max-h-full",
          // Scrolls with the page: the board must stay on its place on the table.
          whole &&
            "wide:absolute wide:left-1/2 wide:size-(--table-side) wide:max-h-none wide:-translate-x-1/2 wide:mask-x-from-90%",
        )}
      >
        <Image
          src={table}
          alt="" // decorative
          fill
          // Square picture with "cover": as wide as the longest side of the screen.
          sizes="(orientation: portrait) 100vh, 100vw"
          loading="eager"
          className="object-cover object-[58%_center]"
        />
      </div>
    </div>
  );
}
