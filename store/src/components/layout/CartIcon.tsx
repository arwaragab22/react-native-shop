import { ShoppingCart } from "lucide-react";
import { useTranslation } from "react-i18next";
import IconButton from "@/components/ui/IconButton";
import { useAppSelector } from "@/store/store";
import { Link } from "react-router";

function CartIcon() {
  const count = useAppSelector(state => state.cart);
  const totalQuantity = count.reduce((acu,cur) => {
    return acu+cur.quantity
  },0)
  const { t } = useTranslation();
  return (
    <Link to={"/cart"}>
    
    <span className="relative inline-flex">
      <IconButton label={t("nav.cart")}>
        <ShoppingCart size={24} strokeWidth={1.5} />
      </IconButton>
      {totalQuantity > 0 && <span className="pointer-events-none absolute -right-1.5 -top-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-black px-1 text-[10px] font-medium leading-none text-white ring-2 ring-white">
        {totalQuantity}
      </span>}
    </span></Link>
  );
}

export default CartIcon;
