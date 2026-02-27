import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import heroWrap from "@/assets/hero-wrap.jpg";
import heroPizza from "@/assets/hero-pizza.jpg";

const slides = [
  {
    image: heroWrap,
    title: "Pizza Wrap",
    subtitle: "INTRODUCING",
    tagline: "FOR CRAVINGS ON THE GO",
  },
  {
    image: heroPizza,
    title: "Signature Pizza",
    subtitle: "OUR BEST",
    tagline: "HANDCRAFTED WITH LOVE",
  },
];

const HeroBanner = () => {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Auto-slide
  useEffect(() => {
    const timer = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrent((c) => (c === slides.length - 1 ? 0 : c + 1));
        setIsTransitioning(false);
      }, 300);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (dir: "prev" | "next") => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrent((c) =>
        dir === "prev" ? (c === 0 ? slides.length - 1 : c - 1) : (c === slides.length - 1 ? 0 : c + 1)
      );
      setIsTransitioning(false);
    }, 300);
  };

  const slide = slides[current];

  return (
    <div className="relative h-[300px] overflow-hidden sm:h-[400px] lg:h-[500px]">
      <img
        src={slide.image}
        alt={slide.title}
        className={`h-full w-full object-cover transition-all duration-700 ${isTransitioning ? "scale-105 opacity-0" : "scale-100 opacity-100"}`}
      />
      <div className="absolute inset-0 hero-gradient opacity-60" />
      <div className="absolute inset-0 flex items-center px-8 sm:px-16">
        <div className={`transition-all duration-500 ${isTransitioning ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"}`}>
          <p className="text-sm font-bold uppercase tracking-widest text-primary-foreground sm:text-lg">
            {slide.subtitle}
          </p>
          <h2 className="font-display text-4xl text-primary-foreground sm:text-6xl lg:text-7xl">
            {slide.title}
          </h2>
          <p className="mt-2 text-sm font-bold uppercase tracking-wider text-secondary sm:text-lg">
            {slide.tagline}
          </p>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => { setIsTransitioning(true); setTimeout(() => { setCurrent(i); setIsTransitioning(false); }, 300); }}
            className={`h-2 rounded-full transition-all duration-300 ${i === current ? "w-8 bg-secondary" : "w-2 bg-primary-foreground/50 hover:bg-primary-foreground/80"}`}
          />
        ))}
      </div>

      <button
        onClick={() => goTo("prev")}
        className="absolute left-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded bg-secondary text-secondary-foreground shadow-lg transition-all hover:brightness-90 hover:scale-110"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={() => goTo("next")}
        className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded bg-secondary text-secondary-foreground shadow-lg transition-all hover:brightness-90 hover:scale-110"
      >
        <ChevronRight className="h-6 w-6" />
      </button>
    </div>
  );
};

export default HeroBanner;
