import httpService from "./httpService";

export const getColorsServices = () => {
  return httpService("/admin/colors", "get");
};

export const deleteColorsServices = (colorId) => {
  return httpService(`/admin/colors/${colorId}`, "delete");
};

export const addNewColorsService = (data) => {
    return httpService("/admin/colors","post",data)
}

export const editColorsService = (colorId,data) => {
    return httpService(`/admin/colors/${colorId}`,"put",data)
}