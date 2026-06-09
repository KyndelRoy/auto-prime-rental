import Link from "next/link";
import { navItems, site } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-white py-10 text-sm text-pewter">
      <div className="content-shell flex flex-col gap-8 border-t border-cloud pt-8 md:flex-row md:items-start md:justify-between">
        <div>
          <Link
            className="font-display text-[17px] font-medium text-carbon"
            href="/"
          >
            {site.name}
          </Link>
          <p className="mt-3 max-w-sm leading-6">{site.description}</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          <div>
            <p className="font-medium text-carbon">Explore</p>
            <div className="mt-3 grid gap-2">
              {navItems.map((item) => (
                <Link className="transition-colors hover:text-carbon" href={item.href} key={item.href}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="font-medium text-carbon">Contact</p>
            <div className="mt-3 grid gap-2">
              <span>{site.phone}</span>
              <span>{site.email}</span>
            </div>
          </div>
          <div>
            <p className="font-medium text-carbon">Future-ready</p>
            <p className="mt-3 max-w-xs leading-6">
              Built with mock data now and structured for inventory, booking, auth,
              payments, and admin workflows later.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
