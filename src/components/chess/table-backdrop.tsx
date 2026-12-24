import Image from "next/image";
import table from "../../../public/illustrations/partie/table_noyer_dessus.webp";

/**
 * Walnut table seen from above, covering its positioned parent (which must be `relative isolate`).
 * The picture stays on screen while the page scrolls; in portrait, the crop is centred on the
 * table's free zone (58 % of the width).
 */
export function TableBackdrop() {
  return (
    <div aria-hidden className="absolute inset-0 -z-10 overflow-clip">
      <div className="sticky top-0 h-lvh max-h-full">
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
