import type { ButtonSize, ButtonVariant } from "@/components/Button/Button";
import type { CardRadius, CardSize, CardVariant } from "@/components/Card/Card";
import type { ContainerGutter, ContainerSize } from "@/components/Container/Container";

interface ThemeConfig {
  defaultButtonVariant: ButtonVariant;
  defaultButtonSize: ButtonSize;
  defaultCardVariant: CardVariant;
  defaultCardSize: CardSize;
  defaultCardRadius: CardRadius;
  defaultContainerSize: ContainerSize;
  defaultContainerGutter: ContainerGutter;
}

/** Used when a page does not pass its own variant or size. Each option is styled in its component file. */
export const themeConfig: ThemeConfig = {
  defaultButtonVariant: "primary",
  defaultButtonSize: "md",
  defaultCardVariant: "white",
  defaultCardSize: "none",
  defaultCardRadius: "lg",
  defaultContainerSize: "xl",
  defaultContainerGutter: "md",
};

export const mapTheme = {
  markerBorder: "--color-surface",
  markerFill: "--color-foreground",
  selectedMarkerFill: "--color-brand",
} as const;
