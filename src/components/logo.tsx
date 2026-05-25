import Link from "next/link";

type LogoProps = {
  size?: number;
  compact?: boolean;
};

export function Logo({ size = 36, compact = false }: LogoProps) {
  return (
    <Link href="/" className="flex items-center gap-2.5 group">
      <div
        className="grid place-items-center rounded-md transition-transform group-hover:rotate-[-4deg]"
        style={{
          width: size,
          height: size,
          background: "linear-gradient(160deg,#EDB347 0%,#A97316 65%, #7a5410 100%)",
          boxShadow:
            "0 4px 18px rgba(237,179,71,0.18), inset 0 1px 0 rgba(255,255,255,.25)",
        }}
      >
        <span
          className="font-serif font-black text-black"
          style={{ fontSize: size * 0.58, lineHeight: 1, marginTop: -2 }}
        >
          K
        </span>
      </div>
      {!compact && (
        <div className="leading-none">
          <div
            className="font-serif font-bold text-white tracking-tight"
            style={{ fontSize: 15.5 }}
          >
            Kwetu Connect
          </div>
          <div
            className="text-[10px] tracking-[0.22em] uppercase mt-1"
            style={{ color: "rgba(237,179,71,0.85)" }}
          >
            Advertising
          </div>
        </div>
      )}
    </Link>
  );
}
