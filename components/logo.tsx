import Image from "next/image";

export function Logo() {
  return (
    <span className="logo-oval">
      <Image
        src="/digiepages-logo.svg"
        alt="DigiePages"
        width={68}
        height={68}
        loading="eager"
        className="logo-oval-art"
      />
    </span>
  );
}
