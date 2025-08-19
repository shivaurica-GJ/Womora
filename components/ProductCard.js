import Link from "next/link";

const ALL_SIZES = ["XS", "S", "M", "L", "XL", "XXL", "3XL"];

export default function ProductCard({ product }) {
  return (
    <Link
      href={`/product/${product.id}`}
      aria-label={`${product.title} details`}
      className="group relative block rounded-xl border border-gray-200 bg-white transition duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lg w-full"
    >
      {/* Image */}
      <img
        src={product.images?.[0]}
        alt={product.title}
        className="h-48 sm:h-56 md:h-64 lg:h-72 w-full rounded-t-xl object-cover bg-gray-100"
        loading="lazy"
      />
      
      {/* Info */}
      <div className="p-3 sm:p-4">
        <div className="font-semibold text-gray-900 line-clamp-1 text-sm sm:text-base">
          {product.title}
        </div>
        <div className="font-medium text-gray-500 text-sm sm:text-base mt-1">
          ₹{product.price}
        </div>
      </div>
      
      {/* Hover size strip */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 border-t border-gray-200 bg-white/95 opacity-0 transition duration-200 ease-out group-hover:translate-y-0 group-hover:opacity-100"
      >
        <div className="flex items-center justify-center gap-1 sm:gap-2 p-2 sm:p-3 flex-wrap">
          {ALL_SIZES.map((s) => (
            <span
              key={s}
              className="rounded-full border border-gray-300 bg-white px-2 sm:px-2.5 py-0.5 sm:py-1 text-xs font-medium text-gray-700"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}