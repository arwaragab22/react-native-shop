import { LogOut, Package, User } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import AppImage from "@/components/ui/AppImage";
import IconButton from "@/components/ui/IconButton";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { auth } from "@/lib/firebase";
import { toast } from "sonner";
import { signOut } from "firebase/auth";

const menuItems = [
  { labelKey: "nav.myAccount", icon: User, action: "account" },
  { labelKey: "nav.myOrders", icon: Package, action: "orders" },
  { labelKey: "nav.logout", icon: LogOut, action: "logout" },

] as const;

type UserDropdownProps = {
  className?: string;
};

function UserDropdown({ className = "" }: UserDropdownProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);
  const { user, authInitialized } = useAuth();
  const handleMenuAction = (title: string) => {
    switch (title) {
      case "account":
        setOpen(false);
        navigate("/account");
        break;
      case "orders":
        setOpen(false);
        navigate("/orders");
        break;
      case "logout":
        signOut(auth).then(() => {
          setOpen(false);
          toast.info("logout");
        }).catch(() => undefined);
        break;
      default:
        break;
    }
    
  }
  if (!authInitialized) return null;
  const displayName = user?.displayName?.trim() ?? "";
  return (
    <div ref={rootRef} className={`relative inline-flex max-w-full ${className}`}>
      {user ? (
        <IconButton
          label={displayName || t("nav.account")}
          expanded={open}
          onClick={() => setOpen((current) => !current)}
          className={
            displayName
              ? "h-10 gap-1.5 rounded-full px-1.5 transition-colors duration-200 hover:bg-[#F0F0F0] active:bg-black/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black sm:gap-2 sm:px-2.5"
              : "size-10 rounded-full transition-colors duration-200 hover:bg-[#F0F0F0] active:bg-black/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          }
        >
          {user.photoURL?.trim() ? (
            <AppImage
              src={user.photoURL}
              alt=""
              className="size-8 rounded-full object-cover"
            />
          ) : (
            <User size={24} strokeWidth={1.5} />
          )}
          {displayName ? (
            <span className="max-w-[4.5rem] truncate text-xs font-medium sm:max-w-[8rem] sm:text-sm">
              {displayName}
            </span>
          ) : null}
        </IconButton>
      ) : (
        <button
          type="button"
          aria-label={t("nav.login")}
          onClick={() => navigate("/login")}
          className="inline-flex h-9 max-w-full shrink-0 items-center gap-1 rounded-full border border-black/10 bg-white px-1.5 text-xs font-medium leading-none whitespace-nowrap text-black transition-colors duration-200 hover:border-black/25 hover:bg-[#F0F0F0] active:border-black active:bg-black active:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black sm:h-10 sm:gap-2 sm:px-3.5 sm:text-sm"
        >
          <User size={16} strokeWidth={1.75} className="shrink-0 sm:size-[18px]" aria-hidden />
          <span>{t("nav.login")}</span>
        </button>
      )}

      {user && (
        <div
          id={menuId}
          role="menu"
          aria-label={t("nav.account")}
          aria-hidden={!open}
          inert={!open}
          className={
            "absolute end-0 top-full z-50 mt-2 w-[min(15.5rem,calc(100vw-1.5rem))] origin-top rounded-2xl border border-black/10 bg-white p-1.5 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.16)] transition duration-200 ease-out motion-reduce:transition-none " +
            (open
              ? "pointer-events-auto translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-1 opacity-0")
          }
        >
          <p className="px-2.5 pt-1.5 pb-1 text-[11px] font-medium tracking-[0.14em] text-black/45 uppercase">
            {t("nav.account")}
          </p>
          <ul className="flex flex-col gap-0.5">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isLogout = item.labelKey === "nav.logout";

              return (
                <li
                  key={item.labelKey}
                  className={isLogout ? "mt-1 border-t border-black/10 pt-1" : undefined}
                >
                  <button
                    onClick={() => handleMenuAction(item.action)}
                    type="button"
                    role="menuitem"
                    tabIndex={open ? 0 : -1}
                    className={
                      isLogout
                        ? "flex w-full items-center gap-2.5 rounded-xl px-2 py-2 text-start text-sm font-medium text-[#FF3333] transition-colors duration-200 hover:bg-[#FF3333]/10 focus-visible:bg-[#FF3333]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF3333]"
                        : "flex w-full items-center gap-2.5 rounded-xl px-2 py-2 text-start text-sm font-medium text-black transition-colors duration-200 hover:bg-[#F0F0F0] focus-visible:bg-[#F0F0F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                    }
                  >
                    <span
                      className={`inline-flex size-8 shrink-0 items-center justify-center rounded-lg ${
                        isLogout ? "bg-[#FF3333]/10" : "bg-[#F0F0F0]"
                      }`}
                    >
                      <Icon size={16} strokeWidth={1.75} aria-hidden />
                    </span>
                    <span className="min-w-0 truncate">{t(item.labelKey)}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

export default UserDropdown;
