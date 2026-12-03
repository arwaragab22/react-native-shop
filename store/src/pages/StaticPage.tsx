import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";

export type StaticPageId = "about" | "contact" | "faq" | "terms";

type StaticPageProps = {
  page: StaticPageId;
};

const faqCount = 4;
const termsCount = 4;

function StaticPage({ page }: StaticPageProps) {
  const { t } = useTranslation();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="flex min-h-full flex-col bg-white text-black">
      <article className="mx-auto w-full max-w-[1240px] flex-1 px-4 py-10 xl:px-0 lg:py-14">
        <h1 className="font-display text-[32px] font-bold uppercase leading-[35px] lg:text-[40px] lg:leading-[45px]">
          {t(`${page}.title`)}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-6 text-black/60">{t(`${page}.intro`)}</p>

        {page === "about" ? (
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <section>
              <h2 className="text-xl font-medium">{t("about.storyTitle")}</h2>
              <p className="mt-3 text-base leading-7 text-black/60">{t("about.story")}</p>
            </section>
            <section>
              <h2 className="text-xl font-medium">{t("about.missionTitle")}</h2>
              <p className="mt-3 text-base leading-7 text-black/60">{t("about.mission")}</p>
            </section>
          </div>
        ) : null}

        {page === "contact" ? (
          <dl className="mt-10 grid gap-6 sm:grid-cols-2">
            {(
              [
                ["contact.emailLabel", "contact.email"],
                ["contact.phoneLabel", "contact.phone"],
                ["contact.addressLabel", "contact.address"],
                ["contact.hoursLabel", "contact.hours"],
              ] as const
            ).map(([labelKey, valueKey]) => (
              <div key={labelKey} className="rounded-[20px] bg-[#F0F0F0] px-6 py-5">
                <dt className="text-sm font-medium uppercase tracking-[0.12em]">
                  {t(labelKey)}
                </dt>
                <dd className="mt-2 text-base leading-6 text-black/60">{t(valueKey)}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        {page === "faq" ? (
          <div className="mt-10 divide-y divide-black/10 border-y border-black/10">
            {Array.from({ length: faqCount }, (_, index) => {
              const number = index + 1;
              const open = openFaq === index;
              return (
                <div key={number}>
                  <button
                    type="button"
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 py-5 text-start text-base font-medium"
                    onClick={() => setOpenFaq(open ? null : index)}
                  >
                    {t(`faq.question${number}`)}
                    <ChevronDown
                      size={20}
                      strokeWidth={1.5}
                      aria-hidden
                      className={`shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
                    />
                  </button>
                  {open ? (
                    <p className="pb-5 text-base leading-7 text-black/60">
                      {t(`faq.answer${number}`)}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        ) : null}

        {page === "terms" ? (
          <div className="mt-10 flex flex-col gap-8">
            {Array.from({ length: termsCount }, (_, index) => {
              const number = index + 1;
              return (
                <section key={number}>
                  <h2 className="text-xl font-medium">{t(`terms.section${number}Title`)}</h2>
                  <p className="mt-3 text-base leading-7 text-black/60">
                    {t(`terms.section${number}Body`)}
                  </p>
                </section>
              );
            })}
          </div>
        ) : null}
      </article>
    </div>
  );
}

export default StaticPage;
