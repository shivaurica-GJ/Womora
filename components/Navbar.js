import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function Navbar() {
  const router = useRouter();
  const initialQ = (router.query.q || "").toString();
  const [q, setQ] = useState(initialQ);

  // Keep input in sync if user navigates back/forward
  useEffect(() => {
    setQ((router.query.q || "").toString());
  }, [router.query.q]);

  // Debounced live search
  useEffect(() => {
    const t = setTimeout(() => {
      const next = q.trim();
      const current = (router.query.q || "").toString();
      if (next === current) return;
      router.replace(
        { pathname: "/", query: next ? { q: next } : {} },
        undefined,
        { shallow: true }
      );
    }, 300);
    return () => clearTimeout(t);
  }, [q, router]);

  // Submit search (JS: no type annotation)
  const handleSearch = (e) => {
    e.preventDefault();
    const next = q.trim();
    router.push(
      { pathname: "/", query: next ? { q: next } : {} },
      undefined,
      { shallow: true }
    );
  };

  return (
    <nav className="sticky top-0 z-20 bg-white/90 backdrop-blur-sm backdrop-saturate-150 border-b border-neutral-200">
      <div className="mx-auto max-w-[1200px] px-4 h-16 flex items-center justify-between">
        {/* Logo / Brand */}
        <Link
          href="/"
          aria-label="Womora home"
          className="font-extrabold tracking-wider flex items-center gap-2"
        >
          <span className="text-neutral-900">WOMORA</span>
        </Link>

        {/* Nav links */}
        <div className="hidden sm:flex items-center gap-8">
          <Link href="/men" className="text-neutral-800 hover:text-neutral-950 transition-colors">
            Men
          </Link>
          <Link href="/women" className="text-neutral-800 hover:text-neutral-950 transition-colors">
            Women
          </Link>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Search */}
          <form
            onSubmit={handleSearch}
            role="search"
            className="hidden md:flex items-center bg-white border border-neutral-200 rounded-full px-3 py-2"
          >
            <input
              className="w-56 lg:w-64 outline-none placeholder:text-neutral-400 text-sm"
              placeholder="Search products"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="Search products"
            />
          </form>

          {/* Icons */}
          <button
            className="p-0 bg-transparent hover:opacity-80 transition-opacity"
            aria-label="Wishlist"
            title="Wishlist"
          >
            <Image src="/icons/heart.svg" alt="Wishlist" width={28} height={28} className="w-7 h-7" />
          </button>

          <Link
            href="/login"
            aria-label="Account"
            title="Account"
            className="p-0 bg-transparent hover:opacity-80 transition-opacity"
          >
            <Image src="/icons/user.svg" alt="Account" width={28} height={28} className="w-7 h-7" />
          </Link>

          <button
            className="p-0 bg-transparent hover:opacity-80 transition-opacity"
            aria-label="Cart"
            title="Cart"
          >
            <Image src="/icons/cart.svg" alt="Cart" width={28} height={28} className="w-7 h-7" />
          </button>
        </div>
      </div>

      {/* Mobile row: show Men/Women + Search on small screens */}
      <div className="sm:hidden border-t border-neutral-200">
        <div className="mx-auto max-w-[1200px] px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/men" className="text-neutral-800 hover:text-neutral-950 transition-colors">
              Men
            </Link>
            <Link href="/women" className="text-neutral-800 hover:text-neutral-950 transition-colors">
              Women
            </Link>
          </div>

          <form
            onSubmit={handleSearch}
            role="search"
            className="flex items-center bg-white border border-neutral-200 rounded-full px-3 py-1.5"
          >
            <input
              className="w-40 outline-none placeholder:text-neutral-400 text-sm"
              placeholder="Search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="Search products"
            />
          </form>
        </div>
      </div>
    </nav>
  );
}
