/** Browser side of the ambiance setting: kept on this device, and on the account when signed in. */
import { parseAmbianceSetting, type AmbianceSetting } from "@/lib/ambiance";

export const STORAGE_KEY = "chessmate:ambiance";

const listeners = new Set<() => void>();
/* Used when the browser refuses storage: the choice then lasts until the page is closed. */
let memory: AmbianceSetting = "auto";

export function readAmbianceSetting(): AmbianceSetting {
  try {
    return parseAmbianceSetting(localStorage.getItem(STORAGE_KEY)) ?? memory;
  } catch {
    return memory;
  }
}

export function storeAmbianceSetting(setting: AmbianceSetting): void {
  memory = setting;
  try {
    localStorage.setItem(STORAGE_KEY, setting);
  } catch {
    // Storage blocked or full: `memory` keeps the choice.
  }
  listeners.forEach((listener) => listener());
}

/** Calls `onChange` when the setting changes, in this tab or another one. */
export function subscribeAmbianceSetting(onChange: () => void): () => void {
  listeners.add(onChange);
  window.addEventListener("storage", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** false only when an account should have been updated and was not. */
export async function saveAmbianceToAccount(
  setting: AmbianceSetting,
  fetchImpl: typeof fetch = fetch,
): Promise<boolean> {
  try {
    const response = await fetchImpl("/api/ambiance", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ambiance: setting }),
    });
    // 401: guest. 503: no database, so no accounts.
    return response.ok || response.status === 401 || response.status === 503;
  } catch {
    return false;
  }
}
