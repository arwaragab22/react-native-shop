import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import CateogryDropdown from "../ui/cateogryDropdown";

type NavItem = {
  labelKey: "nav.shop" | "nav.onSale" | "nav.newArrivals" | "nav.brands";
  hasMenu?: boolean;
  to?: string;
};

const links: NavItem[] = [
  { labelKey: "nav.shop", hasMenu: true },
  { labelKey: "nav.onSale" },
  { labelKey: "nav.newArrivals", to: "/newArrials" },
  { labelKey: "nav.brands" },
];

type NavLinksProps = {
  className?: string;
  orientation?: "row" | "column";
  onNavigate?: () => void;
};

function NavLinks({ className = "", orientation = "row", onNavigate }: NavLinksProps) {
  const { t } = useTranslation();
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLLIElement>(null);
  const stacked = orientation === "column";

  useEffect(() => {
    if (!showMenu) return;

    const onPointerDown = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) {
        setShowMenu(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowMenu(false);
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [showMenu]);

  return (
    <nav aria-label={t("nav.primary")} className={className}>
      <ul className={stacked ? "flex flex-col gap-1" : "flex items-center gap-6"}>
        {links.map((link) => (
          <li
            key={link.labelKey}
            className={link.hasMenu ? "relative" : undefined}
            ref={link.hasMenu ? menuRef : undefined}
          >
            {link.to ? (
              <Link
                to={link.to}
                onClick={onNavigate}
                className={`inline-flex items-center gap-1 text-base text-black ${
                  stacked ? "w-full rounded-xl px-2 py-3 text-start hover:bg-[#F0F0F0]" : ""
                }`}
              >
                {t(link.labelKey)}
              </Link>
            ) : (
              <button
                type="button"
                aria-expanded={link.hasMenu ? showMenu : undefined}
                aria-controls={link.hasMenu ? (stacked ? "category-menu-mobile" : "category-menu") : undefined}
                onClick={() => {
                  if (link.hasMenu) setShowMenu((open) => !open);
                }}
                className={`inline-flex items-center gap-1 text-base text-black ${
                  stacked ? "w-full rounded-xl px-2 py-3 text-start hover:bg-[#F0F0F0]" : ""
                }`}
              >
                {t(link.labelKey)}
                {link.hasMenu ? (
                  <ChevronDown
                    size={16}
                    strokeWidth={1.5}
                    aria-hidden
                    className={
                      "transition-transform duration-200 " +
                      (showMenu ? "rotate-180" : "")
                    }
                  />
                ) : null}
              </button>
            )}

            {link.hasMenu ? (
              <CateogryDropdown
                open={showMenu}
                inline={stacked}
                menuId={stacked ? "category-menu-mobile" : "category-menu"}
                onNavigate={() => {
                  setShowMenu(false);
                  onNavigate?.();
                }}
              />
            ) : null}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default NavLinks;
