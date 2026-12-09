import { useEffect, useState } from "react";
import PaginatedTable from "../../components/PaginatedTable";
import AddBrand from "./AddBrand";
import Actions from "./tableAdditions/Actions";
import { apiPath } from "../../services/httpService";
import {
  deleteBrandsService,
  getAllBrandsService,
} from "../../services/brands";
import { Alert, Confirm } from "../../utils/alert";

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
  const [brandToEdit, setBrandToEdit] = useState(null);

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
      elements: (rowData) => (
        <Actions rowData={rowData} handleDeleteBrand={handleDeleteBrand} setBrandToEdit={setBrandToEdit} />
      ),
    },
  ];

  const handleGetBrands = async () => {
    setLoading(true);
    const res = await getAllBrandsService();
    res && setLoading(false);
    if (res.status == 200) {
      setData(res.data.data);
    }
  };

  const handleDeleteBrand = async (brand) => {
    if (
      await Confirm(
        "حذف برند",
        `آیا از حذف ${brand.original_name} اطمینان دارید؟`,
      )
    ) {
      const res = await deleteBrandsService(brand.id);
      if (res.status == 200) {
        Alert("انجام شد", res.data.message, "success");
        setData((lastData) => lastData.filter((d) => d.id != brand.id));
      }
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
      <AddBrand
        setData={setData}
        brandToEdit={brandToEdit}
        setBrandToEdit={setBrandToEdit}
      />
    </PaginatedTable>
  );
};

export default BrandTable;
