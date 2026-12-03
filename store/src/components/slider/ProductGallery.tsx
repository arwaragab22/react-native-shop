import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import AppImage from "@/components/ui/AppImage";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Thumbs } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/thumbs";

type ProductGalleryProps = {
  images: string[];
  name: string;
};

function useVerticalThumbs() {
  const query = "(min-width: 768px)";
  const [vertical, setVertical] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(query).matches : false,
  );

  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setVertical(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return vertical;
}

function ProductGallery({ images, name }: ProductGalleryProps) {
  const { t } = useTranslation();
  const vertical = useVerticalThumbs();
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
  const thumbSwiper = thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null;

  if (images.length === 0) {
    return (
      <div className="aspect-[444/530] w-full overflow-hidden rounded-[20px] bg-[#F0EEED]" aria-hidden>
        <AppImage alt="" className="h-full w-full object-cover" />
      </div>
    );
  }

  return (
    <div className="grid w-full min-w-0 grid-cols-1 gap-3 md:grid-cols-[152px_minmax(0,444px)] md:gap-3.5">
      <Swiper
        key={vertical ? "thumbs-vertical" : "thumbs-horizontal"}
        onSwiper={setThumbsSwiper}
        direction={vertical ? "vertical" : "horizontal"}
        spaceBetween={14}
        slidesPerView={vertical ? 3 : Math.min(4, images.length)}
        freeMode
        watchSlidesProgress
        modules={[FreeMode, Thumbs]}
        className="order-2 h-[92px] w-full min-w-0 max-w-full overflow-hidden md:order-1 md:h-[530px]"
      >
        {images.map((src, index) => (
          <SwiperSlide key={`${src}-${index}`} className="cursor-pointer">
            <AppImage
              src={src}
              alt={`${name} ${t("product.thumbnail")} ${index + 1}`}
              className="h-full w-full rounded-[20px] border-2 border-transparent bg-[#F0EEED] object-cover [.swiper-slide-thumb-active_&]:border-black"
            />
          </SwiperSlide>
        ))}
      </Swiper>

      <Swiper
        spaceBetween={10}
        thumbs={{ swiper: thumbSwiper }}
        modules={[Thumbs]}
        className="order-1 aspect-[444/530] w-full min-w-0 max-w-full overflow-hidden rounded-[20px] bg-[#F0EEED] md:order-2 md:h-[530px] md:aspect-auto"
      >
        {images.map((src, index) => (
          <SwiperSlide key={`${src}-main-${index}`} className="!h-full">
            <AppImage
              src={src}
              alt={`${name} ${t("product.photo")} ${index + 1}`}
              className="h-full w-full object-cover"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default ProductGallery;
