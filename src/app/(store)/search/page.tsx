"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";

import { searchProducts } from "@/actions/product/product";
import ProductCard from "@/domains/product/components/productCard";
import { ProductListSkeleton } from "@/domains/store/productList/components";
import { IMAGE_BASE_URL } from "@/shared/constants/store";

type TProduct = {
  id: string;
  images: string[];
  name: string;
  price: number;
  salePrice: number | null;
  isAvailable: boolean;
};

const SearchResultsContent = () => {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";

  const [products, setProducts] = useState<TProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSearchResults = async () => {
      if (!query.trim()) {
        setProducts([]);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setError(null);

      const response = await searchProducts(query);

      if (response.error) {
        setError("Something went wrong while searching.");
        setProducts([]);
      } else if (response.res) {
        setProducts(response.res);
      }

      setIsLoading(false);
    };

    fetchSearchResults();
  }, [query]);

  if (isLoading) {
    return (
      <div className="storeContainer mt-[180px] bg-white px-4 py-8 rounded-xl shadow-sm border border-gray-100 min-h-[600px]">
        <div className="h-10 w-2/3 bg-gray-200 animate-pulse rounded-md mb-6" />
        <div className="grid grid-cols-1 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-2 gap-4 mt-7 mb-14">
          <ProductListSkeleton />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="storeContainer mt-[180px] bg-white px-4 py-16 text-center rounded-xl shadow-sm border border-gray-100 min-h-[500px] flex flex-col justify-center items-center">
        <Image src="/icons/warningIcon.svg" width={48} height={48} alt="Error" className="opacity-70 mb-4" />
        <h2 className="text-xl font-medium text-gray-800 mb-2">Oops! Search Failed</h2>
        <p className="text-gray-500 max-w-md">{error}</p>
      </div>
    );
  }

  return (
    <div className="storeContainer mt-[180px] mb-16 bg-white px-6 py-8 rounded-2xl shadow-sm border border-gray-100 min-h-[600px]">
      <div className="border-b border-gray-100 pb-5 mb-8">
        <h1 className="text-2xl font-semibold text-gray-800 tracking-tight">
          {query ? (
            <>
              Search Results for <span className="text-blue-500">&quot;{query}&quot;</span>
            </>
          ) : (
            "Search Shop-lee"
          )}
        </h1>
        <p className="text-gray-500 mt-2 text-sm">
          {query ? (
            products.length > 0 ? (
              `We found ${products.length} product${products.length === 1 ? "" : "s"} matching your search query.`
            ) : (
              `No products found matching your search query.`
            )
          ) : (
            "Type a product name or category in the search bar above to begin searching."
          )}
        </p>
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-1 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-2 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              imgUrl={[IMAGE_BASE_URL + product.images[0], IMAGE_BASE_URL + product.images[1]]}
              name={product.name}
              price={product.price}
              isAvailable={product.isAvailable}
              dealPrice={product.salePrice || undefined}
              url={"/product/" + product.id}
            />
          ))}
        </div>
      ) : (
        <div className="w-full flex flex-col gap-12 text-gray-800 items-center justify-center py-16 text-lg font-light min-h-[400px]">
          <div className="text-center flex flex-col gap-2">
            <span className="text-gray-400 text-sm">No results match your criteria.</span>
            <span className="font-light text-gray-800">Please check the spelling or try searching for another term.</span>
          </div>
          
          <div className="text-sm flex flex-col gap-4">
            <span className="w-full text-center text-gray-500 font-medium">Or Browse Popular Categories:</span>
            <div className="flex flex-wrap gap-3 items-center justify-center">
              <Link
                className="border border-gray-200 px-5 py-2 rounded-lg text-gray-700 bg-gray-50 font-medium transition-all duration-300 hover:bg-gray-100 hover:border-gray-300"
                href={"/list/pc-laptops/computer"}
              >
                Computers
              </Link>
              <Link
                className="border border-gray-200 px-5 py-2 rounded-lg text-gray-700 bg-gray-50 font-medium transition-all duration-300 hover:bg-gray-100 hover:border-gray-300"
                href={"/list/pc-laptops/laptops"}
              >
                Laptops
              </Link>
              <Link
                className="border border-gray-200 px-5 py-2 rounded-lg text-gray-700 bg-gray-50 font-medium transition-all duration-300 hover:bg-gray-100 hover:border-gray-300"
                href={"/list/smartphones"}
              >
                Mobiles
              </Link>
              <Link
                className="border border-gray-200 px-5 py-2 rounded-lg text-gray-700 bg-gray-50 font-medium transition-all duration-300 hover:bg-gray-100 hover:border-gray-300"
                href={"/list/tablets"}
              >
                Tablets
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const SearchResultsFallback = () => {
  return (
    <div className="storeContainer mt-[180px] bg-white px-4 py-8 rounded-xl shadow-sm border border-gray-100 min-h-[600px]">
      <div className="h-10 w-2/3 bg-gray-200 animate-pulse rounded-md mb-6" />
      <div className="grid grid-cols-1 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-2 gap-4 mt-7 mb-14">
        <ProductListSkeleton />
      </div>
    </div>
  );
};

export default function SearchPage() {
  return (
    <Suspense fallback={<SearchResultsFallback />}>
      <SearchResultsContent />
    </Suspense>
  );
}
