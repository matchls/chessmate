"use client";

import { CheckIcon } from "lucide-react";
import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { AMBIANCE_VARIANTS, type AmbianceSetting } from "@/lib/ambiance";
import {
  readAmbianceSetting,
  saveAmbianceToAccount,
  storeAmbianceSetting,
  subscribeAmbianceSetting,
} from "@/lib/ambiance-setting";

const serverSetting = (): AmbianceSetting => "auto";

/** « Ambiance » setting: automatic, or one fixed variant chosen from its thumbnail. */
export function AmbiancePicker() {
  const setting = useSyncExternalStore(
    subscribeAmbianceSetting,
    readAmbianceSetting,
    serverSetting,
  );
  const [failed, setFailed] = useState(false);

  async function choose(next: AmbianceSetting) {
    storeAmbianceSetting(next);
    setFailed(false);
    setFailed(!(await saveAmbianceToAccount(next)));
  }

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        Ambiance
      </DialogTrigger>
      <DialogContent className="max-h-[85dvh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Ambiance</DialogTitle>
          <DialogDescription>
            « Automatique » suit la saison et le moment de la journée.
          </DialogDescription>
        </DialogHeader>
        <Button
          variant={setting === "auto" ? "default" : "outline"}
          aria-pressed={setting === "auto"}
          onClick={() => choose("auto")}
        >
          Automatique
        </Button>
        {failed && (
          <p role="alert" className="text-destructive">
            Choix non enregistré sur ton compte : il sera perdu au prochain
            chargement de la page. Réessaie plus tard.
          </p>
        )}
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {AMBIANCE_VARIANTS.map(({ id, label, image }) => (
            <li key={id}>
              <button
                type="button"
                aria-pressed={setting === id}
                onClick={() => choose(id)}
                className="focus-visible:ring-ring aria-pressed:ring-primary flex w-full flex-col gap-1 rounded-lg p-1 text-left outline-none focus-visible:ring-3 aria-pressed:font-semibold aria-pressed:ring-2"
              >
                <span className="relative block aspect-video w-full overflow-hidden rounded-md">
                  <Image
                    src={image}
                    alt="" // the label below names the variant
                    fill
                    sizes="(min-width: 640px) 210px, 45vw"
                    className="object-cover"
                  />
                  {setting === id && (
                    <span className="bg-noyer text-or absolute top-1 right-1 rounded-full p-1">
                      <CheckIcon aria-hidden className="size-4" />
                    </span>
                  )}
                </span>
                <span className="text-xs">{label}</span>
              </button>
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  );
}
