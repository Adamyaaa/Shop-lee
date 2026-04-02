"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { addVisit } from "@/actions/pageVisit/pageVisitServices";
import { TAddPageVisit } from "@/shared/types/common";

const AddVisit = () => {
  const pathName = usePathname();
  useEffect(() => {
    // Skip page visit tracking in development to prevent fast refresh loop
    if (process.env.NODE_ENV !== "production") return;

    const addingVisit = async () => {
      const deviceResolution = window.screen.width.toString() + " x " + window.screen.height.toString();

      const data: TAddPageVisit = {
        pageType: "MAIN",
        deviceResolution: deviceResolution,
      };

      if (pathName.includes("/list/")) {
        data.pageType = "LIST";
        const pathArr = pathName.split("/list/");
        data.pagePath = pathArr[pathArr.length - 1];
      }
      if (pathName.includes("/product")) {
        data.pageType = "PRODUCT";
        const pathArr = pathName.split("/product/");
        data.productID = pathArr[pathArr.length - 1];
      }
      await addVisit(data);
    };
    addingVisit();
  }, [pathName]);
  return <></>;
};

export default AddVisit;
