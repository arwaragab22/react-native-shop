import { Search } from "lucide-react";
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router";
import { useTranslation } from "react-i18next";

type SearchBarProps = {
  className?: string;
  placeholder?: string;
};

function SearchBar({
  className = "",
  placeholder,
}: SearchBarProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [params, setParams] = useSearchParams();
  const urlQuery = params.get("q") ?? "";
  const [value, setValue] = useState(urlQuery);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    setValue(urlQuery);
  }, [urlQuery]);

  useEffect(() => () => clearTimeout(timer.current), []);

  function commit(nextValue: string) {
    const trimmed = nextValue.trim();
    const apply = (current: URLSearchParams) => {
      const next = new URLSearchParams(current);
      if (trimmed) next.set("q", trimmed);
      else next.delete("q");
      return next;
    };

    if (location.pathname === "/shop") {
      setParams(apply);
      return;
    }

    const next = apply(new URLSearchParams());
    navigate(`/shop?${next.toString()}`);
  }

  return (
    <label
      className={`flex h-12 items-center gap-3 rounded-full bg-[#F0F0F0] px-4 ${className}`}
    >
      <Search size={24} strokeWidth={1.5} className="shrink-0 text-black/40" aria-hidden />
      <input
        value={value}
        type="search"
        placeholder={placeholder ?? t("nav.search")}
        className="w-full bg-transparent text-base text-black outline-none placeholder:text-black/40"
        onChange={(event: ChangeEvent<HTMLInputElement>) => {
          const nextValue = event.target.value;
          setValue(nextValue);
          clearTimeout(timer.current);
          timer.current = setTimeout(() => commit(nextValue), 700);
        }}
      />
    </label>
  );
}

export default SearchBar;
