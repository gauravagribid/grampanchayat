"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const navLinks = [
  { href: "/", label: "मुख्यपृष्ठ" },
  { href: "/about", label: "आमच्याबद्दल" },
  { href: "/members", label: "सदस्य" },
  { href: "/services", label: "सेवा" },
  { href: "/grievance", label: "तक्रार" },
  { href: "/notices", label: "सूचना" },
  { href: "/schemes", label: "योजना" },
  { href: "/transparency", label: "पारदर्शकता" },
  { href: "/gallery", label: "गॅलरी" },
  { href: "/contact", label: "संपर्क" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <>
      {/* Top Info Bar */}
      <div className="fixed top-0 left-0 w-full z-50 bg-primary text-primary-foreground py-1 text-center text-sm">
        <div className="container mx-auto px-4">
          महाराष्ट्र शासन | ग्रामीण विकास विभाग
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
                  नां
                </span>
              </div>
            </div>

            {/* Title */}
            <div className="flex-1 text-center">
              <h1 className="text-2xl md:text-4xl font-bold mb-1 text-balance">
                नांदगाव ग्रामपंचायत
              </h1>
              <p className="text-sm md:text-base opacity-90">
                जिल्हा: सातारा | तालुका: कराड
              </p>
            </div>

            {/* Mobile Menu */}
            <div className="md:hidden flex-shrink-0">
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

            {/* Empty space for desktop symmetry */}
            <div className="hidden md:block w-16 md:w-20" />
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
