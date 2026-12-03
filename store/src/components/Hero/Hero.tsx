import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import AppImage from "@/components/ui/AppImage";

const stats = [
  { value: "200+", labelKey: "hero.brands" },
  { value: "2,000+", labelKey: "hero.products" },
  { value: "30,000+", labelKey: "hero.customers" },
] as const;

function Hero() {
  const { t } = useTranslation();

  return (
    <section className="bg-[#F2F0F1]">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden xl:h-[663px]">
        <div className="relative z-10 mx-auto w-full max-w-[1240px] px-4 pb-8 pt-10 xl:px-0 xl:pb-0 xl:pt-[88px]">
          <h1 className="max-w-[577px] font-display text-[36px] font-bold leading-[34px] text-black lg:text-[64px] lg:leading-[64px]">
            {t("hero.line1")}
            <br />
            {t("hero.line2")}
            <br />
            {t("hero.line3")}
          </h1>

          <p className="mt-5 max-w-[545px] text-sm leading-[20px] text-black/60 lg:mt-8 lg:text-base lg:leading-[22px]">
            {t("hero.body")}
          </p>

          <Link
            to="/shop"
            className="mt-6 flex h-[52px] w-full items-center justify-center rounded-full bg-black px-[54px] text-base font-medium text-white lg:mt-8 xl:w-[210px]"
          >
            {t("hero.shopNow")}
          </Link>

          <dl className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-4 sm:gap-x-0 lg:mt-12 xl:flex-nowrap">
            {stats.map((stat, index) => (
              <div key={stat.labelKey} className="flex items-center">
                {index > 0 ? (
                  <span
                    aria-hidden
                    className="mx-4 hidden h-[52px] w-px bg-black/10 sm:mx-8 sm:block lg:h-[74px]"
                  />
                ) : null}
                <div>
                  <dt className="font-display text-2xl font-bold leading-none text-black lg:text-[40px]">
                    {stat.value}
                  </dt>
                  <dd className="mt-1 text-xs leading-[18px] text-black/60 lg:mt-2 lg:text-base lg:leading-[22px]">
                    {t(stat.labelKey)}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        <AppImage
          src="/hero/models.png"
          alt={t("hero.imageAlt")}
          className="relative mx-auto h-auto w-full max-w-[734px] object-contain object-bottom xl:absolute xl:inset-y-0 xl:end-0 xl:mx-0 xl:h-full xl:w-auto xl:max-w-none"
        />
      </div>
    </section>
  );
}

export default Hero;
