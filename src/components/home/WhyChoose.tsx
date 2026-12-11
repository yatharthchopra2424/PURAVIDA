"use client";

import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { Award, Leaf, FlaskConical, Globe, ShieldCheck, Headset } from "lucide-react";
import { whyChooseFeatures } from "@/data/navigation";
import { MagneticWrapper } from "@/components/ui/MagneticWrapper";
import { SpotlightCard } from "@/components/motion/SpotlightCard";

const iconMap: Record<string, React.ReactNode> = {
  award: <Award className="h-6 w-6" />,
  leaf: <Leaf className="h-6 w-6" />,
  flask: <FlaskConical className="h-6 w-6" />,
  globe: <Globe className="h-6 w-6" />,
  "shield-check": <ShieldCheck className="h-6 w-6" />,
  headset: <Headset className="h-6 w-6" />,
};

export function WhyChoose() {
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardsRef.current) return;
    const cards = cardsRef.current.querySelectorAll(".feature-card");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.fromTo(
              cards,
              { y: 40, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.6,
                stagger: 0.1,
                ease: "power3.out",
                force3D: true,
                onComplete: () => {
                  cards.forEach((card) => {
                    (card as HTMLElement).style.willChange = "auto";
                  });
                },
              }
            );
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1, rootMargin: "50px" }
    );

    observer.observe(cardsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-black tracking-tight sm:text-3xl lg:text-4xl text-emerald-600">
            More Than a Supplier—A Strategic Partner.
          </h2>
          <p className="mt-3 text-sm text-gray-600 sm:text-base">
            We Go to the Grassroots so You Reach the Global Standard.
          </p>
        </div>

        <div ref={cardsRef}>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-5">
            {whyChooseFeatures.map((feature) => (
              <MagneticWrapper
                key={feature.title}
                strength={0.15}
                className="h-full w-full"
              >
                <SpotlightCard
                  glow="rgba(207, 161, 83, 0.16)"
                  className="feature-card group cursor-pointer h-full rounded-2xl border bg-white p-4 opacity-0 transition-all duration-300 hover:-translate-y-1 sm:p-6"
                  style={{ willChange: "transform, opacity", borderColor: "#cfe0c4", boxShadow: "0 10px 24px -12px rgba(60, 100, 40, 0.35)" }}
                >
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-50 text-emerald transition-colors group-hover:bg-emerald group-hover:text-white sm:mb-4 sm:h-12 sm:w-12">
                    {iconMap[feature.icon]}
                  </div>
                  <h3 className="mb-1.5 text-base font-bold text-emerald-800 sm:text-lg">
                    {feature.title}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-gray-600 sm:text-sm">
                    {feature.description}
                  </p>
                </SpotlightCard>
              </MagneticWrapper>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
