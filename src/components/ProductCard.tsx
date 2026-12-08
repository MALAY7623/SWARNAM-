import { Heart } from 'lucide-react';
import type { Product } from '../data/products';
import { formatINR } from '../utils/commerce';
import { useStore } from '../context/StoreContext';
import { LuxuryImage } from './LuxuryImage';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export function ProductCard({ product, compact = false }: ProductCardProps) {
  const { navigate, isWishlisted, toggleWishlist } = useStore();
  const saved = isWishlisted(product.slug);
  const primaryImg = product.gallery[0];
  const secondaryImg = product.gallery[1] ?? product.gallery[0];

  return (
    <article className="group flex flex-col bg-white border border-champagne/60 hover:border-antique-gold/80 transition-all duration-300 hover:-translate-y-0.5 rounded-[2px]">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-warm-ivory">
        <button
          type="button"
          onClick={() => navigate(`/product/${product.slug}`)}
          aria-label={`View ${product.name}`}
          className="block w-full h-full text-left cursor-pointer"
        >
          <LuxuryImage
            src={primaryImg.src}
            alt={product.name}
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-[1.03] group-hover:opacity-0"
          />
          <LuxuryImage
            src={secondaryImg.src}
            alt={`${product.name} alternate view`}
            className="absolute inset-0 w-full h-full object-cover opacity-0 transition-all duration-700 group-hover:opacity-100 group-hover:scale-[1.04]"
          />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.slug);
          }}
          aria-label={saved ? `Remove ${product.name} from saved creations` : `Save ${product.name}`}
          aria-pressed={saved}
          className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center bg-white/90 hover:bg-white border border-champagne/70 text-heritage-green transition-colors rounded-[2px] cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              saved ? 'fill-heritage-green text-heritage-green' : 'text-charcoal-muted hover:text-heritage-green'
            }`}
          />
        </button>
      </div>

      <div className={`flex flex-col flex-1 justify-between ${compact ? 'p-3.5 sm:p-4' : 'p-4 sm:p-5'}`}>
        <div>
          <p className="text-[11px] uppercase tracking-[0.14em] text-antique-gold-dark font-medium">
            {product.metalLabel}
          </p>
          <h3 className="mt-1.5 font-serif text-lg sm:text-[21px] leading-snug text-charcoal group-hover:text-heritage-green transition-colors">
            <button
              type="button"
              onClick={() => navigate(`/product/${product.slug}`)}
              className="text-left cursor-pointer hover:underline decoration-antique-gold/60 underline-offset-4"
            >
              {product.name}
            </button>
          </h3>
          {!compact && (
            <p className="mt-1 text-xs text-warm-grey line-clamp-1">{product.collection}</p>
          )}
        </div>

        <div className="mt-3.5 pt-3 border-t border-champagne/40 flex items-baseline justify-between gap-2">
          <span className="text-[15px] font-medium text-charcoal tabular-nums">
            {formatINR(product.price)}
          </span>
          <span className="text-[11px] uppercase tracking-[0.1em] text-warm-grey">
            Indicative
          </span>
        </div>
      </div>
    </article>
  );
}
