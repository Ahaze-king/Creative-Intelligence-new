"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart2, Wand2, Search, Bell, Settings, ChevronDown } from "lucide-react";

export default function Header() {
  const pathname = usePathname();

  // Builder has its own full header — hide the global one
  if (pathname.startsWith("/builder")) return null;

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Data Management", href: "#" },
    { label: "Planning", href: "#" },
    { label: "Analytics", href: "#" },
    { label: "Content Intelligence", href: "/", active: true },
  ];

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 h-12 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            {/* Salesforce cloud logo — exact SVG from SLDS Figma */}
            <svg viewBox="0 0 61 42" className="h-7 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" clipRule="evenodd" d="M25.524 4.65374C27.5144 2.6759 30.2073 1.39612 33.2514 1.39612C37.2322 1.39612 40.7447 3.60665 42.618 6.86427C44.2572 6.16621 46.0134 5.70083 47.8868 5.70083C55.1459 5.70083 61 11.518 61 18.7313C61 25.9446 55.1459 31.7618 47.8868 31.7618C46.9501 31.7618 46.1305 31.6454 45.3109 31.5291C43.6718 34.4377 40.5106 36.4155 36.881 36.4155C35.3589 36.4155 33.9539 36.0665 32.666 35.4848C31.0269 39.3241 27.1631 42 22.5969 42C17.9136 42 13.8157 39.0914 12.2937 34.903C11.5912 35.0194 10.8887 35.1357 10.1862 35.1357C4.56622 35.1357 0 30.5983 0 25.0139C0 21.2909 1.9904 18.0332 5.03455 16.2881C4.44914 14.892 4.09789 13.2632 4.09789 11.6343C4.09789 5.23546 9.3666 0 15.9232 0C20.0211 0.116343 23.4165 1.8615 25.524 4.65374" fill="#00A1E0"/>
            </svg>
            <span className="font-semibold text-gray-800 text-sm">Marketing Intelligence</span>
          </div>
          <nav className="hidden md:flex items-center gap-1 ml-4">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-1 px-3 py-1.5 rounded text-sm transition-colors ${
                  item.active
                    ? "text-brand-500 font-medium bg-brand-50"
                    : "text-gray-600 hover:text-gray-800 hover:bg-gray-50"
                }`}
              >
                {item.label}
                {item.label === "Content Intelligence" && (
                  <span className="ml-1 flex items-center gap-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-ai-500 animate-pulse" />
                    <ChevronDown className="w-3 h-3 text-gray-400" />
                  </span>
                )}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative hidden sm:block">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              className="pl-8 pr-3 py-1.5 text-xs border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-brand-500 w-48"
            />
          </div>
          <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 relative">
            <Bell className="w-4 h-4" />
            <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-ai-500 rounded-full" />
          </button>
          <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500">
            <Settings className="w-4 h-4" />
          </button>
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-brand-500 to-ai-500 flex items-center justify-center text-white text-xs font-bold">
            RS
          </div>
        </div>
      </div>

      {/* Sub-nav breadcrumb for non-home pages */}
      {pathname !== "/" && (
        <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 text-xs text-gray-500">
          <Link href="/" className="hover:text-brand-500 flex items-center gap-1">
            <BarChart2 className="w-3.5 h-3.5" />
            Content Intelligence
          </Link>
          <span>/</span>
          {pathname.startsWith("/creative") && (
            <>
              <Link href="/" className="hover:text-brand-500">All Creatives</Link>
              <span>/</span>
              <span className="text-gray-700 font-medium">Creative Detail</span>
            </>
          )}
          {pathname.startsWith("/builder") && (
            <>
              <Link href="/" className="hover:text-brand-500">All Creatives</Link>
              <span>/</span>
              <span className="text-gray-700 flex items-center gap-1">
                <Wand2 className="w-3.5 h-3.5 text-ai-500" />
                <span className="ai-gradient-text font-medium">Creative Studio</span>
              </span>
            </>
          )}
        </div>
      )}
    </header>
  );
}
