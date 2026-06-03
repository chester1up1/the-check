"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navigationItems } from "@/shared/config/navigation";
import styled, { css } from "styled-components";

const positions = {
  home: css`
    transform: translate(-9px, -174px) scale(1);

    @media (max-width: 640px) {
      transform: translate(-5px, -152px) scale(1);
    }
  `,
  about: css`
    transform: translate(-98px, -139px) scale(1);

    @media (max-width: 640px) {
      transform: translate(-81px, -121px) scale(1);
    }
  `,
  profile: css`
    transform: translate(-153px, -76px) scale(1);

    @media (max-width: 640px) {
      transform: translate(-132px, -66px) scale(1);
    }
  `,
  followers: css`
    transform: translate(-166px, -8px) scale(1);

    @media (max-width: 640px) {
      transform: translate(-142px, -6px) scale(1);
    }
  `
};

const Nav = styled.nav`
  position: fixed;
  right: 18px;
  bottom: 18px;
  z-index: 50;
  width: 260px;
  height: 260px;
  pointer-events: none;

  @media (max-width: 640px) {
    right: 12px;
    bottom: 12px;
    width: 224px;
    height: 224px;
  }
`;

const absoluteAnchor = css`
  position: absolute;
  right: 0;
  bottom: 0;
`;

const WheelOrbit = styled.div<{ $open: boolean }>`
  ${absoluteAnchor};
  width: 228px;
  height: 228px;
  border: 1px solid rgb(255 255 255 / 36%);
  border-radius: 999px 0 0;
  background: rgb(237 49 124 / 12%);
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  transform: ${({ $open }) => ($open ? "scale(1)" : "scale(0.3)")};
  transform-origin: bottom right;
  backdrop-filter: blur(18px);
  transition: opacity 180ms ease, transform 240ms ease;

  @media (max-width: 640px) {
    width: 198px;
    height: 198px;
  }
`;

const WheelTrigger = styled.button<{ $open: boolean }>`
  ${absoluteAnchor};
  display: grid;
  width: 68px;
  height: 68px;
  place-content: center;
  gap: 5px;
  border: 1px solid rgb(255 255 255 / 55%);
  border-radius: 999px;
  background: rgb(6 13 13 / 72%);
  box-shadow: 0 12px 35px rgb(0 0 0 / 32%);
  color: var(--cream);
  cursor: pointer;
  pointer-events: auto;
  backdrop-filter: blur(20px);
  transform: ${({ $open }) => ($open ? "rotate(45deg)" : "rotate(0deg)")};
  transition: transform 220ms ease, background 220ms ease;

  @media (max-width: 640px) {
    width: 60px;
    height: 60px;
  }
`;

const TriggerLine = styled.span`
  display: block;
  width: 22px;
  height: 2px;
  border-radius: 999px;
  background: currentColor;
`;

const WheelItem = styled(Link)<{ $open: boolean; $active: boolean; $position: keyof typeof positions }>`
  ${absoluteAnchor};
  display: flex;
  width: max-content;
  min-height: 48px;
  align-items: center;
  gap: 8px;
  padding: 7px 10px 7px 7px;
  border: 1px solid rgb(255 255 255 / 56%);
  border-radius: 999px;
  background: ${({ $active }) => ($active ? "rgb(237 49 124 / 82%)" : "rgb(18 25 25 / 76%)")};
  box-shadow: 0 10px 30px rgb(0 0 0 / 24%);
  color: var(--cream);
  font-size: 10px;
  font-weight: 900;
  letter-spacing: 0.12em;
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  pointer-events: ${({ $open }) => ($open ? "auto" : "none")};
  text-transform: uppercase;
  transform: ${({ $open }) => ($open ? "translate(0, 0) scale(1)" : "translate(0, 0) scale(0.4)")};
  transform-origin: bottom right;
  backdrop-filter: blur(18px);
  transition: opacity 180ms ease, transform 240ms ease, background 180ms ease;

  ${({ $open, $position }) => $open && positions[$position]}

  &:hover {
    background: rgb(237 49 124 / 82%);
  }

  @media (max-width: 640px) {
    min-height: 42px;
    padding: 5px 8px 5px 5px;
    font-size: 9px;
  }
`;

const ItemIcon = styled.span`
  display: grid;
  width: 32px;
  height: 32px;
  place-items: center;
  border-radius: 999px;
  background: rgb(243 167 109 / 92%);
  color: var(--cream);
  font-size: 12px;

  @media (max-width: 640px) {
    width: 30px;
    height: 30px;
    font-size: 11px;
  }
`;

export function NavigationWheel() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Nav aria-label="Основна навігація">
      <WheelOrbit aria-hidden="true" $open={isOpen} />
      {navigationItems.map((item) => {
        const isActive = pathname === item.href;
        const itemPosition = item.href === "/" ? "home" : item.href.slice(1);

        return (
          <WheelItem
            aria-current={isActive ? "page" : undefined}
            href={item.href}
            key={item.href}
            onClick={() => setIsOpen(false)}
            $active={isActive}
            $open={isOpen}
            $position={itemPosition as keyof typeof positions}
            tabIndex={isOpen ? 0 : -1}
          >
            <ItemIcon>{item.icon}</ItemIcon>
            <span>{item.label}</span>
          </WheelItem>
        );
      })}
      <WheelTrigger
        aria-expanded={isOpen}
        aria-label={isOpen ? "Закрити меню" : "Відкрити меню"}
        onClick={() => setIsOpen((currentValue) => !currentValue)}
        $open={isOpen}
        type="button"
      >
        <TriggerLine />
        <TriggerLine />
        <TriggerLine />
      </WheelTrigger>
    </Nav>
  );
}
