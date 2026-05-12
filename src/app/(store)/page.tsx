import { Metadata } from "next";

import {
  HomeCategoryList,
  HomeSlider,
  TodayDealCards,
  TopSellingProductsList,
} from "@/domains/store/homePage/components";

export const metadata: Metadata = {
  title: "Shop-lee - Homepage",
};

export default function Home() {
  return (
    <div className="w-full bg-mint-500">
      <div className="storeContainer flex-col">
        <div className="flex w-full mt-40">
          <HomeCategoryList />
          <HomeSlider />
        </div>
        <TodayDealCards />
        <TopSellingProductsList />
      </div>
    </div>
  );
}
