type BrandLogoVariant = "full" | "compact" | "symbol";

interface BrandLogoProps {
  variant?: BrandLogoVariant;
  className?: string;
}

const LOGO_PATHS: Record<
  BrandLogoVariant,
  { light: string; dark: string; width: number; height: number; alt: string }
> = {
  full: {
    light: "/assets/logo/assinatura/hidrolab-preto.svg",
    dark: "/assets/logo/assinatura/hidrolab-branco.svg",
    width: 287,
    height: 78,
    alt: "HidroLab Dispositivos",
  },
  compact: {
    light: "/assets/logo/assinatura-sem-descritor/hidrolab-preto.svg",
    dark: "/assets/logo/assinatura-sem-descritor/hidrolab-branco.svg",
    width: 287,
    height: 78,
    alt: "HidroLab",
  },
  symbol: {
    light: "/assets/logo/simbolo/simbolo-preto.svg",
    dark: "/assets/logo/simbolo/simbolo-branco.svg",
    width: 40,
    height: 40,
    alt: "Símbolo HidroLab",
  },
};

export function BrandLogo({ variant = "compact", className = "h-7 w-auto" }: BrandLogoProps) {
  const asset = LOGO_PATHS[variant];

  return (
    <span className="inline-flex shrink-0 items-center">
      <img
        src={asset.light}
        alt={asset.alt}
        width={asset.width}
        height={asset.height}
        className={`block dark:hidden ${className}`}
      />
      <img
        src={asset.dark}
        alt={asset.alt}
        width={asset.width}
        height={asset.height}
        className={`hidden dark:block ${className}`}
      />
    </span>
  );
}
