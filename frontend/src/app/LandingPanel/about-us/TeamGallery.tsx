import TeamLanyardRail, { type LanyardMember } from "./TeamLanyardRail";
import Container from "@/components/Container/Container";
import { TEAM_GALLERY_DATA as data, TEAM_MEMBERS } from "@/content/LandingPanel/About/teamGallery";
import { siteConfig } from "@/config/landingpanel/site.config";

const members: LanyardMember[] = TEAM_MEMBERS.map((member) => ({
  ...member,
  id: member.name.toLowerCase().replaceAll(" ", "-"),
  team: siteConfig.name,
}));

export default function TeamGallery() {
  return (
    <section aria-labelledby="team-title" className="border-y border-line py-16 text-center lg:py-24">
      <Container as="header" size="sm">
        <h2 id="team-title" className="text-balance text-h1 lg:text-title font-bold tracking-tight">
          {data.titleLead} <span className="text-brand-heading sm:block">{data.titleAccent}</span>
        </h2>
        <p className="mx-auto mt-5 max-w-3xl text-balance leading-relaxed text-body text-description sm:text-h5 sm:leading-relaxed">
          {data.subtitle}
        </p>
      </Container>
      <TeamLanyardRail
        items={members}
        className="mt-8"
        caption={data.caption}
        autoplay
      />
    </section>
  );
}
