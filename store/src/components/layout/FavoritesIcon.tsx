import { Heart } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import IconButton from "@/components/ui/IconButton";
import { useSyncFavorites } from "@/features/favorites/hook/useFavorites";
import { useAppSelector } from "@/store/store";

function FavoritesIcon() {
  useSyncFavorites();
  const count = useAppSelector((state) => state.favorites.length);
  const { t } = useTranslation();

  return (
    <Link to="/favorites">
      <span className="relative inline-flex">
        <IconButton label={t("nav.favorites")}>
          <Heart size={24} strokeWidth={1.5} />
        </IconButton>
        {count > 0 && (
          <span className="pointer-events-none absolute -right-1.5 -top-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-black px-1 text-[10px] font-medium leading-none text-white ring-2 ring-white">
            {count}
          </span>
        )}
      </span>
    </Link>
  );
}

export default FavoritesIcon;
