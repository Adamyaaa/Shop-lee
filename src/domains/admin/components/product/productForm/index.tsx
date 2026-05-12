"use client";

import { useEffect, useState } from "react";

import { getAllBrands } from "@/actions/brands/brands";
import { getAllCategoriesJSON } from "@/actions/category/category";
import Button from "@/shared/components/UI/button";
import DropDownList from "@/shared/components/UI/dropDown";
import Input from "@/shared/components/UI/input";
import { TBrand } from "@/shared/types";
import { TGroupJSON } from "@/shared/types/categories";
import { TAddProductFormValues } from "@/shared/types/product";
import { TDropDown } from "@/shared/types/uiElements";
import { cn } from "@/shared/utils/styling";

const categoryListFirstItem: TDropDown = {
  text: "Select A Category....",
  value: "",
};

const brandListFirstItem: TDropDown = {
  text: "Select A Brand....",
  value: "",
};

type TProps = {
  formValues: TAddProductFormValues;
  onChange: (props: TAddProductFormValues) => void;
};

const ProductForm = ({ formValues: props, onChange }: TProps) => {
  const [categoryList, setCategoryList] = useState<TDropDown[]>([categoryListFirstItem]);
  const [brandList, setBrandList] = useState<TDropDown[]>([brandListFirstItem]);
  const [selectedCategoryListIndex, setSelectedCategoryListIndex] = useState(0);
  const [selectedBrandListIndex, setSelectedBrandListIndex] = useState(0);

  useEffect(() => {
    const fetchCategories = async () => {
      const result = await getAllCategoriesJSON();
      if (result.res) {
        setCategoryList(convertJSONtoDropdownList(result.res));
      }
    };

    const fetchBrands = async () => {
      const result = await getAllBrands();
      if (result.res) {
        setBrandList(convertBrandsToDropdownList(result.res));
      }
    };

    const convertJSONtoDropdownList = (json: TGroupJSON[]): TDropDown[] => {
      const dropDownData: TDropDown[] = [categoryListFirstItem];
      json.forEach((group) => {
        dropDownData.push({
          text: group.group.name,
          value: group.group.id,
        });
        group.categories.forEach((category) => {
          dropDownData.push({
            text: group.group.name + " - " + category.category.name,
            value: category.category.id,
          });
          category.subCategories.forEach((sub) => {
            dropDownData.push({
              text: group.group.name + " - " + category.category.name + " - " + sub.name,
              value: sub.id,
            });
          });
        });
      });

      return dropDownData;
    };

    const convertBrandsToDropdownList = (brandList: TBrand[]): TDropDown[] => {
      const dropDownData: TDropDown[] = [brandListFirstItem];
      brandList.forEach((brand) => {
        dropDownData.push({
          text: brand.name,
          value: brand.id,
        });
      });

      return dropDownData;
    };

    fetchCategories();
    fetchBrands();
  }, []);

  const handleCategoryChange = (index: number) => {
    setSelectedCategoryListIndex(index);
    if (index === 0) {
      onChange({
        ...props,
        categoryID: "",
      });
    } else {
      onChange({
        ...props,
        categoryID: categoryList[index].value,
      });
    }
  };

  const handleBrandChange = (index: number) => {
    setSelectedBrandListIndex(index);
    onChange({ ...props, brandID: brandList[index].value });
  };

  return (
    <div className="flex flex-col overflow-y-scroll p-6 rounded-xl bg-white z-10 text-sm">
      <div className="grid grid-col-4 gap-4">
        <div className="flex items-center justify-between">
          <span>Name:</span>
          <Input
            type="text"
            className="w-[200px]"
            value={props.name}
            placeholder="Name..."
            onChange={(e) =>
              onChange({
                ...props,
                name: e.currentTarget.value,
              })
            }
          />
        </div>
        <div className="flex items-center justify-between">
          <span>Short Descriptions:</span>
          <Input
            type="text"
            className="w-[200px]"
            value={props.desc}
            onChange={(e) =>
              onChange({
                ...props,
                desc: e.currentTarget.value,
              })
            }
            placeholder="Short Description..."
          />
        </div>

        <div className="flex items-center justify-between">
          <span>Price:</span>
          <Input
            type="number"
            className="w-[200px]"
            value={props.price}
            onChange={(e) =>
              onChange({
                ...props,
                price: e.currentTarget.value,
              })
            }
            placeholder="0.00€"
          />
        </div>
        <div className="flex items-center justify-between">
          <span>Sale Price:</span>
          <Input
            type="number"
            className="w-[200px]"
            value={props.salePrice}
            onChange={(e) =>
              onChange({
                ...props,
                salePrice: e.currentTarget.value,
              })
            }
            placeholder="0.00€"
          />
        </div>
        <div className="flex items-center justify-between">
          <span>Is In Stock:</span>
          <div className="flex gap-2 items-center">
            <span
              className={cn(
                "select-none border rounded-sm px-3 py-1 ml-1 transition-colors duration-300",
                props.isAvailable
                  ? "text-gray-100 bg-green-500 border-green-500"
                  : "cursor-pointer hover:bg-gray-100 border border-gray-200"
              )}
              onClick={() => onChange({ ...props, isAvailable: true })}
            >
              In Stock
            </span>
            <span
              className={cn(
                "select-none border rounded-sm px-3 py-1 ml-1 transition-colors duration-300",
                !props.isAvailable
                  ? "text-gray-100 bg-red-500 hover:bg-red-500 border-red-500"
                  : "cursor-pointer hover:bg-gray-100 border border-gray-200"
              )}
              onClick={() => onChange({ ...props, isAvailable: false })}
            >
              Out Of Stock
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span>Brand:</span>
          <DropDownList
            data={brandList}
            width="200px"
            selectedIndex={selectedBrandListIndex}
            onChange={handleBrandChange}
          />
        </div>
        <div className="flex items-center justify-between">
          <span>Images:</span>
          <div className="flex flex-col gap-2 mr-6 w-[200px] justify-between">
            {props.images.map((img, index) => (
              <Input
                key={index}
                type="text"
                value={img}
                onChange={(e) => {
                  props.images[index] = e.currentTarget.value;
                  onChange({ ...props });
                }}
              />
            ))}
          </div>
          <Button
            onClick={() => {
              props.images.push("");
              onChange({ ...props });
            }}
          >
            +
          </Button>
          <Button
            onClick={() => {
              props.images.pop();
              onChange({ ...props });
            }}
          >
            -
          </Button>
        </div>
        <div className="flex items-center justify-between">
          <span>Category</span>
          <DropDownList
            data={categoryList}
            width="430px"
            selectedIndex={selectedCategoryListIndex}
            onChange={handleCategoryChange}
          />
        </div>
      </div>
    </div>
  );
};

export default ProductForm;
