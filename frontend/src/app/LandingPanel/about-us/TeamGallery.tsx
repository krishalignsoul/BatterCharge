import { ASSETS } from "@/constants/assets";
import TeamLanyardRail, { type LanyardMember } from "./TeamLanyardRail";
import { TEAM_GALLERY_DATA as data, TEAM_MEMBERS } from "@/content/LandingPanel/About/teamGallery";
import { siteConfig } from "@/config/landingpanel/site.config";

// The portrait sheet contains four columns and three rows.
const members: LanyardMember[] = TEAM_MEMBERS.map(([name, role, portrait]) => ({
  id: name.toLowerCase().replaceAll(" ", "-"),
  name,
  role,
  team: siteConfig.name,
  image: ASSETS.images.teamPortraits,
  imageSize: "400% 300%",
  imagePosition: `${((portrait % 4) / 3) * 100}% ${Math.floor(portrait / 4) * 50}%`,
}));

export function TeamGallery() {
  return (
    <section aria-labelledby="team-title" className="border-y border-line py-16 text-center lg:py-24">
      <header className="mx-auto max-w-4xl px-4">
        <h2 id="team-title" className="text-balance text-3xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          {data.titleLead} <span className="text-brand-heading sm:block">{data.titleAccent}</span>
        </h2>
        <p className="mx-auto mt-5 max-w-3xl text-balance leading-relaxed text-body sm:text-xl sm:leading-relaxed">
          {data.subtitle}
        </p>
      </header>
      <TeamLanyardRail
        items={members}
        className="mt-8"
        caption={data.caption}
        autoplay
      />
      <p className="px-4 text-sm text-muted">{data.note}</p>
    </section>
  );
}
