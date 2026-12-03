import { useEffect, useState, type ImgHTMLAttributes } from "react";

const PLACEHOLDER = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 140" fill="none">
    <rect width="160" height="140" fill="#F0F0F0"/>
    <g transform="translate(40 30)">
      <rect x="22" y="24" width="36" height="32" rx="4" stroke="#000" stroke-opacity="0.35" stroke-width="1.75"/>
      <circle cx="32" cy="35" r="3" fill="#000" fill-opacity="0.35"/>
      <path d="M26 50.5 34 42.5 40 48.5 44 44.5 54 51" stroke="#000" stroke-opacity="0.35" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
  </svg>`,
)}`;

export function isRenderableImageSrc(src: unknown): src is string {
  if (typeof src !== "string") return false;
  const value = src.trim();
  if (!value || /^(null|undefined|about:blank)$/i.test(value)) return false;
  if (value.startsWith("data:") && !value.startsWith("data:image/")) return false;
  if (/[\s<>]/.test(value)) return false;
  if (/^https?:\/?$/i.test(value)) return false;
  if (/^https?:\/\//i.test(value)) {
    try {
      return new URL(value).hostname.length > 0;
    } catch {
      return false;
    }
  }
  return true;
}

type AppImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  src?: string | null;
};

function AppImage({ src, alt = "", onError, ...props }: AppImageProps) {
  const resolved = isRenderableImageSrc(src) ? src.trim() : "";
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [resolved]);

  const showFallback = failed || !resolved;

  return (
    <img
      {...props}
      alt={alt}
      src={showFallback ? PLACEHOLDER : resolved}
      data-fallback={showFallback ? "true" : undefined}
      onError={(event) => {
        if (!showFallback) setFailed(true);
        onError?.(event);
      }}
    />
  );
}

export default AppImage;
