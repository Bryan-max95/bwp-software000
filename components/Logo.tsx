import Image from "next/image";

export function Logo({ iconSize = 40 }: { iconSize?: number }) {
  return <Image src="/assets/brand/bwp-wordmark.webp" alt="BWP Software" width={420} height={174}
    priority style={{ height: iconSize + 6, width: "auto" }} />;
}
