"use client";

import { useEffect, useState } from "react";
import { useLanyardContext } from "@/components/LanyardProvider";
import ExternalLink from "@/components/ExternalLink";

function formatMs(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}

const STATUS_META = {
  online: { label: "Çevrimiçi", dotClass: "bg-status-online" },
  idle: { label: "Boşta", dotClass: "bg-status-idle" },
  dnd: { label: "Rahatsız etmeyin", dotClass: "bg-status-dnd" },
  offline: { label: "Çevrimdışı", dotClass: "bg-subtle/60" },
} as const;

export default function LivePresenceStrip() {
  const { data, loading } = useLanyardContext();
  const spotify = data?.listening_to_spotify ? data.spotify : null;

  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [failedAvatarUrl, setFailedAvatarUrl] = useState<string | null>(null);
  const [failedAlbumUrl, setFailedAlbumUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!spotify) return;
    setNowMs(Date.now());
    const timer = setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, [spotify]);

  const status = data?.discord_status ?? "offline";
  const statusInfo = STATUS_META[status];
  const isOnline = status !== "offline";

  const username = data?.discord_user?.username ?? "akyolm383";
  const displayName =
    data?.discord_user?.global_name || data?.discord_user?.username || "Ramazan";
  const avatarUrl = data?.discord_user?.avatar
    ? `https://cdn.discordapp.com/avatars/${data.discord_user.id}/${data.discord_user.avatar}.png?size=96`
    : null;
  const showAvatarImage = Boolean(avatarUrl && failedAvatarUrl !== avatarUrl);
  const showAlbumImage = Boolean(
    spotify?.album_art_url && failedAlbumUrl !== spotify.album_art_url
  );

  const activeActivity = data?.activities?.find(
    (a) => a.type !== 2 && a.type !== 4
  );
  const customStatus = data?.activities?.find((a) => a.type === 4);

  const discordSecondaryLine = activeActivity
    ? [activeActivity.name, activeActivity.details]
        .filter(Boolean)
        .join(" · ")
    : customStatus?.state
      ? customStatus.state
      : isOnline
        ? "Discord açık"
        : "Şu an çevrimdışı";

  const totalMs = spotify
    ? Math.max(1, spotify.timestamps.end - spotify.timestamps.start)
    : 0;
  const elapsedMs = spotify
    ? Math.min(totalMs, Math.max(0, nowMs - spotify.timestamps.start))
    : 0;
  const progressRatio = spotify ? Math.min(1, elapsedMs / totalMs) : 0;

  return (
    <section
      aria-label="Canlı durum"
      className="rounded-xl border border-line bg-surface"
    >
      <div className="grid grid-cols-1 divide-y divide-line md:grid-cols-2 md:divide-x md:divide-y-0">
        {/* Discord */}
        <div className="flex min-w-0 items-center gap-3.5 px-4 py-4 sm:px-5">
          {loading ? (
            <div
              className="flex w-full items-center gap-3.5"
              aria-busy="true"
              aria-label="Discord durumu yükleniyor"
            >
              <div className="size-10 shrink-0 rounded-full bg-line/70" />
              <div className="min-w-0 flex-1 space-y-2">
                <div className="h-3.5 w-28 rounded bg-line/70" />
                <div className="h-3 w-40 rounded bg-line/50" />
              </div>
            </div>
          ) : (
            <>
              <div className="relative shrink-0">
                {showAvatarImage && avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={avatarUrl}
                    alt={displayName}
                    width={40}
                    height={40}
                    onError={() => setFailedAvatarUrl(avatarUrl)}
                    className="size-10 rounded-full border border-line object-cover"
                  />
                ) : (
                  <div className="flex size-10 items-center justify-center rounded-full border border-line bg-bg font-mono text-xs font-medium text-fg">
                    RA
                  </div>
                )}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 bottom-0 size-2.5 rounded-full ring-2 ring-surface ${statusInfo.dotClass}`}
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="truncate text-sm font-medium text-fg">
                    Discord
                    <span className="ml-1.5 font-mono text-xs font-normal text-subtle">
                      @{username}
                    </span>
                  </p>
                  <span className="shrink-0 font-mono text-xs text-subtle">
                    {statusInfo.label}
                  </span>
                </div>

                <p className="mt-0.5 truncate text-xs text-muted">
                  {discordSecondaryLine}
                </p>
              </div>
            </>
          )}
        </div>

        {/* Spotify */}
        <div className="flex min-w-0 items-center gap-3.5 px-4 py-4 sm:px-5">
          {loading ? (
            <div
              className="flex w-full items-center gap-3.5"
              aria-busy="true"
              aria-label="Spotify durumu yükleniyor"
            >
              <div className="size-10 shrink-0 rounded-md bg-line/70" />
              <div className="min-w-0 flex-1 space-y-2">
                <div className="h-3.5 w-32 rounded bg-line/70" />
                <div className="h-3 w-44 rounded bg-line/50" />
              </div>
            </div>
          ) : spotify ? (
            <>
              {showAlbumImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={spotify.album_art_url}
                  alt={`${spotify.song} albüm kapağı`}
                  width={40}
                  height={40}
                  onError={() => setFailedAlbumUrl(spotify.album_art_url)}
                  className="size-10 shrink-0 rounded-md border border-line object-cover"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="flex size-10 shrink-0 items-center justify-center rounded-md border border-line bg-bg text-subtle"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="size-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9 18V5l12-2v13" />
                    <circle cx="6" cy="18" r="3" />
                    <circle cx="18" cy="16" r="3" />
                  </svg>
                </div>
              )}

              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <ExternalLink
                    href={`https://open.spotify.com/track/${spotify.track_id}`}
                    className="min-w-0 text-sm font-medium text-fg hover:text-accent"
                  >
                    <span className="block truncate">{spotify.song}</span>
                  </ExternalLink>

                  <span className="shrink-0 font-mono text-[11px] text-subtle tabular-nums">
                    {formatMs(elapsedMs)} / {formatMs(totalMs)}
                  </span>
                </div>

                <p className="mt-0.5 truncate text-xs text-muted">
                  {spotify.artist}
                </p>

                <div
                  aria-hidden="true"
                  className="mt-2 h-0.5 w-full overflow-hidden rounded-full bg-line"
                >
                  <div
                    className="h-full w-full origin-left bg-accent transition-transform duration-300 ease-out"
                    style={{ transform: `scaleX(${progressRatio})` }}
                  />
                </div>
              </div>
            </>
          ) : (
            <>
              <div
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-md border border-line bg-bg text-subtle"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 18V5l12-2v13" />
                  <circle cx="6" cy="18" r="3" />
                  <circle cx="18" cy="16" r="3" />
                </svg>
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-sm font-medium text-fg">Spotify</p>
                  <span className="shrink-0 font-mono text-xs text-subtle">
                    Çalmıyor
                  </span>
                </div>
                <p className="mt-0.5 truncate text-xs text-muted">
                  Şu an aktif bir parça yok
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
