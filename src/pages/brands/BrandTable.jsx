import { useEffect, useState } from "react";
import PaginatedTable from "../../components/PaginatedTable";
import AddBrand from "./AddBrand";
import Actions from "./tableAdditions/Actions";
import { apiPath } from "../../services/httpService";
import { getAllBrandsService } from "../../services/brands";

const additionField = [
  {
    title: "لوگو",
    elements: (rowData) =>
      rowData.logo ? (
        <img src={apiPath + "/" + rowData.logo} width="40" />
      ) : null,
  },
  {
    title: "عملیات",
    elements: (rowData) => <Actions rowData={rowData} />,
  },
];
const dataInfo = [
  { field: "id", title: "#" },
  { field: "original_name", title: "عنوان لاتین" },
  { field: "persian_name", title: "نام فارسی" },
  { field: "descriptions", title: "توضیحات" },
];

const searchParams = {
  title: "جستجو",
  placeholder: "قسمتی از عنوان را وارد کنید",
  searchField: "original_name",
};
const BrandTable = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleGetBrands = async () => {
    setLoading(true);
    const res = await getAllBrandsService();
    res && setLoading(false);
    if (res.status == 200) {
      setData(res.data.data);
    }
  };

  useEffect(() => {
    handleGetBrands();
  }, []);
  return (
    <PaginatedTable
      data={data}
      loading={loading}
      additionField={additionField}
      numOfPage={8}
      searchParams={searchParams}
      dataInfo={dataInfo}
    >
      <AddBrand setData={setData} />
    </PaginatedTable>
  );
};

export default BrandTable;
