export interface StoredMessage {
  id: string;
  sender: "jaybee" | "user";
  text: string;
  fileName?: string;
}

export interface StoredWorkspace {
  fileName: string;
  messages: StoredMessage[];
  completed: boolean;
}

const WORKSPACE_STORAGE_KEY = "advocatepro-workspace";

export function getSavedWorkspace(): StoredWorkspace | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(WORKSPACE_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as StoredWorkspace;
  } catch {
    return null;
  }
}

export function saveWorkspace(data: StoredWorkspace): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(WORKSPACE_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore storage errors
  }
}
