import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import TestimonialCard from "@/components/testimonials/TestimonialCard";
import { useTestimonials } from "@/components/testimonials/hooks/useTestimonials";

function Testimonials() {
  const { t, i18n } = useTranslation();
  const { data, error, isPending } = useTestimonials();
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section className="overflow-hidden pb-16" aria-labelledby="testimonials-heading">
      <div className="mx-auto flex w-full max-w-[1240px] items-center justify-between gap-4 px-4 xl:px-0">
        <h2
          id="testimonials-heading"
          className="font-display text-[32px] font-bold uppercase leading-none text-black sm:text-5xl"
        >
          {t("testimonials.title")}
        </h2>
        <div className="flex shrink-0 items-center gap-4">
          <button
            type="button"
            aria-label={t("testimonials.prev")}
            onClick={() => swiperRef.current?.slidePrev()}
            className="text-black transition-opacity hover:opacity-60"
          >
            <ChevronLeft aria-hidden className="size-6 rtl:rotate-180" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            aria-label={t("testimonials.next")}
            onClick={() => swiperRef.current?.slideNext()}
            className="text-black transition-opacity hover:opacity-60"
          >
            <ChevronRight aria-hidden className="size-6 rtl:rotate-180" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {isPending ? (
        <p className="mx-auto mt-10 w-full max-w-[1240px] px-4 text-base text-black/60 xl:px-0">
          {t("testimonials.loading")}
        </p>
      ) : null}

      {error ? (
        <p className="mx-auto mt-10 w-full max-w-[1240px] px-4 text-base text-red-600 xl:px-0">
          {t("testimonials.error")}
        </p>
      ) : null}

      {data && data.length > 0 ? (
        <Swiper
          key={i18n.dir()}
          dir={i18n.dir()}
          className="mt-8 !ps-4 !pe-4 sm:mt-10 xl:!ps-[calc((100%-1240px)/2)]"
          slidesPerView="auto"
          spaceBetween={20}
          speed={500}
          grabCursor
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
        >
          {data.map((testimonial) => (
            <SwiperSlide key={testimonial.id} className="!h-auto !w-[280px] sm:!w-[340px] lg:!w-[400px]">
              <TestimonialCard testimonial={testimonial} />
            </SwiperSlide>
          ))}
        </Swiper>
      ) : null}
    </section>
  );
}

export default Testimonials;
