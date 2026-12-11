import httpService from "./httpService"

export const getAllGuaranteesService = () => {
    return httpService("/admin/guarantees","get")
}

export const addNewGuaranteesService = (data) => {
    return httpService("/admin/guarantees","post",data)
}

export const editGuaranteesService = (guaranteeId,data) => {
    return httpService(`/admin/guarantees/${guaranteeId}`,"put",data)
}

export const deleteGuaranteesService = (guaranteeId) => {
    return httpService(`/admin/guarantees/${guaranteeId}`,"delete")
}