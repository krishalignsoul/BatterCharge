import type { ComponentPropsWithoutRef } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps =
  | ComponentPropsWithoutRef<typeof Link>
  | (ComponentPropsWithoutRef<"button"> & { href?: never });

export function Button(props: ButtonProps) {
  const className = cn("bc-button", props.className);

  if (props.href !== undefined) {
    return <Link {...props} className={className} />;
  }

  return <button type="button" {...props} className={className} />;
}
