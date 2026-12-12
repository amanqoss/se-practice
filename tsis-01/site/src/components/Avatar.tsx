"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The owner's photo (public/img/avatar.png). If the file is missing or broken,
 * the initials "YA" are shown instead of a broken-image icon.
 */
export default function Avatar({ alt }: { alt: string }) {
  const [failed, setFailed] = useState(false);
  const img = useRef<HTMLImageElement>(null);

  // The image may have failed before React attached onError (static HTML loads first).
  useEffect(() => {
    const el = img.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <div className={failed ? "avatar no-photo" : "avatar"}>
      {!failed && (
        // a plain img element, not next/image: the static export has no image optimiser
        <img
          ref={img}
          src="/img/avatar.png"
          width={220}
          height={220}
          className="avatar-img"
          alt={alt}
          onError={() => setFailed(true)}
        />
      )}
      <span className="avatar-fallback" aria-hidden="true">
        YA
      </span>
    </div>
  );
}
