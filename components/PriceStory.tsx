"use client";
import { useState } from "react";
import Image from "next/image";
const items = [
  {
    image: "hero-1.svg",
    alt: "Smartwatch",
    label: "Something for your everyday.",
  },
  {
    image: "hero-3.svg",
    alt: "Desk lamp",
    label: "A little light for your workspace.",
  },
  { image: "hero-5.svg", alt: "Chair", label: "A more comfortable corner." },
];
export default function PriceStory() {
  const [selected, setSelected] = useState(0);
  return (
    <div className="price-story">
      <div className="story-caption">
        <span>Good things are worth watching.</span>
        <span aria-hidden="true">↘</span>
      </div>
      <Image
        key={selected}
        className="story-product"
        src={"/assets/images/" + items[selected].image}
        alt={items[selected].alt}
        width={480}
        height={480}
        priority
      />
      <div className="story-chart" aria-hidden="true">
        <svg viewBox="0 0 500 150" fill="none">
          <path
            d="M0 35H500M0 85H500M0 135H500"
            stroke="currentColor"
            opacity=".12"
          />
          <path
            className="price-line"
            d="M10 40L80 54L130 30L180 65L240 52L280 92L350 75L410 120L490 108"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="490" cy="108" r="5" fill="currentColor" />
        </svg>
        <span>Price-history illustration</span>
      </div>
      <div className="story-bottom">
        <p>{items[selected].label}</p>
        <div aria-label="Choose product illustration">
          {items.map((item, index) => (
            <button
              key={item.alt}
              type="button"
              aria-label={"Show " + item.alt}
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
