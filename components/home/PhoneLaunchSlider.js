"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import Link from "next/link";
import Marquee from "react-fast-marquee";
import { ArrowLeft, ArrowRight } from "lucide-react";

import "swiper/css";
import "swiper/css/autoplay";

import HomeBannerLogo2 from "@/public/assets/home-banner-logo-2.svg";
import HomeBannerLogo3 from "@/public/assets/home-banner-logo-3.svg";
import HomeBannerLogo4 from "@/public/assets/home-banner-logo-4.svg";
import HomeBannerLogo5 from "@/public/assets/home-banner-logo-5.svg";
import HomeBannerLogo6 from "@/public/assets/home-banner-logo-6.svg";
import HomeBannerLogo7 from "@/public/assets/home-banner-logo-7.svg";
import HomeBannerLogo8 from "@/public/assets/home-banner-logo-8.svg";
import CommonImage from "../common/CommonImage";

const slides = [
  {
    key: "iphone-duo",
    dark: false,
    badge: "NOW SHIPPING",
    badgeText: "iPhone Duo — in stock for teams",
    title: <>Two screens.</>,
    highlight: "More done.",
    description:
      "Bulk orders for iPhone Duo with deployment, device enrollment and lifecycle support handled end to end by Connexions.",
    primary: { label: "Request bulk pricing", href: "/contact-us" },
    secondary: { label: "Explore iPhone Duo", href: "/iphone-duo" },
    image: "/assets/banner-1.png",
    alt: "iPhone Duo",
  },
  {
    key: "macbook-neo",
    dark: false,
    badge: "SWITCH TO MAC",
    badgeText: "MacBook Neo — built for business",
    title: <>Switch to Mac.</>,
    highlight: "Skip the hassle.",
    description:
      "MacBook Neo pairs everyday power with an approachable price. Our Switch to Mac Program covers migration, setup and training.",
    primary: { label: "Start your switch", href: "/contact-us" },
    secondary: { label: "Explore MacBook Neo", href: "/macbook-neo" },
    image: "/assets/banner-2.png",
    alt: "MacBook Neo",
  },
  {
    key: "m6",
    dark: true,
    badge: "M6",
    badgeText: "MacBook Pro M6 and iMac M6 are here",
    title: (
      <>
        <span className="text-[#B4A2F5]">M6</span> is here.
      </>
    ),
    highlight: "Your fleet, faster.",
    description:
      "Refresh your fleet with iMac M6 and MacBook Pro M6. Trade-in of existing devices, deployment and AppleCare for Enterprise in one plan.",
    primary: { label: "Plan a fleet refresh", href: "/contact-us" },
    secondary: { label: "Compare M6 Macs", href: "/mackbook_pro_m6" },
    image: "/assets/banner-3.png",
    alt: "MacBook Pro M6",
  },
];

const trustPoints = [
  "Apple Authorized Reseller",
  "20+ years in enterprise IT",
  "24/7 enterprise support",
];

const partners = [
  { name: "Apple Business Partner", logo: HomeBannerLogo2 },
  { name: "Samsung", logo: HomeBannerLogo3 },
  { name: "Canon", logo: HomeBannerLogo4 },
  { name: "Logitech", logo: HomeBannerLogo5 },
  { name: "Microsoft", logo: HomeBannerLogo6 },
  { name: "Asus", logo: HomeBannerLogo7 },
  { name: "Phillips", logo: HomeBannerLogo8 },
  { name: "Samsung", logo: HomeBannerLogo3 },
  { name: "Canon", logo: HomeBannerLogo4 },
  { name: "Logitech", logo: HomeBannerLogo5 },
  { name: "Microsoft", logo: HomeBannerLogo6 },
  { name: "Asus", logo: HomeBannerLogo7 },
  { name: "Phillips", logo: HomeBannerLogo8 },
];

const pad = (n) => String(n).padStart(2, "0");

function HeroSlide({ slide }) {
  const { dark } = slide;
  return (
    <div className={`hero-slide w-full px-4 sm:px-8 lg:px-20 ${dark ? "bg-black" : "bg-white"}`}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-6 md:gap-4 min-h-[560px] pt-10 pb-28 md:py-0">
        {/* Copy */}
        <div className="font-inter flex flex-col items-start text-left min-w-0 md:py-14">
          <div
            className={`inline-flex items-center gap-3 rounded-full border p-1 pr-4 mb-8 ${
              dark ? "bg-[#111] border-[#2A2A2A]" : "bg-[#F5F5F5] border-[#E5E5E5]"
            }`}
          >
            <span
              className={`rounded-full px-3 py-1 text-xs md:text-sm font-semibold tracking-wide ${
                dark ? "bg-white text-black" : "bg-[#8DC63F] text-[#1A2E05]"
              }`}
            >
              {slide.badge}
            </span>
            <span className={`text-sm md:text-[15px] ${dark ? "text-white" : "text-[#1A1A1A]"}`}>
              {slide.badgeText}
            </span>
          </div>

          <h1
            className={`font-semibold tracking-tight leading-[1.05] text-[40px] sm:text-5xl lg:text-[64px] mb-6 ${
              dark ? "text-white" : "text-[#0A0A0A]"
            }`}
          >
            {slide.title}
            <br />
            <span className={dark ? "text-white" : "text-[#4E8A1F]"}>{slide.highlight}</span>
          </h1>

          <p
            className={`text-base md:text-lg leading-relaxed max-w-[520px] mb-8 ${
              dark ? "text-[#A1A1A1]" : "text-[#555]"
            }`}
          >
            {slide.description}
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            <Link
              href={slide.primary.href}
              className={`rounded-full px-7 py-3.5 text-sm md:text-base font-medium transition-opacity hover:opacity-85 ${
                dark ? "bg-white text-black" : "bg-[#0A0A0A] text-white"
              }`}
            >
              {slide.primary.label}
            </Link>
            <Link
              href={slide.secondary.href}
              className={`inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-sm md:text-base font-medium transition-colors ${
                dark
                  ? "border-[#3A3A3A] text-white hover:bg-white/10"
                  : "border-[#D4D4D4] text-[#0A0A0A] hover:bg-black/5"
              }`}
            >
              {slide.secondary.label}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <ul className="flex flex-wrap gap-x-7 gap-y-2">
            {trustPoints.map((point) => (
              <li
                key={point}
                className={`flex items-center gap-2 text-xs md:text-sm ${
                  dark ? "text-[#8A8A8A]" : "text-[#666]"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${dark ? "bg-[#B4A2F5]" : "bg-[#4E8A1F]"}`}
                />
                {point}
              </li>
            ))}
          </ul>
        </div>

        {/* Image */}
        <div className="flex items-center justify-center md:justify-end self-stretch min-w-0">
          <img
            src={slide.image}
            alt={slide.alt}
            className="w-full max-w-[720px] h-auto max-h-[560px] object-contain"
          />
        </div>
      </div>
    </div>
  );
}

export default function PhoneLaunchSlider() {
  const [swiper, setSwiper] = useState(null);
  const [active, setActive] = useState(0);
  const dark = slides[active].dark;
  const total = slides.length;

  return (
    <div className="py-0">
      <div className="relative">
        <Swiper
          modules={[Autoplay]}
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          loop={true}
          speed={700}
          onSwiper={setSwiper}
          onSlideChange={(s) => setActive(s.realIndex)}
          className="home-launch-slider w-full"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.key}>
              <HeroSlide slide={slide} />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Slider controls */}
        <div className="absolute inset-x-0 bottom-6 md:bottom-8 z-10 pointer-events-none px-4 sm:px-8 lg:px-20">
          <div className="max-w-7xl mx-auto flex justify-center md:justify-end">
            <div
              className={`pointer-events-auto flex items-center gap-4 rounded-full border pl-5 pr-2 py-2 backdrop-blur transition-colors ${
                dark ? "bg-[#111]/90 border-[#2A2A2A]" : "bg-white/90 border-[#E5E5E5]"
              }`}
            >
              <span className={`text-sm font-medium tabular-nums ${dark ? "text-white" : "text-black"}`}>
                {pad(active + 1)}
              </span>
              <div className="flex items-center gap-1.5">
                {slides.map((s, i) => (
                  <button
                    key={s.key}
                    type="button"
                    aria-label={`Go to slide ${i + 1}`}
                    onClick={() => swiper?.slideToLoop(i)}
                    className={`h-[3px] rounded-full transition-all duration-300 ${
                      i === active
                        ? `w-9 ${dark ? "bg-white" : "bg-black"}`
                        : `w-4 ${dark ? "bg-[#3A3A3A]" : "bg-[#D9D9D9]"}`
                    }`}
                  />
                ))}
              </div>
              <span className={`text-sm tabular-nums ${dark ? "text-[#6B6B6B]" : "text-[#A3A3A3]"}`}>
                {pad(total)}
              </span>
              <div className="flex items-center gap-2 ml-2">
                {[
                  { label: "Previous slide", Icon: ArrowLeft, go: () => swiper?.slidePrev() },
                  { label: "Next slide", Icon: ArrowRight, go: () => swiper?.slideNext() },
                ].map(({ label, Icon, go }) => (
                  <button
                    key={label}
                    type="button"
                    aria-label={label}
                    onClick={go}
                    className={`w-11 h-11 rounded-full border flex items-center justify-center transition-colors ${
                      dark
                        ? "border-[#3A3A3A] text-white hover:bg-white/10"
                        : "border-[#E0E0E0] text-black hover:bg-black/5"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Partners */}
      <div className="px-4 sm:px-8 lg:px-20">
        <div className="flex flex-col py-10 lg:flex-row lg:items-center lg:gap-6 max-w-7xl mx-auto">
          <h2 className="text-lg md:text-2xl font-normal text-primary whitespace-nowrap mb-4 lg:mb-0">
            Our Partners
          </h2>
          <Marquee>
            {partners.map((partner, index) => (
              <div
                key={`${partner.name}-${index}`}
                className="flex items-center justify-center w-40 h-18 bg-[#F2F4F6] rounded-2xl border border-[#E1E4EB] mx-4"
              >
                <div className="w-32 h-14 object-contain px-4 bg-white border border-[#E6E9EE] rounded-xl flex items-center justify-center">
                  <CommonImage
                    src={partner.logo.src || partner.logo}
                    alt={partner.name}
                    className="w-auto h-14 object-contain rounded-2xl"
                  />
                </div>
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </div>
  );
}
