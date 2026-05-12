"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams, usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { getList } from "@/actions/list/listServices";
import ProductCard from "@/domains/product/components/productCard";
import { ProductListSkeleton } from "@/domains/store/productList/components";
import NoItem from "@/domains/store/productList/components/noItem";
import { DEFAULT_FILTERS, SORT_DATA, sortDropdownData } from "@/domains/store/productList/constants";
import { TFilterBrands, TFilters, TListItem } from "@/domains/store/productList/types";
import { TPageStatus } from "@/domains/store/productList/types/";
import { getFiltersFromProductList } from "@/domains/store/productList/utils";
import Button from "@/shared/components/UI/button";
import DropDownList from "@/shared/components/UI/dropDown";
import LineList from "@/shared/components/UI/lineList";
import { IMAGE_BASE_URL } from "@/shared/constants/store";
import { TProductPath } from "@/shared/types/product";
import { cn } from "@/shared/utils/styling";

const ListPage = () => {
  const router = useRouter();
  const { params } = useParams<{ params: string[] }>();
  const pathName = usePathname();

  const [productList, setProductList] = useState<TListItem[]>([]);
  const [subCategories, setSubCategories] = useState<TProductPath[]>([]);

  const [sortIndex, setSortIndex] = useState(0);

  const [isListLoading, setIsListLoading] = useState(true);

  useEffect(() => {
    const getProductsList = async () => {
      setIsListLoading(true);

      const response = await getList(pathName, SORT_DATA[sortIndex], DEFAULT_FILTERS);
      if (response.error || !response.products || !response.subCategories) {
        setProductList([]);
        setIsListLoading(false);
        return;
      }

      setSubCategories(response.subCategories);
      setProductList(response.products);

      setIsListLoading(false);
    };

    getProductsList();
  }, [router, pathName, sortIndex]);

  if (!params || !params.length) router.push("/");

  const handleSortChange = (newIndex: number) => {
    setSortIndex(newIndex);
  };

  const getPageHeader = () => {
    const pageName = params[params.length - 1].split("-");
    pageName.forEach((word, index) => {
      pageName[index] = word[0].toUpperCase() + word.slice(1);
    });

    return pageName.join(" ");
  };

  const getLink = (array: string[], index: number) => {
    let link = "/list";
    for (let i = 0; i <= index; i++) {
      link += "/" + array[i];
    }
    return link;
  };



  const getPageStatus = (): TPageStatus => {
    if (isListLoading) {
      return "pageLoading";
    }

    if (productList.length > 0) return "filledProductList";

    return "categoryHasNoProduct";
  };
  const currentPageStatus: TPageStatus = getPageStatus();

  const pageStatusJSX = {
    pageLoading: (
      <div className="flex flex-wrap gap-4 mt-7 ml-2 mb-[400px]">
        <ProductListSkeleton />
      </div>
    ),
    filterLoading: (
      <div className="flex flex-wrap gap-4 mt-7 ml-2 mb-[400px]">
        <ProductListSkeleton />
      </div>
    ),
    filledProductList: (
      <div className="grid grid-cols-1 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-2 gap-2 mb-14">
        {productList.map((product) => (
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
    ),
    categoryHasNoProduct: <NoItem pageHeader={getPageHeader()} />,
  }[currentPageStatus];

  return (
    <div className="mt-[136px] bg-white">
      <div className="w-full h-auto md:h-[130px] py-5 px-2.5 md:p-0 flex mt-32 sm:mt-0 flex-col justify-center items-center bg-gray-200/80">
        <h1 className="text-2xl block font-light text-gray-900 mb-2">{getPageHeader()}</h1>
        <div className="flex gap-3 items-center text-sm">
          <Link
            href={"/"}
            className="text-gray-500 hover:text-gray-900  after:content-[''] after:w-1 after:h-2 after:ml-2 after:inline-block after:bg-no-repeat after:bg-center after:bg-[url('/icons/arrowIcon01.svg')] last:after:hidden"
          >
            Home
          </Link>
          {params.map((item, index) => (
            <Link
              className={cn(
                "after:w-1 after:h-2 after:ml-2 text-gray-500 after:inline-block after:bg-no-repeat after:bg-center after:bg-[url('/icons/arrowIcon01.svg')]",
                index === params.length - 1 && "after:w-0 text-gray-800"
              )}
              key={index}
              href={getLink(params, index)}
            >
              {item[0].toUpperCase() + item.slice(1)}
            </Link>
          ))}
        </div>
        <div className="h-auto md:h-7">
          {!!subCategories?.length && (
            <div className="flex gap-3 border border-gray-300 bg-gray-100 rounded-md mt-2 px-3 py-1 text-gray-400 text-sm">
              More:
              {subCategories.map((cat, index) => (
                <Link
                  href={pathName + "/" + cat.url}
                  key={index}
                  className="text-gray-500 hover:text-gray-900 after:content-[''] md:after:content-['-'] after:w-1 after:h-2 after:ml-2 after:inline-block after:bg-no-repeat after:bg-center last:after:hidden"
                >
                  {cat.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="storeContainer flex flex-col">
        <div className="flex visible lg:hidden w-full mt-3 px-3 justify-end">
          <DropDownList data={sortDropdownData} width="180px" selectedIndex={sortIndex} onChange={handleSortChange} />
        </div>
        <div className="w-full flex pt-3 lg:mt-9 md:pt-2">
          <div className="flex-grow flex flex-col ml-0 2xl:ml-4 lg:ml-3">
            <div className="w-full items-center text-sm mb-5 ml-3 hidden lg:flex">
              <Image src={"/icons/sortIcon.svg"} alt="Sort" width={16} height={12} className="mr-3" />
              <span className="font-medium w-14 mr-3 text-gray-900">Sort By:</span>
              <LineList data={sortDropdownData} selectedId={sortIndex} onChange={handleSortChange} />
            </div>
            {pageStatusJSX}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListPage;
