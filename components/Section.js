import ProductCard from "./ProductCard";

export default function Section({ id, title, items }) {
  return (
    <section id={id} className="py-7">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="mb-3 text-2xl font-semibold text-gray-900">{title}</h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items?.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
