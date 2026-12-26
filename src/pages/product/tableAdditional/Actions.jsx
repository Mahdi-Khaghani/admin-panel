import { useNavigate } from "react-router-dom";

const Actions = ({ rowData, handleDeleteProduct }) => {
  const navigation = useNavigate()
  return (
    <>
      <i
        className="fas fa-project-diagram text-info mx-1 hoverable_text pointer has_tooltip"
        title="زیرمجموعه"
        data-bs-toggle="tooltip"
        data-bs-placement="top"
      ></i>
      <i
        className="fas fa-edit text-warning mx-1 hoverable_text pointer has_tooltip"
        title="ویرایش محصول"
        onClick={() => navigation("/products/add-product",{state : {productToEdit : rowData}})}
      ></i>
      <i
        className="fas fa-plus text-success mx-1 hoverable_text pointer has_tooltip"
        title="افزودن ویژگی"
        data-bs-toggle="modal"
        data-bs-target="#add_product_attr_modal"
      ></i>
      <i
        className="fas fa-times text-danger mx-1 hoverable_text pointer has_tooltip"
        title="حذف محصول"
        data-bs-toggle="tooltip"
        data-bs-placement="top"
        onClick={() => handleDeleteProduct(rowData)}
      ></i>
    </>
  );
};

export default Actions;
