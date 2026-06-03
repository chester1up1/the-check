"use client";

import { Activity, Disc3, Home, Orbit, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigationItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/about", label: "About", icon: Orbit },
  { href: "/profile", label: "Profile", icon: Disc3 },
  { href: "/followers", label: "Followers", icon: Users }
];

export function NavigationWheel() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary navigation" className="signal-dock reveal-up">
      <div className="signal-dock__brand">
        <div aria-hidden="true" className="signal-dock__logo">
          <Activity size={18} />
        </div>
        <div>
          <span className="signal-dock__title">The Check</span>
          <span className="signal-dock__subtitle">Cross-platform music routing</span>
        </div>
      </div>

      <div className="signal-dock__links">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              aria-current={isActive ? "page" : undefined}
              className={`signal-dock__link ${isActive ? "is-active" : ""}`}
              href={item.href}
              key={item.href}
            >
              <Icon size={16} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>

      <div className="signal-dock__status">
        <span className="signal-dot" />
        <span>Live routing</span>
      </div>
    </nav>
  );
}
