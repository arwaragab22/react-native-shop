import { ChevronRight } from "lucide-react";
import type { FilterOption } from "./types";

type ChevronOptionListProps = {
  options: readonly FilterOption[];
};

function ChevronOptionList({ options }: ChevronOptionListProps) {
  return (
    <ul className="flex flex-col gap-5">
      {options.map((option) => (
        <li
          key={option.id}
          className="flex items-center justify-between text-base leading-none text-black/60"
        >
          <span>{option.label}</span>
          <ChevronRight
            aria-hidden
            size={16}
            strokeWidth={1.75}
            className="shrink-0 rtl:rotate-180"
          />
        </li>
      ))}
    </ul>
  );
}

export default ChevronOptionList;
