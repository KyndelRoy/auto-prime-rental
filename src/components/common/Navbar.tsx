"use client";

import { HelpCircle, Menu, UserCircle, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { buttonVariants } from "@/components/common/Button";
import { navItems, site } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const heroRoute =
    pathname === "/" ||
    pathname === "/about" ||
    pathname.startsWith("/rentals/") ||
    pathname.startsWith("/cars-for-sale/");
  const onHero = heroRoute && !scrolled && !menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-tesla ease-tesla",
        onHero ? "bg-transparent text-white" : "bg-white/85 text-carbon backdrop-blur-md"
      )}
    >
      <nav className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between px-4 md:px-8">
        <Link
          aria-label={`${site.name} home`}
          className={cn(
            "font-display text-[17px] font-medium tracking-normal",
            onHero ? "text-white" : "text-carbon"
          )}
          href="/"
        >
          {site.shortName}
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active =
              item.href === "/" ? pathname === item.href : pathname.startsWith(item.href);
            return (
              <Link
                className={cn(
                  "rounded-[4px] px-4 py-2 text-sm font-medium transition-colors duration-tesla ease-tesla",
                  onHero ? "hover:bg-white/15" : "hover:bg-white/60",
                  onHero ? "text-white" : active ? "text-carbon" : "text-graphite"
                )}
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            aria-label="Help"
            className={cn(
              "rounded-[4px] p-2 transition-colors duration-tesla ease-tesla",
              onHero ? "text-white hover:bg-white/15" : "text-carbon hover:bg-white/60"
            )}
            href="/faq"
          >
            <HelpCircle size={20} strokeWidth={1.8} />
          </Link>
          <Link
            aria-label="Account placeholder"
            className={cn(
              "rounded-[4px] p-2 transition-colors duration-tesla ease-tesla",
              onHero ? "text-white hover:bg-white/15" : "text-carbon hover:bg-white/60"
            )}
            href="/contact"
          >
            <UserCircle size={20} strokeWidth={1.8} />
          </Link>
          <Link
            className={buttonVariants({ size: "sm", className: "min-w-[118px]" })}
            href="/contact"
          >
            Inquire Now
          </Link>
        </div>

        <button
          aria-expanded={menuOpen}
          aria-label="Toggle menu"
          className={cn("rounded-[4px] p-2 lg:hidden", onHero ? "text-white" : "text-carbon")}
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {menuOpen ? (
        <div className="border-t border-cloud bg-white px-4 pb-5 pt-2 lg:hidden">
          <div className="flex flex-col">
            {navItems.map((item) => (
              <Link
                className="rounded-[4px] py-3 text-sm font-medium text-carbon"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            ))}
            <Link className={buttonVariants({ className: "mt-3 w-full" })} href="/contact">
              Inquire Now
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
