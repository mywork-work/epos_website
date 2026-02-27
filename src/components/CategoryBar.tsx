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
            className={`relative whitespace-nowrap rounded px-4 py-2 text-sm font-bold uppercase tracking-wide transition-all duration-300 ${
              activeCategory === cat
                ? "text-foreground scale-105"
                : "text-secondary-foreground/70 hover:text-secondary-foreground hover:scale-105"
            }`}
          >
            {cat}
            {activeCategory === cat && (
              <span className="absolute bottom-0 left-1/2 h-0.5 w-3/4 -translate-x-1/2 rounded-full bg-foreground transition-all duration-300" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryBar;
