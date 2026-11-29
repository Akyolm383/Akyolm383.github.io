"use client";

import { useEffect, useState } from "react";

export interface LanyardActivity {
  id: string;
  name: string;
  type: number;
  state?: string;
  details?: string;
  timestamps?: {
    start?: number;
    end?: number;
  };
  assets?: {
    large_image?: string;
    large_text?: string;
    small_image?: string;
    small_text?: string;
  };
}

export interface LanyardSpotify {
  track_id: string;
  song: string;
  artist: string;
  album: string;
  album_art_url: string;
  timestamps: {
    start: number;
    end: number;
  };
}

export interface LanyardData {
  discord_status: "online" | "idle" | "dnd" | "offline";
  discord_user: {
    id: string;
    username: string;
    avatar: string | null;
    discriminator: string;
    global_name?: string | null;
  };
  activities: LanyardActivity[];
  listening_to_spotify: boolean;
  spotify: LanyardSpotify | null;
  active_on_discord_desktop?: boolean;
  active_on_discord_mobile?: boolean;
  active_on_discord_web?: boolean;
}

export interface LanyardState {
  data: LanyardData | null;
  loading: boolean;
}

/**
 * Tekil Lanyard REST + WebSocket bağlantısı yönetir.
 * Uygulama kökündeki LanyardProvider içinden bir kez çağrılır.
 */
export function useLanyardConnection(userId: string | undefined): LanyardState {
  const [data, setData] = useState<LanyardData | null>(null);
  const [loading, setLoading] = useState(Boolean(userId));

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    let isMounted = true;
    let ws: WebSocket | null = null;
    let heartbeatTimer: ReturnType<typeof setInterval> | null = null;
    let reconnectTimer: ReturnType<typeof setTimeout> | null = null;
    const abortController = new AbortController();

    fetch(`https://api.lanyard.rest/v1/users/${userId}`, {
      signal: abortController.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!isMounted) return;
        if (json?.success && json?.data) {
          setData(json.data);
        }
        setLoading(false);
      })
      .catch(() => {
        if (isMounted) setLoading(false);
      });

    const connectWS = () => {
      if (!isMounted) return;
      try {
        const socket = new WebSocket("wss://api.lanyard.rest/socket");
        ws = socket;

        socket.onmessage = (event) => {
          if (!isMounted) return;
          try {
            const msg = JSON.parse(event.data);
            if (msg.op === 1 && msg.d?.heartbeat_interval) {
              if (heartbeatTimer) clearInterval(heartbeatTimer);
              heartbeatTimer = setInterval(() => {
                if (socket.readyState === WebSocket.OPEN) {
                  socket.send(JSON.stringify({ op: 3 }));
                }
              }, msg.d.heartbeat_interval);

              socket.send(
                JSON.stringify({
                  op: 2,
                  d: { subscribe_to_id: userId },
                })
              );
            } else if (
              (msg.t === "INIT_STATE" || msg.t === "PRESENCE_UPDATE") &&
              msg.d
            ) {
              setData(msg.d);
              setLoading(false);
            }
          } catch {
            // Geçersiz soket yükünü yoksay
          }
        };

        socket.onerror = () => {
          socket.close();
        };

        socket.onclose = () => {
          if (heartbeatTimer) {
            clearInterval(heartbeatTimer);
            heartbeatTimer = null;
          }
          if (isMounted) {
            reconnectTimer = setTimeout(connectWS, 5000);
          }
        };
      } catch {
        // WebSocket desteklenmiyorsa sessizce REST verisiyle devam et
      }
    };

    connectWS();

    return () => {
      isMounted = false;
      abortController.abort();
      if (heartbeatTimer) clearInterval(heartbeatTimer);
      if (reconnectTimer) clearTimeout(reconnectTimer);
      if (ws) ws.close();
    };
  }, [userId]);

  return { data, loading };
}
