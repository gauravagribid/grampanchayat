"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { LanguageSwitcher } from "@/components/language-switcher";

export function Header() {
  const pathname = usePathname();
  const t = useTranslations();
  const locale = useLocale();
  
  const navLinks = [
    { href: `/${locale}`, label: t("nav.home") },
    { href: `/${locale}/about`, label: t("nav.about") },
    { href: `/${locale}/members`, label: t("nav.members") },
    { href: `/${locale}/services`, label: t("nav.services") },
    { href: `/${locale}/grievance`, label: t("nav.grievance") },
    { href: `/${locale}/notices`, label: t("nav.notices") },
    { href: `/${locale}/schemes`, label: t("nav.schemes") },
    { href: `/${locale}/transparency`, label: t("nav.transparency") },
    { href: `/${locale}/gallery`, label: t("nav.gallery") },
    { href: `/${locale}/contact`, label: t("nav.contact") },
  ];

  return (
    <>
      {/* Top Info Bar */}
      <div className="fixed top-0 left-0 w-full z-50 bg-primary text-primary-foreground py-1 text-center text-sm">
        <div className="container mx-auto px-4">
          {t("header.govtOfMaharashtra")}
        </div>
      </div>

      {/* Main Header */}
      <header className="fixed top-6 left-0 w-full z-50 bg-gradient-to-r from-primary via-blue-700 to-primary text-primary-foreground py-3 shadow-lg">
        <div className="container mx-auto px-3">
          <div className="flex items-center justify-between gap-4 mb-6">
            {/* Logo */}
            <div className="flex-shrink-0">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-full flex items-center justify-center shadow-md">
                <span className="text-2xl md:text-3xl font-bold text-primary">
                  GP
                </span>
              </div>
            </div>

            {/* Title */}
            <div className="flex-1 text-center">
              <h1 className="text-2xl md:text-4xl font-bold mb-1 text-balance">
                {t("header.gramPanchayat")}
              </h1>
              <p className="text-sm md:text-base opacity-90">
                {t("header.district")}: {t("header.districtValue")} | {t("header.taluka")}: {t("header.talukaValue")}
              </p>
            </div>

            {/* Language Switcher & Mobile Menu */}
            <div className="md:hidden flex-shrink-0 flex items-center gap-2">
              <LanguageSwitcher />
              <Sheet>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-white hover:bg-white/20"
                  >
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-64">
                  <nav className="flex flex-col gap-4 mt-8">
                    {navLinks.map((link) => {
                      const isActive =
                        pathname === link.href ||
                        (link.href !== "/" && pathname.startsWith(link.href));
                      return (
                        <Link
                          key={link.href}
                          href={link.href}
                          className={`text-lg font-medium transition-colors ${
                            isActive
                              ? "text-primary bg-primary/10 border-l-4 border-primary pl-3"
                              : "hover:text-primary"
                          }`}
                        >
                          {link.label}
                        </Link>
                      );
                    })}
                  </nav>
                </SheetContent>
              </Sheet>
            </div>

            {/* Language Switcher for Desktop */}
            <div className="hidden md:flex w-16 md:w-20 items-center justify-end">
              <LanguageSwitcher />
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center justify-center gap-6 flex-wrap">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm lg:text-base font-medium px-4 py-2 rounded-md transition-all duration-200 ${
                    isActive
                      ? "bg-white text-primary font-semibold shadow-sm"
                      : "hover:bg-white/20"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Spacer so content doesn’t overlap header */}
      <div className="pt-[calc(2rem+8rem)]" />
    </>
  );
}
