import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Download,
  Shield,
  Award,
} from "lucide-react";
import { COMPANY } from "@/lib/constants";
import { fetchCategories } from "@/lib/catalog";

export async function Footer() {
  const currentYear = new Date().getFullYear();
  const categories = await fetchCategories();

  return (
    <footer className="border-t border-emerald-900 bg-emerald-800 text-emerald-50">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-4 flex items-center gap-2">
              {/* White knock-out wordmark: the green logo squeezed into a
                  36px white square rendered as an empty box. */}
              <Image
                src="/images/logo-bg-rm.png"
                alt="Pura Vida Natural"
                width={696}
                height={358}
                sizes="160px"
                className="h-auto w-40"
              />
            </div>
            <p className="mb-4 text-sm leading-relaxed text-emerald-100">
              Premium manufacturer and global supplier of natural health
              products, botanical ingredients, herbal extracts, essential oils,
              and nutraceutical ingredients, with {COMPANY.experienceYears}+ years of experience supplying India and export markets.
            </p>
            <div className="flex gap-2">
              <span className="inline-flex items-center gap-1 rounded-md bg-emerald-800 px-2 py-1 text-[10px] font-medium text-white">
                <Shield className="h-3 w-3" /> FSSAI Licensed
              </span>
              <span className="inline-flex items-center gap-1 rounded-md bg-emerald-800 px-2 py-1 text-[10px] font-medium text-white">
                <Award className="h-3 w-3" /> Halal India
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Our Business", href: "/our-business" },
                { label: "Pura Vida Advantage", href: "/advantage" },
                { label: "Facility & Certification", href: "/facility" },
                { label: "Industry", href: "/industry" },
                { label: "Our Products", href: "/products" },
                { label: "Encapsulated Oleoresins", href: "/encapsulated-oleoresins" },
                { label: "Oleoresin Manufacturer India", href: "/oleoresin-manufacturer-india" },
                { label: "Export from India", href: "/herbal-extract-exporter-india" },
                { label: "Standardised Extracts", href: "/standardised-botanical-extracts" },
                { label: "Buyer Guides", href: "/guides" },
                { label: "Selvasoul Fiber Blend (Amazon)", href: "/selvasoul-digestive-fiber-blend" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-emerald-100 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                {/* Was href="#" — a dead link. Points at the real
                    product list PDF in public/. */}
                <a
                  href="/Product List & Certificates/Product List.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-orange-300 transition-colors hover:text-orange-200"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download Catalog
                </a>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Products
            </h4>
            <ul className="space-y-2.5">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/products/${cat.slug}`}
                    className="text-sm text-emerald-100 transition-colors hover:text-white"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-orange-300" />
                <span className="text-sm">{COMPANY.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 flex-shrink-0 text-orange-300" />
                <a
                  href={`tel:${COMPANY.phone}`}
                  className="text-sm transition-colors hover:text-white"
                >
                  {COMPANY.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 flex-shrink-0 text-orange-300" />
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="text-sm transition-colors hover:text-white"
                >
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 flex-shrink-0 text-orange-300" />
                <span className="text-sm">{COMPANY.hours}</span>
              </li>
            </ul>

            {/* Legal */}
            <div className="mt-4 space-y-1 rounded-lg bg-black/20 p-3">
              <p className="text-[11px] text-emerald-100">
                GST: {COMPANY.gst}
              </p>
              {/* IEC removed with the placeholder value — restore this
                  line once COMPANY.iec holds the real code. */}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-emerald-700">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-emerald-100 sm:flex-row sm:px-6">
          <p>&copy; {currentYear} {COMPANY.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>India &amp; Export</span>
            <span className="text-emerald-400">|</span>
            <span>Made in India</span>
            <span className="text-emerald-400">|</span>
            <Link href="/image-credits" className="hover:text-white">
              Image Credits
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
