"use client";

import { useState } from "react";
import { AmbianceBackdrop } from "@/components/home/ambiance-backdrop";
import { Button } from "@/components/ui/button";
import { ambianceImage, type Moment } from "@/lib/ambiance";

/** Le fondu entre deux ambiances de l'écran d'accueil. */
export function AmbianceDemo() {
  const [moment, setMoment] = useState<Moment>("jour");
  return (
    <div className="flex flex-col items-start gap-3">
      <div className="relative aspect-video w-full overflow-hidden rounded-lg">
        <AmbianceBackdrop src={ambianceImage({ season: "automne", moment })} />
      </div>
      <Button
        variant="outline"
        onClick={() => setMoment(moment === "jour" ? "nuit" : "jour")}
      >
        Passer en {moment === "jour" ? "nuit" : "jour"}
      </Button>
    </div>
  );
}
