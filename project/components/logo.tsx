import Image from 'next/image';

export const LOGO_URL = 'https://i.postimg.cc/DyXtfw9v/logo1111.png';

type LogoProps = {
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
};

export function Logo({ width = 48, height = 48, className = '', priority = false }: LogoProps) {
  return (
    <Image
      src={LOGO_URL}
      alt="Amorino Cafe & Restaurant logo"
      width={width}
      height={height}
      className={className}
      priority={priority}
      unoptimized
    />
  );
}
