import { useTranslation } from "react-i18next";

function ProductFaqs() {
  const { t } = useTranslation();
  return <p className="text-base text-black/60">{t("product.noFaqs")}</p>;
}

export default ProductFaqs;
