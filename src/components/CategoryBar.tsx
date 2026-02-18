import { useState } from "react";

interface CategoryBarProps {
  categories: string[];
  activeCategory: string;
  onSelect: (cat: string) => void;
}

const CategoryBar = ({ categories, activeCategory, onSelect }: CategoryBarProps) => {
  return (
    <div className="sticky top-[61px] z-30 category-bar overflow-x-auto shadow-sm">
      <div className="mx-auto flex max-w-7xl gap-1 px-4 py-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onSelect(cat)}
            className={`whitespace-nowrap rounded px-4 py-2 text-sm font-bold uppercase tracking-wide transition-colors ${
              activeCategory === cat
                ? "border-b-2 border-foreground text-foreground"
                : "text-secondary-foreground/70 hover:text-secondary-foreground"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryBar;
