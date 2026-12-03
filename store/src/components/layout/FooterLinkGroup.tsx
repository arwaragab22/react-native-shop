import { Link } from "react-router";

export type FooterLink = {
  label: string;
  to?: string;
};

type FooterLinkGroupProps = {
  title: string;
  links: FooterLink[];
};

function FooterLinkGroup({ title, links }: FooterLinkGroupProps) {
  return (
    <div>
      <h3 className="mb-4 text-base font-medium uppercase tracking-[0.12em] break-words">
        {title}
      </h3>
      <ul className="flex flex-col gap-4">
        {links.map((link) => (
          <li key={link.label}>
            {link.to ? (
              <Link to={link.to} className="text-base leading-5 text-black/60">
                {link.label}
              </Link>
            ) : (
              <a href="#" className="text-base leading-5 text-black/60">
                {link.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FooterLinkGroup;
