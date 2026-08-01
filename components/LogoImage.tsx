"use client";

import Image from "next/image";

type Props = {
  className?: string;
  width?: number;
  height?: number;
  fill?: boolean;
  style?: React.CSSProperties;
};

export default function LogoImage({ className, width = 40, height = 40, fill, style }: Props) {
  return (
    <div className="relative" style={{ width: fill ? "100%" : width, height: fill ? "100%" : height }}>
      <Image
        src="/logo.png"
        alt="RicoDeli Café"
        fill={fill}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        className={className ?? "object-contain"}
        style={style}
        onError={(e) => {
          (e.currentTarget as HTMLImageElement).style.display = "none";
        }}
      />
    </div>
  );
}
