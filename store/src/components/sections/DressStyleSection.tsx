import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import AppImage from "@/components/ui/AppImage";
import casual from "@/assets/dress-styles/casual.png";
import formal from "@/assets/dress-styles/formal.png";
import party from "@/assets/dress-styles/party.png";
import gym from "@/assets/dress-styles/gym.png";

const dressStyles = [
  {
    name: "Casual",
    image: casual,
    imageClass: "left-[34%] top-[-18%] h-[145%]",
  },
  {
    name: "Formal",
    image: formal,
    imageClass: "left-[4%] top-[-6%] h-[125%]",
  },
  {
    name: "Party",
    image: party,
    imageClass: "left-[28%] top-[-8%] h-[130%]",
  },
  {
    name: "Gym",
    image: gym,
    imageClass: "left-[22%] top-[-42%] h-[230%]",
  },
] as const;

const rows = [
  {
    columns: "lg:grid-cols-[minmax(0,407fr)_minmax(0,684fr)]",
    styles: dressStyles.slice(0, 2),
  },
  {
    columns: "lg:grid-cols-[minmax(0,684fr)_minmax(0,407fr)]",
    styles: dressStyles.slice(2),
  },
] as const;

function DressStyleSection() {
  const { t } = useTranslation();

  return (
    <section className="mx-auto w-full max-w-[1240px] px-4 pb-16 xl:px-0">
      <div className="rounded-[40px] bg-[#F0F0F0] px-6 py-10 sm:px-16 sm:py-[70px]">
        <h2 className="text-center font-display text-[32px] font-bold uppercase leading-none text-black sm:text-5xl">
          {t("dressStyle.title")}
        </h2>

        <div className="mt-8 flex flex-col gap-5 sm:mt-16">
          {rows.map((row) => (
            <div key={row.styles[0].name} className={`grid grid-cols-1 gap-5 ${row.columns}`}>
              {row.styles.map((style) => (
                <Link
                  key={style.name}
                  to={`/shop?dressStyle=${style.name}`}
                  className="group relative h-[190px] overflow-hidden rounded-[20px] bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black sm:h-[240px] lg:h-[289px]"
                >
                  <AppImage
                    src={style.image}
                    alt=""
                    className={`absolute w-auto max-w-none ${style.imageClass}`}
                  />
                  <span className="absolute start-6 top-6 font-sans text-2xl font-bold leading-none text-black sm:start-9 sm:top-7 sm:text-4xl">
                    {t(`filters.options.${style.name}`, { defaultValue: style.name })}
                  </span>
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default DressStyleSection;
