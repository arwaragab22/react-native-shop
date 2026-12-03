import authimg from "@/assets/authbanner.jpg"
import { useTranslation } from "react-i18next";
import AppImage from "@/components/ui/AppImage";

function AuthBanner({ className = "h-full w-full object-cover" }: { className?: string }) {
  const { t } = useTranslation();
  return (
    <AppImage src={authimg} alt={t("auth.bannerAlt")} className={className} />
  );
}

export default AuthBanner