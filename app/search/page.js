"use client";

import { useState } from "react";
import { Search as SearchIcon, X, Clock, TrendingUp, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import {
  selectSearchQuery,
  selectSearchResults,
  selectSearchHistory,
  selectSearchLoading,
  selectPopularSearches,
  selectTotalResults,
  setQuery,
  addToHistory,
  removeFromHistory,
  clearHistory,
  clearResults,
} from "@/store/slices/searchSlice";
import { useDebounce } from "@/hooks/useDebounce";
import Input from "@/components/ui/Input";
import { ProductCardSkeleton } from "@/components/ui/Skeleton";
import EmptyState from "@/components/shared/EmptyState";
import { formatPrice } from "@/lib/utils";
import { products as staticProducts } from "@/data/products";

export default function SearchPage() {
  const dispatch = useDispatch();
  const query = useSelector(selectSearchQuery);
  const history = useSelector(selectSearchHistory);
  const popularSearches = useSelector(selectPopularSearches);
  const isLoading = useSelector(selectSearchLoading);

  const [localQuery, setLocalQuery] = useState("");
  const debouncedQuery = useDebounce(localQuery, 300);

  // Client-side search against static data (will be replaced by API)
  const filteredProducts = localQuery.trim()
    ? staticProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(localQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(localQuery.toLowerCase()) ||
          p.tagline.toLowerCase().includes(localQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(localQuery.toLowerCase())
      )
    : [];

  const handleSearch = (term) => {
    setLocalQuery(term);
    if (term.trim()) {
      dispatch(addToHistory(term));
    }
  };

  return (
    <div className="bg-brand-bg min-h-screen text-brand-text">
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Search Header */}
        <div className="mb-12 select-none">
          <h1 className="text-4xl md:text-6xl font-light tracking-tighter mb-4">
            Search.
          </h1>
          <p className="text-sm text-brand-text-muted font-light">
            Find the perfect accessory for your Apple device.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative mb-12">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-text-muted" />
          <input
            type="text"
            placeholder="Search accessories, categories, materials..."
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && localQuery.trim()) {
                handleSearch(localQuery);
              }
            }}
            className="w-full pl-12 pr-12 py-4 text-lg font-light bg-brand-secondary-bg border border-brand-border/40 rounded-[16px] focus:outline-none focus:border-brand-accent focus:shadow-lg cubic-transition"
            autoFocus
          />
          {localQuery && (
            <button
              onClick={() => {
                setLocalQuery("");
                dispatch(clearResults());
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-brand-border/20 rounded-full cubic-transition cursor-pointer"
            >
              <X className="w-4 h-4 text-brand-text-muted" />
            </button>
          )}
        </div>

        {/* No query — show history + popular */}
        {!localQuery.trim() && (
          <div className="space-y-12">
            {/* Search History */}
            {history.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xs uppercase tracking-widest text-brand-text-muted font-semibold flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5" />
                    Recent Searches
                  </h3>
                  <button
                    onClick={() => dispatch(clearHistory())}
                    className="text-[11px] text-brand-accent hover:underline cursor-pointer"
                  >
                    Clear All
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {history.map((term) => (
                    <button
                      key={term}
                      onClick={() => setLocalQuery(term)}
                      className="group flex items-center gap-2 px-4 py-2 bg-brand-secondary-bg border border-brand-border/40 rounded-full text-xs font-light hover:border-brand-border cubic-transition cursor-pointer"
                    >
                      <span>{term}</span>
                      <X
                        className="w-3 h-3 text-brand-text-muted opacity-0 group-hover:opacity-100 cubic-transition"
                        onClick={(e) => {
                          e.stopPropagation();
                          dispatch(removeFromHistory(term));
                        }}
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Popular Searches */}
            <div>
              <h3 className="text-xs uppercase tracking-widest text-brand-text-muted font-semibold flex items-center gap-2 mb-4">
                <TrendingUp className="w-3.5 h-3.5" />
                Popular Searches
              </h3>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((term) => (
                  <button
                    key={term}
                    onClick={() => setLocalQuery(term)}
                    className="px-4 py-2 bg-brand-secondary-bg border border-brand-border/40 rounded-full text-xs font-light hover:border-brand-accent hover:text-brand-accent cubic-transition cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Search Results */}
        {localQuery.trim() && (
          <div>
            <p className="text-xs text-brand-text-muted mb-6">
              {filteredProducts.length} result{filteredProducts.length !== 1 ? "s" : ""} for "{localQuery}"
            </p>

            {filteredProducts.length === 0 ? (
              <EmptyState
                icon={SearchIcon}
                title="No results found"
                description={`We couldn't find any accessories matching "${localQuery}". Try different keywords or browse our collections.`}
                actionLabel="Browse Shop"
                actionHref="/shop"
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredProducts.map((p) => (
                  <Link
                    key={p.id}
                    href={`/product/${p.id}`}
                    onClick={() => handleSearch(localQuery)}
                    className="flex gap-4 p-4 bg-brand-secondary-bg border border-brand-border/40 rounded-[16px] hover:border-brand-border hover:shadow-md cubic-transition group"
                  >
                    <div
                      className="w-20 h-20 shrink-0 rounded-[12px] bg-cover bg-center border border-brand-border/20 group-hover:scale-[1.03] cubic-transition"
                      style={{ backgroundImage: `url('${p.image}')` }}
                    />
                    <div className="flex flex-col justify-between flex-grow py-0.5">
                      <div>
                        <span className="text-[9px] uppercase tracking-widest text-brand-text-muted font-semibold">
                          {p.category.replace("-", " ")}
                        </span>
                        <h4 className="text-sm font-medium text-brand-text mt-0.5">
                          {p.name}
                        </h4>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold">{formatPrice(p.price)}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-brand-accent group-hover:translate-x-0.5 cubic-transition" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
