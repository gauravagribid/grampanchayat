"use client";

import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function Footer() {
  const t = useTranslations();
  const locale = useLocale();
  return (
    <footer className="bg-slate-900 text-slate-200 pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-white">{t("footer.contactInfo")}</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-1" />
                <p className="text-sm">
                  {t("footer.officeAddress")}
                  <br />
                  {t("footer.taluka")}: {t("header.talukaValue")}, {t("footer.district")}: {t("header.districtValue")}
                  <br />
                  {t("footer.state")} - 415501
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <p className="text-sm">+91 2162 234567</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <p className="text-sm">{t("contact.emailDetails")}</p>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 flex-shrink-0 mt-1" />
                <p className="text-sm">
                  {t("footer.officeHours")}
                  <br />
                  {t("footer.officeHoursTime")}
                </p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-white">{t("footer.quickLinks")}</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href={`/${locale}/about`}
                  className="text-sm hover:text-white transition-colors"
                >
                  {t("nav.about")}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/services`}
                  className="text-sm hover:text-white transition-colors"
                >
                  {t("nav.services")}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/schemes`}
                  className="text-sm hover:text-white transition-colors"
                >
                  {t("nav.schemes")}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/transparency`}
                  className="text-sm hover:text-white transition-colors"
                >
                  {t("nav.transparency")}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/contact`}
                  className="text-sm hover:text-white transition-colors"
                >
                  {t("nav.contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Important Links */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-white">
              {t("footer.importantLinks")}
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://www.haryana.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-white transition-colors"
                >
                  {t("footer.govtOfMaharashtra")}
                </a>
              </li>
              <li>
                <a
                  href="https://rural.nic.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-white transition-colors"
                >
                  {t("footer.ruralDevMinistry")}
                </a>
              </li>
              <li>
                <a
                  href="https://nrega.nic.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-white transition-colors"
                >
                  {t("footer.mnrega")}
                </a>
              </li>
              <li>
                <a
                  href="https://pmayg.nic.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-white transition-colors"
                >
                  {t("footer.pmay")}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-6 text-center">
          <p className="text-sm mb-2">
            {t("footer.copyright")}
          </p>
          <p className="text-xs text-slate-400">
            {t("common.poweredBy")}
          </p>
        </div>
      </div>
    </footer>
  );
}
