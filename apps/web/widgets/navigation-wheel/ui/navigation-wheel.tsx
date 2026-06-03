"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navigationItems } from "@/shared/config/navigation";

export function NavigationWheel() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav aria-label="Основна навігація" className={`navigation-wheel ${isOpen ? "is-open" : ""}`}>
      <div aria-hidden="true" className="wheel-orbit" />
      {navigationItems.map((item) => {
        const isActive = pathname === item.href;

        return (
          <Link
            aria-current={isActive ? "page" : undefined}
            className={`wheel-item ${item.position} ${isActive ? "is-active" : ""}`}
            href={item.href}
            key={item.href}
            onClick={() => setIsOpen(false)}
            tabIndex={isOpen ? 0 : -1}
          >
            <span className="wheel-item-icon">{item.icon}</span>
            <span className="wheel-item-label">{item.label}</span>
          </Link>
        );
      })}
      <button
        aria-expanded={isOpen}
        aria-label={isOpen ? "Закрити меню" : "Відкрити меню"}
        className="wheel-trigger"
        onClick={() => setIsOpen((currentValue) => !currentValue)}
        type="button"
      >
        <span className="wheel-trigger-line" />
        <span className="wheel-trigger-line" />
        <span className="wheel-trigger-line" />
      </button>
    </nav>
  );
}
