import { Menu, Store, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import IconButton from "@/components/ui/IconButton";
import CartIcon from "@/components/layout/CartIcon";
import FavoritesIcon from "@/components/layout/FavoritesIcon";
import UserDropdown from "@/components/layout/UserDropdown";
import NavLinks from "@/components/layout/NavLinks";
import SearchBar from "@/components/layout/SearchBar";
import { orderWasPlaced } from "@/components/orders/ordersApi";
import { useOrders } from "@/components/orders/hooks/useOrders";
import { useAppSelector } from "@/store/store";

export function LanguageSwitch() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language.startsWith("ar");

  return (
    <div className="flex items-center" role="group" aria-label={t("nav.language")}>
      <div className="flex rounded-md border border-gray-300 p-0.5">
        <button
          type="button"
          className={`rounded px-1.5 py-1 text-sm font-medium sm:px-2.5 ${
            isArabic ? "bg-gray-200 text-black" : "bg-blue-500 text-white"
          }`}
          onClick={() => i18n.changeLanguage("en")}
        >
          EN
        </button>
        <button
          type="button"
          className={`rounded px-1.5 py-1 text-sm font-medium sm:px-2.5 ${
            isArabic ? "bg-blue-500 text-white" : "bg-gray-200 text-black"
          }`}
          onClick={() => i18n.changeLanguage("ar")}
        >
          AR
        </button>
      </div>
    </div>
  );
}

function Header() {
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const authInitialized = useAppSelector((state) => state.auth.authInitialized);
  const userId = useAppSelector((state) => state.auth.user?.uid);
  const { orders, loading } = useOrders();
  const showFirstOrderBanner = authInitialized && (
    !userId || (loading === "succeeded" && !orders.some(orderWasPlaced))
  );

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="bg-white text-black">
      {showFirstOrderBanner ? (
        <div className="bg-black text-white">
          <div className="relative mx-auto flex min-h-[34px] max-w-[1240px] items-center justify-center px-10 py-2 text-center sm:min-h-[38px]">
            <p className="text-xs leading-4 sm:text-sm">
              {t("nav.announcement")}{" "}
              <Link to="/register" className="font-medium underline underline-offset-4">
                {t("nav.signUp")}
              </Link>
            </p>
            <IconButton
              label={t("nav.dismiss")}
              className="absolute end-4 top-1/2 -translate-y-1/2 text-white"
            >
              <X size={18} strokeWidth={1.5} />
            </IconButton>
          </div>
        </div>
      ) : null}

      <div className="mx-auto w-full max-w-[1240px] px-2.5 sm:px-4 xl:px-0">
        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-2 py-4 sm:flex-nowrap sm:gap-4 lg:gap-10 lg:py-6">
          <IconButton
            label={menuOpen ? t("nav.closeMenu") : t("nav.openMenu")}
            expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="shrink-0 lg:hidden"
          >
            {menuOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
          </IconButton>

          <Link to="/" className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-black text-white">
              <Store size={18} strokeWidth={1.75} aria-hidden />
            </span>
            <span className="font-display text-[22px] font-bold leading-none tracking-tight sm:text-[25px] lg:text-[32px]">
              ShopCo
            </span>
          </Link>

          <NavLinks className="hidden lg:block" />

          <SearchBar className="hidden min-w-0 flex-1 lg:flex" />

          <div className="flex w-full min-w-0 flex-wrap items-center justify-end gap-1 sm:ms-auto sm:w-auto sm:shrink-0 sm:flex-nowrap sm:gap-3 lg:ms-0 lg:gap-3.5">
            <LanguageSwitch />
            <FavoritesIcon />
            <CartIcon />
            <UserDropdown />
          </div>
        </div>

        {menuOpen ? (
          <div className="border-t border-black/10 py-3 lg:hidden">
            <NavLinks orientation="column" onNavigate={() => setMenuOpen(false)} />
          </div>
        ) : null}

        <div className="pb-4 lg:hidden">
          <SearchBar />
        </div>
      </div>
    </header>
  );
}

export default Header;
