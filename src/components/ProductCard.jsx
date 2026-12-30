const ProductCard = ({ item, onSelect }) => {
  return (
    <div
      className="rounded-xl overflow-hidden border border-brand-gold/40 shadow-md transition-transform hover:-translate-y-1"
      style={{ backgroundColor: "var(--site-surface)" }}
    >
      <div className="aspect-[4/3] bg-brand-cream overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = item.fallbackImage;
          }}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-4 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold px-2.5 py-1 rounded bg-brand-red text-white">
            {item.code}
          </span>
          <span className="text-xs uppercase tracking-wider text-brand-gold font-semibold">
            {item.category}
          </span>
        </div>

        <h3 className="font-bold text-base leading-snug">{item.name}</h3>

        {onSelect && (
          <button
            type="button"
            onClick={() => onSelect(item)}
            className="mt-2 w-full py-2 rounded-md text-sm font-semibold bg-brand-navy text-white border border-brand-gold/60 hover:bg-brand-red transition-colors cursor-pointer"
          >
            Request Quote
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;