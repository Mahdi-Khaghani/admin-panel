import httpService from "./httpService";

export const getCategoryAttrsService = (categoryId) => {
  return httpService(`/admin/categories/${categoryId}/attributes`, "get");
};

export const addcategoryAttrService = (categoryId, data) => {
  return httpService(
    `/admin/categories/${categoryId}/attributes`,
    "post",
    data,
  );
};

export const editCategoryAttrsService = (attrId,data) => {
  return httpService(`/admin/categories/attributes/${attrId}`, "put",data);
};

export const deleteCategoryAttrsService = (attrId) => {
  return httpService(`/admin/categories/attributes/${attrId}`, "delete");
};