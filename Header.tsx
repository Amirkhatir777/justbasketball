"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV_LINKS = [
  { href: "/", label: "خانه" },
  { href: "/teams", label: "تیم‌ها" },
  { href: "/players", label: "بازیکنان" },
  { href: "/transfers", label: "نقل و انتقالات" },
  { href: "/women", label: "بانوان" },
  { href: "/fantasy", label: "فانتزی" },
  { href: "/quiz", label: "کوئیز" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header>
      <div className="nav-wrap">
        <Link href="/" className="logo">
          <span className="logo-mark" />
          جاست بسکتبال
        </Link>

        <nav className={open ? "mobile-open" : ""}>
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={pathname === link.href ? "active" : ""}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          className="menu-btn"
          aria-label="باز کردن منو"
          onClick={() => setOpen((v) => !v)}
        >
          ☰
        </button>
      </div>

      {open && (
        <div className="mobile-menu">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
