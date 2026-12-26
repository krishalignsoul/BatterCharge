import React from "react";
import Image from "next/image";
import Link from "next/link";
import Container, { type ContainerSize } from "@/components/Container/Container";
import type { FooterColumn } from "@/lib/landing.types";
import { cn } from "@/lib/utils";

export interface FooterSignup {
  heading: string;
  text: string;
  placeholder: string;
  button: string;
}

export interface FooterSocialLink {
  label: string;
  name: string;
  href?: string;
}

export interface FooterScene {
  road: string;
  car: string;
}

export interface FooterProps extends React.HTMLAttributes<HTMLElement> {
  signup: FooterSignup;
  groups: readonly FooterColumn[];
  copyright: string;
  legalLinks: FooterColumn["links"];
  socialLinks: readonly FooterSocialLink[];
  wordmark: string;
  /** Shows a car driving along a road below the wordmark. */
  scene?: FooterScene;
  containerSize?: ContainerSize;
}

/** Both images come from one video, so they line up. Sizes and positions are in globals.css. */
function DriveScene({ road, car }: FooterScene) {
  const carImage = (
    <Image src={car} alt="" width={920} height={330} sizes="(min-width: 44rem) 48vw, 21rem" />
  );

  return (
    <div aria-hidden="true" className="bc-drive">
      <div className="bc-drive-stage">
        <Image
          src={road}
          alt=""
          width={1920}
          height={680}
          sizes="(min-width: 44rem) 100vw, 44rem"
          className="bc-drive-road"
        />
        <div className="bc-drive-car">
          {carImage}
          <span className="bc-drive-wheel" data-wheel="back">{carImage}</span>
          <span className="bc-drive-wheel" data-wheel="front">{carImage}</span>
        </div>
      </div>
    </div>
  );
}

/** Shared site footer with signup, link columns, and social links. */
export function Footer({
  signup,
  groups,
  copyright,
  legalLinks,
  socialLinks,
  wordmark,
  scene,
  containerSize,
  className,
  ...props
}: FooterProps) {
  return (
    <footer
      className={cn(
        "relative z-10 overflow-hidden border-t border-line bg-transparent pt-16 text-foreground",
        scene && "bc-drive-footer lg:flex lg:flex-col",
        className
      )}
      {...props}
    >
      <Container size={containerSize} className="relative z-10">
        <div className="grid gap-12 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="max-w-sm text-h3 font-semibold tracking-tight text-foreground">
              {signup.heading}
            </h2>
            <p className="mt-3 text-caption text-body/80">
              {signup.text}
            </p>

            <form className="mt-6 flex max-w-md items-center rounded-full bg-line/70 p-1.5 pl-5">
              <input
                type="email"
                placeholder={signup.placeholder}
                aria-label={signup.placeholder}
                className="w-full bg-transparent text-copy text-foreground placeholder:text-body/70 focus:outline-none"
              />
              <button
                type="button"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-foreground py-2 pl-4 pr-2 text-caption font-semibold text-background transition-colors hover:bg-body"
              >
                <span>{signup.button}</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-background text-foreground">
                  →
                </span>
              </button>
            </form>
          </div>

          <div className="grid grid-cols-3 gap-8 lg:col-span-7">
            {groups.map((column) => (
              <div key={column.title}>
                <p className="text-small font-semibold tracking-wider text-body/65">
                  {column.title}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-caption font-medium text-body transition-colors hover:text-brand-ink"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-foreground/10 py-6 text-small font-medium text-body/70">
          <p>{copyright}</p>

          <div className="flex items-center gap-6">
            {legalLinks.map((link) => (
              <Link key={link.label} href={link.href} className="transition-colors hover:text-foreground">
                {link.label}
              </Link>
            ))}
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-2">
            {socialLinks.map((social) => social.href && (
              <a
                key={social.name}
                href={social.href}
                aria-label={social.name}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-small font-bold text-foreground"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </Container>

      <div className="bc-drive-wordmark p-4 sm:p-8 lg:p-12">
        <svg
          aria-hidden="true"
          viewBox="314 46 1510 204"
          className="pointer-events-none block w-full select-none overflow-hidden opacity-[0.045] brightness-0"
        >
          <image href={wordmark} width="1833" height="252" />
        </svg>
      </div>

      {scene && <DriveScene {...scene} />}
    </footer>
  );
}

export default Footer;
