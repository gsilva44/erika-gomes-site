"use client";

import { useEffect, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buyHref, whatsappLink } from "@/lib/links";
import { Logo } from "./Logo";
import { Button } from "./Button";
import { WhatsAppIcon } from "./icons";

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("inicio");

  useEffect(() => {
    const elements = siteConfig.nav
      .map((n) => document.getElementById(n.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-sand-300/40 bg-cream-100/90 backdrop-blur-md">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-6 px-6 lg:px-12">
        <Logo />

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {siteConfig.nav.map((item) => {
              const isActive = active === item.href.slice(1);
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`whitespace-nowrap border-b pb-1 text-sm transition-colors ${
                      isActive
                        ? "border-brown-700 text-brown-800"
                        : "border-transparent text-ink hover:border-terracotta-300 hover:text-brown-800"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <Button
          href={buyHref}
          icon={<ShoppingBag className="h-4 w-4" aria-hidden="true" />}
          className="hidden lg:inline-flex !py-2.5 uppercase tracking-[0.1em] text-xs"
        >
          {siteConfig.purchase.primaryCta}
        </Button>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-brown-800 transition hover:bg-sand-200 lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <div
        id="menu-mobile"
        hidden={!open}
        className="border-t border-sand-300/40 bg-cream-100 px-6 pb-6 pt-2 lg:hidden"
      >
        <nav aria-label="Principal (celular)">
          <ul>
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-sand-300/40 py-4 font-display text-lg text-brown-800"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <Button
          href={buyHref}
          icon={<ShoppingBag className="h-4 w-4" aria-hidden="true" />}
          className="mt-5 w-full uppercase tracking-[0.1em]"
        >
          {siteConfig.purchase.primaryCta}
        </Button>
        <Button
          href={whatsappLink()}
          variant="outline"
          icon={<WhatsAppIcon className="h-[1.1rem] w-[1.1rem]" />}
          className="mt-3 w-full"
        >
          Falar no WhatsApp
        </Button>
      </div>
    </header>
  );
}
