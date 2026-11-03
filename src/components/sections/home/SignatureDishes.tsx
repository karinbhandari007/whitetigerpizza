"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { signatureDishImages } from "@/data/images";
import { gsap, useGSAP } from "@/lib/gsap-config";
import { NO_PREFERENCE_QUERY, ease } from "@/lib/animation";
import { SectionHeading } from "@/components/ui/SectionHeading";

const dishes = [
  {
    key: "pizzas",
    title: "Butter Chicken Pizza",
    img: "https://slice-menu-assets-prod.imgix.net/production/55361858-0814-4edd-8ca1-3c65a2c9198f/1790843173_628b07e8f4?fit=crop&w=4000&h=2500",
    description: `Creamy Butter Sauce, Butter Chicken, Cilantro, Mozzarella Cheese. From $13.99`,
  },
  {
    key: "curries",
    title: "Butter Chicken",
    img: "https://slice-menu-assets-prod.imgix.net/production/55361858-0814-4edd-8ca1-3c65a2c9198f/1790843167_37eaa11c31?fit=crop&w=4000&h=2500",
    description:
      "A White Tiger signature: Chicken simmered in a creamy tomato-based sauce. $18.99",
  },
  {
    key: "chefSpecials",
    title: "Butter Chicken Momo",
    img: "https://slice-menu-assets-prod.imgix.net/production/55361858-0814-4edd-8ca1-3c65a2c9198f/1790843168_454bcbdc49?fit=crop&w=4000&h=2500",
    description:
      "Phenomenal, buttered pan-fried dumplings slowly Simmered in creamy butter sauce. $14.99",
  },
  {
    key: "freshIngredients",
    title: "Lamb Tikka Pizza",
    img: "https://slice-menu-assets-prod.imgix.net/production/55361858-0814-4edd-8ca1-3c65a2c9198f/1790843174_5897179827?fit=crop&w=4000&h=2500",
    description:
      "Tikka masala sauce, soft tender lamb meat, onion, green pepper, garnish with cilantro. From $16.99",
  },
  {
    key: "houseFavorites",
    title: "Steam Momo (dumpling)",
    img: "https://slice-menu-assets-prod.imgix.net/production/55361858-0814-4edd-8ca1-3c65a2c9198f/1790843165_36d0c0cae3?fit=crop&w=4000&h=2500",
    description:
      "Freshly made filling with chicken, veggies perfectly steamed to retain juiciness. From $12.99.",
  },
] as const;

export function SignatureDishes() {
  const listRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!listRef.current) return;
      const rows = Array.from(listRef.current.children);
      const mm = gsap.matchMedia();

      mm.add(NO_PREFERENCE_QUERY, () => {
        rows.forEach((row, i) => {
          // alternating entrance direction, as though each dish were set
          // down from a different side of the table
          const fromX = i % 2 === 0 ? -48 : 48;
          gsap.set(row, { opacity: 0, x: fromX, y: 16 });
          gsap.to(row, {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 1,
            ease: ease.out,
            scrollTrigger: {
              trigger: row,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: listRef },
  );

  return (
    <section className="relative overflow-hidden bg-charcoal-900 py-28 lg:py-36">
      <Image
        src="/background-tiger.png"
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="pointer-events-none object-cover object-[left_bottom] opacity-[0.08] sm:object-bottom"
      />
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 lg:grid-cols-12 lg:gap-8 lg:px-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="From Our Kitchen"
              title="The dishes everyone comes back for."
              subtitle="A first taste of the menu: tandoor-fired pizza, slow-simmered curries, and the Himalayan comfort food that makes White Tiger unmistakable."
            />
            <Link
              href="/menu"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.14em] text-gold-300"
            >
              View Full Menu
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
        </div>

        <div ref={listRef} className="flex flex-col gap-6 lg:col-span-7">
          {dishes.map((dish) => {
            const image = signatureDishImages[dish.key];
            return (
              <div
                key={dish.key}
                className="group relative flex items-center gap-6 overflow-hidden rounded-2xl border border-charcoal-700 bg-charcoal-950/60 p-4 transition-colors duration-300 hover:border-gold-500/40 sm:p-6"
              >
                <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl sm:h-36 sm:w-36">
                  <Image
                    src={dish.img}
                    alt={image.alt}
                    fill
                    sizes="144px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-light text-ivory-100 sm:text-3xl">
                    {dish.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-stone-400">
                    {dish.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
