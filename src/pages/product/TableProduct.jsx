import { useEffect, useState } from "react";
import AddProduct from "./AddProduct";
import PaginatedDataTable from "../../components/PaginatedDataTable";
import Actions from "./tableAdditional/Actions";
import {
  deleteProductsService,
  getProductsService,
} from "../../services/products";
import { Alert, Confirm } from "../../utils/alert";
import { Link } from "react-router-dom";

const TableProduct = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchChar, setSearchChar] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [countOnPage, setCountOnPage] = useState(1);
  const [pageCount, setPageCount] = useState(0);

  const dataInfo = [
    { field: "id", title: "#" },
    {
      field: null,
      title: "گروه محصول",
      elements: (rowData) => rowData.categories[0].title,
    },
    { field: "title", title: "عنوان محصول" },
    { field: "price", title: "قیمت محصول" },
    { field: "stock", title: "موجودی" },
    {
      field: null,
      title: "عملیات",
      elements: (rowData) => (
        <Actions rowData={rowData} handleDeleteProduct={handleDeleteProduct} />
      ),
    },
  ];

  const handleGetProducts = async (page, count, char) => {
    setLoading(true);
    const res = await getProductsService(page, count, char);
    res && setLoading(false);
    if (res.status == 200) {
      setData(res.data.data);
      setPageCount(res.data.last_page);
    }
  };
  const handleDeleteProduct = async (product) => {
    if (
      await Confirm("حذف برند", `آیا از حذف ${product.title} اطمینان دارید؟`)
    ) {
      const res = await deleteProductsService(product.id);
      if (res.status == 200) {
        Alert("انجام شد", res.data.message, "success");
        handleGetProducts(currentPage, countOnPage, searchChar);
      }
    }
  };
  const searchParams = {
    title: "جستجو",
    placeholder: "قسمتی از عنوان را وارد کنید",
  };
  useEffect(() => {
    handleGetProducts(currentPage, countOnPage, searchChar);
  }, [currentPage]);

  const handleSearch = (char) => {
    setSearchChar(char);
    handleGetProducts(1, countOnPage, char);
  };
  return (
    <>
      <PaginatedDataTable
        tableData={data}
        dataInfo={dataInfo}
        searchParams={searchParams}
        loading={loading}
        currentPage={currentPage}
        pageCount={pageCount}
        handleSearch={handleSearch}
        setCurrentPage={setCurrentPage}
      >
        <Link to="/products/add-product">
          <span className="btn btn-success d-flex justify-content-center align-items-center">
            <i className="fas fa-plus text-light"></i>
          </span>
        </Link>
      </PaginatedDataTable>
    </>
  );
};

export default TableProduct;
