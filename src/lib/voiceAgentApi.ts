export interface VoiceAgentSessionResponse {
  sessionId: string;
  replyText?: string;
  audioUrl?: string;
  wsUrl?: string;
}

export interface VoiceAgentTurnResponse {
  replyText: string;
  audioUrl?: string;
  shouldEnd?: boolean;
}

const getVoiceAgentBaseUrl = (): string =>
  (process.env.NEXT_PUBLIC_VOICE_AGENT_API_URL ?? "").trim().replace(/\/+$/, "");

const getAuthHeaders = (): Record<string, string> => {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  const apiKey = (process.env.NEXT_PUBLIC_VOICE_AGENT_API_KEY ?? "").trim();
  if (apiKey) {
    headers["Authorization"] = `Bearer ${apiKey}`;
  }
  return headers;
};

export function isVoiceAgentConfigured(): boolean {
  return getVoiceAgentBaseUrl().length > 0;
}

const getStoredPreferences = (): Record<string, string> => {
  if (typeof window === "undefined") return {};
  const prefs: Record<string, string> = {};
  try {
    const lang = window.localStorage.getItem("advocatepro-language");
    const audioLang = window.localStorage.getItem("advocatepro-audio-language");
    if (lang) prefs.language = lang;
    if (audioLang) prefs.audioLanguage = audioLang;
    const rawLoc = window.localStorage.getItem("advocatepro-location");
    if (rawLoc) {
      const parsed = JSON.parse(rawLoc) as {
        status?: string;
        lat?: number;
        lng?: number;
      };
      if (parsed.status === "granted" && parsed.lat != null && parsed.lng != null) {
        prefs.latitude = String(parsed.lat);
        prefs.longitude = String(parsed.lng);
      }
    }
  } catch {
    // ignore storage errors
  }
  return prefs;
};

/**
 * Starts a remote voice-agent session when NEXT_PUBLIC_VOICE_AGENT_API_URL is configured.
 * Returns null if no external voice-agent URL is set yet so the caller can use the built-in flow.
 */
export async function startVoiceAgentSession(payload: {
  source: string;
  metadata?: Record<string, string>;
}): Promise<VoiceAgentSessionResponse | null> {
  const baseUrl = getVoiceAgentBaseUrl();
  if (!baseUrl) return null;

  const mergedPayload = {
    ...payload,
    metadata: {
      ...getStoredPreferences(),
      ...(payload.metadata ?? {}),
    },
  };

  const res = await fetch(`${baseUrl}/session`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(mergedPayload),
  });

  if (!res.ok) {
    throw new Error(`Voice agent session failed (${res.status})`);
  }

  return (await res.json()) as VoiceAgentSessionResponse;
}

/**
 * Sends a user voice transcript to the connected voice-agent endpoint and returns its reply + audio.
 */
export async function sendVoiceAgentMessage(payload: {
  sessionId: string;
  transcript: string;
}): Promise<VoiceAgentTurnResponse | null> {
  const baseUrl = getVoiceAgentBaseUrl();
  if (!baseUrl) return null;

  const res = await fetch(`${baseUrl}/message`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(`Voice agent message failed (${res.status})`);
  }

  return (await res.json()) as VoiceAgentTurnResponse;
}

/**
 * Ends an active remote voice-agent session cleanly.
 */
export async function endVoiceAgentSession(sessionId: string): Promise<void> {
  const baseUrl = getVoiceAgentBaseUrl();
  if (!baseUrl || !sessionId) return;

  await fetch(`${baseUrl}/session/end`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify({ sessionId }),
  }).catch(() => {});
}
