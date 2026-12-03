import { useTranslation } from "react-i18next";

type OrderStatusBadgeProps = {
  value: string;
  group: "status" | "paymentStatus" | "paymentMethod";
};

const tone: Record<string, string> = {
  pending: "bg-[#FFC633]/40 text-black",
  processing: "bg-black text-white",
  completed: "bg-emerald-700 text-white",
  paid: "bg-emerald-700 text-white",
  cod: "bg-[#F0F0F0] text-black",
  stripe: "bg-[#F0F0F0] text-black",
};

export default function OrderStatusBadge({ value, group }: OrderStatusBadgeProps) {
  const { t } = useTranslation();
  const label = t(`orders.${group}.${value}`, { defaultValue: value });

  return (
    <span className={`inline-flex h-7 items-center rounded-full px-3 text-xs font-medium ${tone[value] ?? "bg-[#F0F0F0] text-black"}`}>
      {label}
    </span>
  );
}
