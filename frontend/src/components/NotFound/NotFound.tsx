import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/Button/Button";
import Container from "@/components/Container/Container";

export interface NotFoundProps {
  titleLead: string;
  titleAccent: string;
  text: string;
  button: string;
  href: string;
}

/** Shared message for a page that does not exist. */
export function NotFound({ titleLead, titleAccent, text, button, href }: NotFoundProps) {
  return (
    <Container as="section" size="md" className="py-24 text-center lg:py-40">
      <h1 className="text-title font-bold tracking-tight">
        {titleLead} <span className="text-brand-heading">{titleAccent}</span>
      </h1>
      <p className="mx-auto mt-5 max-w-xl text-balance text-description leading-relaxed text-body">{text}</p>
      <ButtonLink href={href} className="mt-8">
        {button} <ArrowRight size={17} aria-hidden />
      </ButtonLink>
    </Container>
  );
}

export default NotFound;
