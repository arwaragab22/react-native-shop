import ReviewStars from "@/components/productDetails/ReviewStars";
import type { Testimonial } from "@/components/testimonials/hooks/useTestimonials";
import AppImage from "@/components/ui/AppImage";
import { useTranslation } from "react-i18next";

type TestimonialCardProps = {
  testimonial: Testimonial;
};

function VerifiedBadge() {
  const { t } = useTranslation();

  return (
    <svg width="20" height="20" viewBox="0 0 20 20" role="img" aria-label={t("testimonials.verified")}>
      <circle cx="10" cy="10" r="10" fill="#01AB31" />
      <path
        d="M5.6 10.3 8.4 13.1 14.5 7"
        fill="none"
        stroke="#fff"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <article className="flex h-full flex-col rounded-[20px] border border-black/10 bg-white px-6 py-6 sm:px-8 sm:py-7">
      <ReviewStars rating={testimonial.rating} id={`testimonial-${testimonial.id}`} />
      <div className="mt-3 flex items-center gap-1.5 sm:mt-4">
        {testimonial.imageUrl ? (
          <AppImage
            src={testimonial.imageUrl}
            alt=""
            className="size-8 shrink-0 rounded-full object-cover"
          />
        ) : null}
        <p className="text-lg font-bold leading-none text-black sm:text-xl">{testimonial.name}</p>
        {testimonial.verified ? <VerifiedBadge /> : null}
      </div>
      <p className="mt-2 text-sm leading-[22px] text-black/60 sm:mt-3 sm:text-base">{testimonial.text}</p>
    </article>
  );
}
