import CommonFooter from "@/components/Footer/Footer";
import { footerNavigationConfig } from "@/config/landingpanel/navigation.config";
import { siteConfig } from "@/config/landingpanel/site.config";
import { ASSETS } from "@/constants/assets";
import { LANDING_ROUTES } from "@/constants/routes";
import { footerContent, FOOTER_DATA } from "@/content/LandingPanel/footer";

export default function Footer() {
  return (
    <CommonFooter
      id="cta"
      signup={{
        heading: FOOTER_DATA.ctaHeading,
        text: FOOTER_DATA.ctaSubtext,
        placeholder: FOOTER_DATA.inputPlaceholder,
        button: FOOTER_DATA.ctaButton,
      }}
      groups={footerNavigationConfig}
      copyright={siteConfig.copyright}
      legalLinks={[
        { label: footerContent.privacy, href: LANDING_ROUTES.cta },
        { label: footerContent.terms, href: LANDING_ROUTES.cta },
      ]}
      socialLinks={footerContent.socials}
      wordmark={ASSETS.images.footerWordmark}
      scene={{
        road: ASSETS.images.footerRoad,
        car: ASSETS.images.footerCar,
      }}
    />
  );
}
