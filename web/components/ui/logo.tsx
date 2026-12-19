import Image from "next/image";

export function Logo({ tone = "dark" }: { tone?: "dark" | "white" }) {
  return (
    <Image
      alt="Aetheris"
      src={`/studio/logo-${tone}.webp`}
      className="wordmark"
      width={1250}
      height={252}
      unoptimized
      loading={tone === "dark" ? "eager" : "lazy"}
    />
  );
}
