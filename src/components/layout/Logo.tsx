import { SITE_NAME } from "@/seo";

export function Logo({
  size = 40,
  wordmark = true,
  className = "",
}: {
  size?: number;
  wordmark?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <img
        src="/logo.png"
        alt=""
        width={size}
        height={size}
        className="rounded-full ring-1 ring-white/20"
        style={{ width: size, height: size }}
      />
      {wordmark && (
        <span className="leading-none">
          <span className="block font-display text-[1.05rem] tracking-[0.02em]">{SITE_NAME}</span>
          <span className="mt-1 block text-[0.58rem] font-semibold uppercase tracking-[0.3em] opacity-60">
            SRC
          </span>
        </span>
      )}
    </span>
  );
}
