import { Mail } from "lucide-react";
import { useTranslation } from "react-i18next";
import FooterLinkGroup from "@/components/layout/FooterLinkGroup";
import SocialLinks from "@/components/layout/SocialLinks";

const groups = [
  {
    titleKey: "footer.company",
    links: [
      { labelKey: "footer.about", to: "/about" },
      { labelKey: "footer.contact", to: "/contact" },
      { labelKey: "footer.features" },
      { labelKey: "footer.works" },
      { labelKey: "footer.career" },
    ],
  },
  {
    titleKey: "footer.help",
    links: [
      { labelKey: "footer.support" },
      { labelKey: "footer.delivery" },
      { labelKey: "footer.terms", to: "/terms" },
      { labelKey: "footer.privacy" },
    ],
  },
  {
    titleKey: "footer.faq",
    links: [
      { labelKey: "footer.faq", to: "/faq" },
      { labelKey: "footer.account" },
      { labelKey: "footer.deliveries" },
      { labelKey: "footer.orders", to: "/orders" },
      { labelKey: "footer.payments" },
    ],
  },
  {
    titleKey: "footer.resources",
    links: [
      { labelKey: "footer.ebooks" },
      { labelKey: "footer.tutorial" },
      { labelKey: "footer.blog" },
      { labelKey: "footer.youtube" },
    ],
  },
];

const payments = ["Visa", "Mastercard", "PayPal", "Apple Pay", "Google Pay"];

function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="mt-20 bg-[#F0F0F0] text-black sm:mt-24">
      <div className="mx-auto w-full max-w-[1240px] px-4 xl:px-0">
        <section className="relative z-10 -mt-20 mb-10 rounded-[20px] bg-black px-6 py-8 text-white sm:-mt-24 sm:mb-12 sm:px-10 lg:px-16 lg:py-9">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <h2 className="max-w-[551px] font-display text-[32px] font-bold uppercase leading-[35px] lg:text-[40px] lg:leading-[45px]">
              {t("footer.newsletterTitle")}
            </h2>
            <form className="flex w-full flex-col gap-3 lg:w-[349px]" action="#">
              <label className="flex h-12 items-center gap-3 rounded-full bg-white px-4 text-black/40">
                <Mail size={20} strokeWidth={1.5} aria-hidden />
                <input
                  type="email"
                  placeholder={t("footer.emailPlaceholder")}
                  className="w-full bg-transparent text-base text-black outline-none placeholder:text-black/40"
                />
              </label>
              <button
                type="button"
                className="h-12 rounded-full bg-white text-base font-medium text-black"
              >
                {t("footer.subscribe")}
              </button>
            </form>
          </div>
        </section>

        <div className="flex flex-col gap-10 pb-6 lg:flex-row lg:justify-between lg:pb-12">
          <div className="max-w-[248px]">
            <a href="#" className="font-display text-[28px] font-bold leading-none lg:text-[32px]">
              ShopCo
            </a>
            <p className="mt-6 text-sm leading-[22px] text-black/60">
              {t("footer.blurb")}
            </p>
            <SocialLinks />
          </div>

          <div className="grid flex-1 grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 lg:max-w-[760px]">
            {groups.map((group) => (
              <FooterLinkGroup
                key={group.titleKey}
                title={t(group.titleKey)}
                links={group.links.map((link) => ({
                  label: t(link.labelKey),
                  to: link.to,
                }))}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-black/10 py-5 sm:flex-row">
          <p className="text-sm text-black/60">
            {t("footer.copyright")}
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-2">
            {payments.map((name) => (
              <li
                key={name}
                className="flex h-[30px] items-center rounded-md border border-black/10 bg-white px-2.5 text-[11px] font-semibold tracking-tight text-black"
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
