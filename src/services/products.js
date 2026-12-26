import { ConvertDataToFormData } from "../utils/convertData";
import httpService from "./httpService";

export const getProductsService = (page, countOnPage, searchChar) => {
  return httpService(
    `/admin/products?page=${page}&count=${countOnPage}&searchChar=${searchChar}`,
    "get",
  );
};

export const deleteProductsService = (productId) => {
  return httpService(`/admin/products/${productId}`, "delete");
};

export const creatNewProductService = (data) => {
  return httpService(
    "/admin/products",
    "post",
    data.image ? ConvertDataToFormData(data) : data,
  );
};

export const editProductService = (productId, data) => {
  return httpService(`/admin/products/${productId}`, "put", data);
};
