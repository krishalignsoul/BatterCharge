import Testimonials from "@/components/Testimonials/Testimonials";
import { clientFeedback } from "@/content/LandingPanel/Home/clientFeedback";

export default function ReviewsSection() {
  return <Testimonials id="reviews" {...clientFeedback} />;
}
