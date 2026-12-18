"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowDownToLine,
  ArrowLeftRight,
  ArrowRight,
  Bitcoin,
  Gift,
  Gem,
  Newspaper,
  Users,
  WalletCards,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { LanguageCode } from "@/lib/i18n/languages";

type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};

type WelcomeCopy = {
  welcome: string;
  tagline: string;
  login: string;
  createAccount: string;
  services: Service[];
};

const copy: Record<LanguageCode, WelcomeCopy> = {
  en: {
    welcome: "Welcome to MooGold",
    tagline: "Grow your money. Own your future.",
    login: "Log in",
    createAccount: "Create account",
    services: [
      {
        title: "Personal Wallet",
        description: "Manage your money in one place.",
        icon: WalletCards,
      },
      {
        title: "Buy & Sell Gold",
        description: "Access MooGold's gold services.",
        icon: Gem,
      },
      {
        title: "Crypto",
        description: "Access crypto services.",
        icon: Bitcoin,
      },
      {
        title: "Gift Cards",
        description: "Redeem gift cards.",
        icon: Gift,
      },
      {
        title: "Wealth Box Deposit",
        description: "Explore Wealth Box and deposit services.",
        icon: ArrowDownToLine,
      },
      {
        title: "Referrals",
        description: "Invite friends and earn rewards.",
        icon: Users,
      },
      {
        title: "Financial News",
        description: "Keep up with financial news.",
        icon: Newspaper,
      },
      {
        title: "Money Transfers",
        description: "Explore available money services.",
        icon: ArrowLeftRight,
      },
    ],
  },
  fil: {
    welcome: "Maligayang pagdating sa MooGold",
    tagline: "Palaguin ang iyong pera. Ihanda ang iyong kinabukasan.",
    login: "Mag-log in",
    createAccount: "Gumawa ng account",
    services: [
      {
        title: "Personal Wallet",
        description: "Pamahalaan ang iyong pera sa isang lugar.",
        icon: WalletCards,
      },
      {
        title: "Buy & Sell Gold",
        description: "Gamitin ang mga serbisyo ng ginto ng MooGold.",
        icon: Gem,
      },
      {
        title: "Crypto",
        description: "Tingnan ang mga serbisyong crypto.",
        icon: Bitcoin,
      },
      {
        title: "Gift Cards",
        description: "Bumili at magbenta ng gift cards.",
        icon: Gift,
      },
      {
        title: "Wealth Box Deposit",
        description: "Tingnan ang Wealth Box at mga deposit service.",
        icon: ArrowDownToLine,
      },
      {
        title: "Referrals",
        description: "Mag-imbita ng kaibigan at kumita ng rewards.",
        icon: Users,
      },
      {
        title: "Financial News",
        description: "Subaybayan ang mga balitang pinansyal.",
        icon: Newspaper,
      },
      {
        title: "Money Transfers",
        description: "Tingnan ang mga available na serbisyong pinansyal.",
        icon: ArrowLeftRight,
      },
    ],
  },
  ms: {
    welcome: "Selamat datang ke MooGold",
    tagline: "Kembangkan wang anda. Bina masa depan anda.",
    login: "Log masuk",
    createAccount: "Cipta akaun",
    services: [
      {
        title: "Dompet Peribadi",
        description: "Urus wang anda di satu tempat.",
        icon: WalletCards,
      },
      {
        title: "Beli & Jual Emas",
        description: "Gunakan perkhidmatan emas MooGold.",
        icon: Gem,
      },
      {
        title: "Kripto",
        description: "Akses perkhidmatan kripto.",
        icon: Bitcoin,
      },
      {
        title: "Kad Hadiah",
        description: "Beli dan jual kad hadiah.",
        icon: Gift,
      },
      {
        title: "Wealth Box Deposit",
        description: "Terokai perkhidmatan Wealth Box dan deposit.",
        icon: ArrowDownToLine,
      },
      {
        title: "Rujukan",
        description: "Jemput rakan dan dapatkan ganjaran.",
        icon: Users,
      },
      {
        title: "Berita Kewangan",
        description: "Ikuti berita kewangan terkini.",
        icon: Newspaper,
      },
      {
        title: "Pemindahan Wang",
        description: "Terokai perkhidmatan wang yang tersedia.",
        icon: ArrowLeftRight,
      },
    ],
  },
  zh: {
    welcome: "欢迎来到 MooGold",
    tagline: "让财富增长，创造美好未来。",
    login: "登录",
    createAccount: "创建账户",
    services: [
      {
        title: "个人钱包",
        description: "在一个地方管理您的资金。",
        icon: WalletCards,
      },
      {
        title: "黄金买卖",
        description: "使用 MooGold 黄金服务。",
        icon: Gem,
      },
      {
        title: "加密货币",
        description: "使用加密货币相关服务。",
        icon: Bitcoin,
      },
      {
        title: "礼品卡",
        description: "购买和出售礼品卡。",
        icon: Gift,
      },
      {
        title: "财富盒存款",
        description: "了解财富盒和存款服务。",
        icon: ArrowDownToLine,
      },
      {
        title: "推荐奖励",
        description: "邀请朋友并获得奖励。",
        icon: Users,
      },
      {
        title: "财经新闻",
        description: "了解最新财经资讯。",
        icon: Newspaper,
      },
      {
        title: "资金转账",
        description: "了解可用的资金服务。",
        icon: ArrowLeftRight,
      },
    ],
  },
};

export default function InstalledWelcomeScreen({
  initialLanguage = "en",
}: {
  initialLanguage?: LanguageCode;
}) {
  const language = copy[initialLanguage] ? initialLanguage : "en";
  const content = copy[language];
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion || isPaused) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % content.services.length);
    }, 3200);

    return () => window.clearInterval(interval);
  }, [content.services.length, isPaused]);

  const service = content.services[activeIndex];
  const ServiceIcon = service.icon;
  const formattedIndex = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(content.services.length).padStart(2, "0");

  return (
    <main className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#05140e] text-white selection:bg-[#d5b56e]/30 selection:text-white">
      {/* Subtle architectural grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#1f6f4f_1px,transparent_1px)] opacity-20 [background-size:28px_28px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_20%,#000_25%,transparent_100%)]"
      />

      {/* Ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#169b67]/20 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-[#d5b56e]/12 blur-[95px]"
      />

      <div className="relative mx-auto flex w-full max-w-md flex-1 flex-col justify-between px-5 pb-[max(1.75rem,env(safe-area-inset-bottom))] pt-[max(2rem,env(safe-area-inset-top))] sm:justify-center sm:gap-10 sm:px-6 sm:py-12">
        {/* Top Brand Header */}
        <header className="flex items-center justify-center sm:justify-start">
          <div className="relative flex items-center gap-3">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-2xl bg-[#d5b56e]/25 blur-md"
              />
              <Image
                src="/images/moogold-logo.png"
                alt="MooGold logo"
                width={160}
                height={160}
                priority
                className="relative h-12 w-12 rounded-2xl border border-white/10 object-contain shadow-[0_10px_28px_rgba(0,0,0,0.45)] sm:h-14 sm:w-14"
              />
            </div>
            <span className="text-xl font-bold tracking-[-0.03em] text-white">
              Moo<span className="text-[#e2c278]">Gold</span>
            </span>
          </div>
        </header>

        {/* Feature Showcase Card */}
        <section
          aria-label="MooGold services"
          className="my-6 sm:my-0"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <div
            className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-gradient-to-b from-white/[0.075] to-white/[0.025] p-5 shadow-[0_20px_50px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-6"
            aria-live="polite"
            aria-atomic="true"
          >
            {/* Top hairline highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#e2c278]/40 to-transparent"
            />

            <div className="flex items-start justify-between gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#e2c278]/25 bg-gradient-to-br from-[#e2c278]/20 to-[#138a5d]/10 text-[#ecd399] shadow-inner">
                <ServiceIcon className="h-5 w-5" strokeWidth={1.85} />
              </div>

              <span className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 font-mono text-[11px] font-medium tracking-wider text-white/55">
                {formattedIndex} / {formattedTotal}
              </span>
            </div>

            <div
              key={service.title}
              className="mt-5 transition-all duration-300 ease-out"
            >
              <h2 className="text-lg font-semibold tracking-[-0.02em] text-white">
                {service.title}
              </h2>
              <p className="mt-1.5 min-h-[2.5rem] text-sm leading-5 text-white/60">
                {service.description}
              </p>
            </div>

            {/* Pagination dots inside card */}
            <div
              className="mt-5 flex items-center gap-1.5"
              aria-label="Choose a service slide"
            >
              {content.services.map((item, index) => {
                const isActive = activeIndex === index;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Show ${item.title}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-7 bg-gradient-to-r from-[#d5b56e] to-[#f0d89e]"
                        : "w-1.5 bg-white/20 hover:bg-white/40"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </section>

        {/* Bottom Copy + Primary/Secondary Actions */}
        <section className="flex flex-col">
          <div className="text-center sm:text-left">
            <h1 className="text-[2rem] font-bold leading-[1.12] tracking-[-0.035em] text-white sm:text-4xl">
              {content.welcome}
            </h1>
            <p className="mt-2.5 text-[15px] leading-6 text-white/65">
              {content.tagline}
            </p>
          </div>

          <div className="mt-7 flex flex-col gap-3">
            <Link
              href="/register"
              className="group relative flex h-14 w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-[#cfa959] via-[#e3c782] to-[#cfa959] px-5 text-[15px] font-bold text-[#0e2017] shadow-[0_10px_30px_rgba(213,181,110,0.22)] transition-all duration-200 hover:brightness-105 active:scale-[0.985]"
            >
              <span>{content.createAccount}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={2.4}
              />
            </Link>

            <Link
              href="/login"
              className="flex h-14 w-full items-center justify-center rounded-2xl border border-white/15 bg-white/[0.05] px-5 text-[15px] font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-white/25 hover:bg-white/[0.09] active:scale-[0.985]"
            >
              {content.login}
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
