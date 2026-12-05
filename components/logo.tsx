import Image from "next/image";

export function Logo({ size = 48 }: { size?: number }) {
  return (
    <span className="inline-flex items-center bg-[#DAF0E7] p-2 ring-2 ring-[#1B5E3F]/25 shadow-[0_0_20px_rgba(27,94,63,0.35)]">
      <Image
        src="/digiepages-logo.svg"
        alt="DigiePages"
        width={112}
        height={80}
        priority
        className="w-auto"
        style={{ height: size }}
      />
    </span>
  );
}
