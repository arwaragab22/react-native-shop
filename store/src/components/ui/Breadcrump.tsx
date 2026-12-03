import { ChevronRight } from "lucide-react";
import { isValidElement, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { useMatches, useParams, useSearchParams } from "react-router";

type BreadcrumbHandle = {
  breadcrumb?: () => ReactNode;
};

function crumbLabel(node: ReactNode): ReactNode {
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return node.props.children;
  }
  return node;
}

function Breadcrump() {
  const { t } = useTranslation();
  const matches = useMatches();

  const [params] = useSearchParams();
  const paramsurl = useParams();
  const crumbs = matches.flatMap((match) => {
    const handle = match.handle as BreadcrumbHandle | undefined;
    if (typeof handle?.breadcrumb !== "function") return [];
  
    return [{ id: match.id, node: handle.breadcrumb() }];
  });
  if (crumbs.length < 2) return null;
  
  if (params.get("dressStyle")) {
    const dressStyle = (params.get("dressStyle") ?? "")
      .split(",")
      .map((style) => t(`filters.options.${style.trim()}`, { defaultValue: style.trim() }))
      .join(", ");
    crumbs.push({
      id: "dress",
      node: dressStyle,
    });
  }
  if (params.get("category")) {
    const category = (params.get("category") ?? "")
      .split(",")
      .map((slug) => slug.trim().split("-").map((word) => word ? word.charAt(0).toUpperCase() + word.slice(1) : word).join("-"))
      .join(", ");
    crumbs.push({ id: "category", node: category });
  }
    if(paramsurl.slug)crumbs.push({id:"product",node:paramsurl.slug})

  return (
    <nav aria-label={t("breadcrumb.label")} className="bg-white">
      <ol className="mx-auto flex w-full max-w-[1240px] list-none flex-wrap items-center gap-x-1.5 gap-y-1 px-4 py-4 text-sm xl:px-0">
        {crumbs.map((crumb, index) => {
          const isCurrent = index === crumbs.length - 1;

          return (
            <li key={crumb.id} className="flex min-w-0 items-center gap-1.5">
              {index > 0 ? (
                <ChevronRight
                  aria-hidden
                  size={14}
                  strokeWidth={1.75}
                  className="shrink-0 text-black/25 rtl:rotate-180"
                />
              ) : null}
              {isCurrent ? (
                <span aria-current="page" className="truncate font-medium text-black">
                  {crumbLabel(crumb.node)}
                </span>
              ) : (
                <span className="truncate text-black/45 transition-colors duration-200 hover:text-black [&_a]:rounded-sm [&_a]:outline-none [&_a]:focus-visible:ring-2 [&_a]:focus-visible:ring-black/15">
                  {crumb.node}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default Breadcrump;
