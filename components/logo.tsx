import Image from "next/image";

export function Logo() {
  return (
    <span className="logo-oval">
      <Image
        src="/digiepages-logo.svg"
        alt="DigiePages"
        width={40}
        height={40}
        priority
        className="logo-oval-art"
      />
    </span>
  );
}
