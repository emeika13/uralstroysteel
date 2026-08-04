"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const navigation = [
  { name: "Компания", href: "#about" },
  { name: "Компетенции", href: "#services" },
  { name: "Проекты", href: "#projects" },
  { name: "Контакты", href: "#contacts" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
        isScrolled
          ? "px-3 pt-2 sm:px-4 sm:pt-3"
          : "px-3 pt-3 sm:px-5 sm:pt-5"
      }`}
    >
      <div
        className={`mx-auto max-w-[1540px] rounded-[22px] border transition-all duration-500 ${
          isScrolled
            ? "border-white/10 bg-[#0b1320]/90 shadow-[0_16px_50px_rgba(0,0,0,0.35)] backdrop-blur-2xl"
            : "border-white/10 bg-[#101722]/75 shadow-[0_12px_40px_rgba(0,0,0,0.25)] backdrop-blur-xl"
        }`}
      >
        <div
          className={`flex items-center justify-between px-4 transition-all duration-500 sm:px-6 lg:px-10 ${
            isScrolled
              ? "h-[64px] sm:h-[72px]"
              : "h-[72px] sm:h-[86px]"
          }`}
        >
          <Link
            href="/"
            className="flex items-center gap-5"
            onClick={closeMenu}
          >
            <Image
              src="/logo--new.png"
              alt="УСС"
              width={240}
              height={120}
              className={`w-auto object-contain transition-all duration-500 ${
                isScrolled
                  ? "h-[45px] sm:h-[62px]"
                  : "h-[52px] sm:h-[80px]"
              }`}
              priority
            />

            <div className="hidden border-l border-white/15 pl-5 sm:block">
              <div className="text-lg font-semibold text-white">
                УралСтройСталь
              </div>

              <div className="mt-1 text-sm text-white/55">
                Инженерно-строительная компания
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-10 lg:flex">
            {navigation.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.1 + index * 0.08,
                  duration: 0.5,
                }}
              >
                <Link
                  href={item.href}
                  className="group relative text-[15px] text-white/75 transition-colors duration-300 hover:text-white"
                >
                  {item.name}

                  <span className="absolute -bottom-2 left-0 h-px w-0 bg-[#f36f21] transition-all duration-300 group-hover:w-full" />
                </Link>
              </motion.div>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="#contacts"
              className="group hidden items-center gap-4 rounded-2xl bg-[#f36f21] px-6 py-4 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ff7b2b] hover:shadow-[0_15px_35px_rgba(243,111,33,0.3)] sm:flex"
              onClick={closeMenu}
            >
              Обсудить проект

              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>

            <button
              type="button"
              aria-label={
                isMenuOpen ? "Закрыть мобильное меню" : "Открыть мобильное меню"
              }
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen((current) => !current)}
              className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border border-white/15 bg-white/[0.04] text-white transition-colors hover:bg-white/[0.08] lg:hidden"
            >
              <span className="relative block h-5 w-6">
                <span
                  className={`absolute left-0 top-0 h-[2px] w-6 rounded-full bg-white transition-all duration-300 ${
                    isMenuOpen ? "translate-y-[9px] rotate-45" : ""
                  }`}
                />

                <span
                  className={`absolute left-0 top-[9px] h-[2px] w-6 rounded-full bg-white transition-all duration-300 ${
                    isMenuOpen ? "opacity-0" : "opacity-100"
                  }`}
                />

                <span
                  className={`absolute left-0 top-[18px] h-[2px] w-6 rounded-full bg-white transition-all duration-300 ${
                    isMenuOpen ? "-translate-y-[9px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        <div
          className={`overflow-hidden transition-all duration-500 lg:hidden ${
            isMenuOpen
              ? "max-h-[430px] border-t border-white/10 opacity-100"
              : "max-h-0 border-t border-transparent opacity-0"
          }`}
        >
          <nav className="flex flex-col px-6 pb-6 pt-4">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={closeMenu}
                className="border-b border-white/10 py-4 text-base text-white/75 transition-colors hover:text-white"
              >
                {item.name}
              </Link>
            ))}

            <Link
              href="#contacts"
              onClick={closeMenu}
              className="mt-5 flex items-center justify-between rounded-2xl bg-[#f36f21] px-6 py-4 font-medium text-white transition-colors hover:bg-[#ff7b2b] sm:hidden"
            >
              Обсудить проект
              <span>→</span>
            </Link>
          </nav>
        </div>
      </div>
    </motion.header>
  );
}