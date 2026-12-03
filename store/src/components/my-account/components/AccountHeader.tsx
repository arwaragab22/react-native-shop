import { useTranslation } from "react-i18next";

export default function AccountHeader() {
  const { t } = useTranslation();

  return (
    <header>
      <h1 className="font-display text-[32px] font-bold uppercase leading-none text-black sm:text-[40px]">
        {t("account.title")}
      </h1>
      <p className="mt-3 text-sm text-black/60 sm:text-base">{t("account.intro")}</p>
    </header>
  );
}
