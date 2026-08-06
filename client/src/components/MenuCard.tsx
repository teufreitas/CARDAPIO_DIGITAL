import type { Product } from "../../../drizzle/schema";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";

interface MenuCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  featured?: boolean;
  promo?: boolean;
}

export function MenuCard({ product, onAddToCart, featured, promo }: MenuCardProps) {
  const tags = product.tags ? JSON.parse(product.tags as string) : [];
  const showPromo = promo || tags.includes("promo");
  const showFeatured = featured || tags.includes("top");

  return (
    <div
      className={`
        relative overflow-hidden rounded-lg border transition-all duration-200
        ${showFeatured ? "border-amber-500 shadow-lg shadow-amber-500/20" : "border-amber-900"}
        ${showPromo ? "border-red-600 shadow-lg shadow-red-600/20" : ""}
        bg-amber-950 hover:shadow-xl hover:shadow-amber-500/30
        cursor-pointer transform hover:-translate-y-1
      `}
      onClick={() => onAddToCart(product)}
    >
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-amber-900 to-black">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-5xl">
            {product.emoji || "🍔"}
          </div>
        )}

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

        {/* Tags */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {showFeatured && (
            <span className="inline-block bg-amber-500 text-black px-2 py-1 rounded-full text-xs font-bold">
              ⭐ Mais Pedido
            </span>
          )}
          {showPromo && (
            <span className="inline-block bg-red-600 text-white px-2 py-1 rounded-full text-xs font-bold animate-pulse">
              🔥 Promoção
            </span>
          )}
          {tags.includes("premium") && (
            <span className="inline-block bg-purple-600 text-white px-2 py-1 rounded-full text-xs font-bold">
              👑 Premium
            </span>
          )}
        </div>

        {/* Price Badge */}
        <div className="absolute bottom-3 right-3 text-right">
          <div className="text-2xl font-bold text-amber-400 drop-shadow-lg">
            R$ {String(product.price)}
          </div>
          {product.originalPrice && (
            <div className="text-xs text-gray-300 line-through">
              R$ {String(product.originalPrice)}
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-3">
        <h3 className="font-bold text-lg text-amber-100 mb-1 line-clamp-2">
          {product.name}
        </h3>
        {product.description && (
          <p className="text-xs text-gray-300 line-clamp-2 mb-3">
            {product.description}
          </p>
        )}
        <Button
          size="sm"
          className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold"
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product);
          }}
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          Adicionar
        </Button>
      </div>
    </div>
  );
}
