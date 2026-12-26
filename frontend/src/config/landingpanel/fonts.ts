import type { CSSProperties } from "react";
import { Aldrich, Orbitron } from "next/font/google";

export const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

export const aldrich = Aldrich({
  variable: "--font-aldrich",
  weight: "400",
  subsets: ["latin"],
});

export type FontSize =
  | "2xs" | "xs" | "sm" | "md" | "lg" | "xl"
  | "2xl" | "3xl" | "4xl" | "5xl" | "6xl" | "7xl";

export interface FontConfig {
  defaultFontFamily: string;
  defaultTitleFont: string;
  defaultHeadingFont: string;
  defaultSubheadingFont: string;
  defaultDescriptionFont: string;
  defaultButtonFont: string;
  defaultBodyFont: string;
  defaultHeroSize: FontSize;
  defaultTabletHeroSize: FontSize;
  defaultMobileHeroSize: FontSize;
  defaultTitleSize: FontSize;
  defaultTabletTitleSize: FontSize;
  defaultMobileTitleSize: FontSize;
  defaultHeading1Size: FontSize;
  defaultMobileHeading1Size: FontSize;
  defaultHeading2Size: FontSize;
  defaultMobileHeading2Size: FontSize;
  defaultHeading3Size: FontSize;
  defaultMobileHeading3Size: FontSize;
  defaultHeading4Size: FontSize;
  defaultMobileHeading4Size: FontSize;
  defaultHeading5Size: FontSize;
  defaultHeading6Size: FontSize;
  defaultDescriptionSize: FontSize;
  defaultMobileDescriptionSize: FontSize;
  defaultParagraphSize: FontSize;
  defaultMobileParagraphSize: FontSize;
  defaultButtonSize: FontSize;
  defaultMobileButtonSize: FontSize;
  defaultTextSize: FontSize;
  defaultCaptionSize: FontSize;
  defaultSmallSize: FontSize;
  defaultNavbarTextSize: FontSize;
  defaultNavbarBrandSize: FontSize;
  defaultNavbarButtonSize: FontSize;
}

const baseFont = '"Outfit Variable", system-ui, sans-serif';

/** Each size selects the matching --text-* value in globals.css. */
export const fontConfig: FontConfig = {
  defaultFontFamily: baseFont,
  defaultTitleFont: `var(--font-orbitron), ${baseFont}`, // h1
  defaultHeadingFont: `var(--font-aldrich), ${baseFont}`, // h2
  defaultSubheadingFont: baseFont, // h3 to h6
  defaultDescriptionFont: baseFont,
  defaultButtonFont: baseFont,
  defaultBodyFont: baseFont,
  defaultHeroSize: "7xl", // About Us title
  defaultTabletHeroSize: "6xl",
  defaultMobileHeroSize: "5xl",
  defaultTitleSize: "6xl", // page titles
  defaultTabletTitleSize: "5xl",
  defaultMobileTitleSize: "4xl",
  defaultHeading1Size: "5xl", // large section headings
  defaultMobileHeading1Size: "3xl",
  defaultHeading2Size: "4xl", // section headings
  defaultMobileHeading2Size: "3xl",
  defaultHeading3Size: "3xl", // small headings
  defaultMobileHeading3Size: "2xl",
  defaultHeading4Size: "2xl", // large card titles
  defaultMobileHeading4Size: "xl",
  defaultHeading5Size: "xl", // card titles
  defaultHeading6Size: "lg", // small card titles and questions
  defaultDescriptionSize: "lg", // text below a title
  defaultMobileDescriptionSize: "md",
  defaultParagraphSize: "md", // text below a section heading
  defaultMobileParagraphSize: "sm",
  defaultButtonSize: "sm",
  defaultMobileButtonSize: "xs",
  defaultTextSize: "sm",
  defaultCaptionSize: "xs",
  defaultSmallSize: "2xs",
  defaultNavbarTextSize: "md",
  defaultNavbarBrandSize: "xl",
  defaultNavbarButtonSize: "sm",
};

/** The font size and its matching line height. */
const sizeVars = (role: string, size: FontSize) => ({
  [`--font-size-${role}`]: `var(--text-${size})`,
  [`--line-height-${role}`]: `var(--text-${size}--line-height)`,
});

export const fontCssVars = {
  "--font-sans-main": fontConfig.defaultFontFamily,
  "--font-title": fontConfig.defaultTitleFont,
  "--font-heading": fontConfig.defaultHeadingFont,
  "--font-subheading": fontConfig.defaultSubheadingFont,
  "--font-description": fontConfig.defaultDescriptionFont,
  "--font-button": fontConfig.defaultButtonFont,
  "--font-body": fontConfig.defaultBodyFont,
  ...sizeVars("hero", fontConfig.defaultHeroSize),
  ...sizeVars("tablet-hero", fontConfig.defaultTabletHeroSize),
  ...sizeVars("mobile-hero", fontConfig.defaultMobileHeroSize),
  ...sizeVars("title", fontConfig.defaultTitleSize),
  ...sizeVars("tablet-title", fontConfig.defaultTabletTitleSize),
  ...sizeVars("mobile-title", fontConfig.defaultMobileTitleSize),
  ...sizeVars("h1", fontConfig.defaultHeading1Size),
  ...sizeVars("mobile-h1", fontConfig.defaultMobileHeading1Size),
  ...sizeVars("h2", fontConfig.defaultHeading2Size),
  ...sizeVars("mobile-h2", fontConfig.defaultMobileHeading2Size),
  ...sizeVars("h3", fontConfig.defaultHeading3Size),
  ...sizeVars("mobile-h3", fontConfig.defaultMobileHeading3Size),
  ...sizeVars("h4", fontConfig.defaultHeading4Size),
  ...sizeVars("mobile-h4", fontConfig.defaultMobileHeading4Size),
  ...sizeVars("h5", fontConfig.defaultHeading5Size),
  ...sizeVars("h6", fontConfig.defaultHeading6Size),
  ...sizeVars("description", fontConfig.defaultDescriptionSize),
  ...sizeVars("mobile-description", fontConfig.defaultMobileDescriptionSize),
  ...sizeVars("paragraph", fontConfig.defaultParagraphSize),
  ...sizeVars("mobile-paragraph", fontConfig.defaultMobileParagraphSize),
  ...sizeVars("button", fontConfig.defaultButtonSize),
  ...sizeVars("mobile-button", fontConfig.defaultMobileButtonSize),
  ...sizeVars("text", fontConfig.defaultTextSize),
  ...sizeVars("caption", fontConfig.defaultCaptionSize),
  ...sizeVars("small", fontConfig.defaultSmallSize),
  ...sizeVars("navbar-text", fontConfig.defaultNavbarTextSize),
  ...sizeVars("navbar-brand", fontConfig.defaultNavbarBrandSize),
  ...sizeVars("navbar-button", fontConfig.defaultNavbarButtonSize),
} as CSSProperties;
