import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import PaginatedTable from "../../../components/PaginatedTable";
import ShowInFilter from "./ShowInFilter";
import AttrAction from "./AttrAction";
import PrevPageButton from "../../../components/PrevPageButton";
import {
  deleteCategoryAttrsService,
  getCategoryAttrsService,
} from "../../../services/categoryAttr";
import { Alert, Confirm } from "../../../utils/alert";
import AddAttr from "./AddAttr";

const Attributes = () => {
  const location = useLocation();
  const [data, setData] = useState([]);
  const [attrToEdit, setAttrToEdit] = useState(null);
  const [reIntialValues, setReIntialValues] = useState(null);

  const [loading, setLoading] = useState(false);

  const dataInfo = [
    { field: "id", title: "#" },
    { field: "title", title: "عنوان محصول" },
    { field: "unit", title: "واحد" },
  ];

  const additionField = [
    {
      title: "نمایش در فیلتر",
      elements: (rowData) => <ShowInFilter rowData={rowData} />,
    },
    {
      title: "عملیات",
      elements: (rowData) => (
        <AttrAction
          rowData={rowData}
          attrToEdit={attrToEdit}
          setAttrToEdit={setAttrToEdit}
          handleDeleteCategoriesAttr={handleDeleteCategoriesAttr}
        />
      ),
    },
  ];

  const searchParams = {
    title: "جستجو",
    placeholder: "قسمتی از عنوان را وارد کنید",
    searchField: "title",
  };

  const handleGetCategoriesAttr = async () => {
    setLoading(true);
    try {
      const res = await getCategoryAttrsService(location.state.categoryData.id);
      if (res.status == 200) {
        setData(res.data.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCategoriesAttr = async (attr) => {
    if (
      await Confirm("حذف دسته بندی", `ایا از حذف ${attr.title} اطمینان دارید؟`)
    )
      try {
        {
          const res = await deleteCategoryAttrsService(attr.id);
          if (res.status == 200) {
            Alert("انجام شد", res.data.message, "success");
            setData((lastData) => [...lastData].filter((d) => d.id != attr.id));
          }
        }
      } catch (error) {
        console.log(error.message);
      }
  };

  useEffect(() => {
    if (attrToEdit) {
      setReIntialValues({
        title: attrToEdit.title,
        unit: attrToEdit.unit,
        in_filter: attrToEdit.in_filter ? true : false,
      });
    } else setReIntialValues(null);
  }, [attrToEdit]);

  useEffect(() => {
    handleGetCategoriesAttr();
  }, []);
  return (
    <>
      <h4 className="text-center my-3">مدیریت ویژگی های دسته بندی</h4>
      <h6 className="text-center my-3">
        ویژگی های :
        <span className="text-primary ">
          {location.state.categoryData.title}
        </span>
      </h6>
      <div className="container">
        <div className="row justify-content-center">
          <AddAttr
            attrToEdit={attrToEdit}
            reIntialValues={reIntialValues}
            setAttrToEdit={setAttrToEdit}
            setData={setData}
            location={location}
          />
          <hr />

          <PaginatedTable
            data={data}
            dataInfo={dataInfo}
            additionField={additionField}
            searchParams={searchParams}
            loading={loading}
          >
            <PrevPageButton />
          </PaginatedTable>
        </div>
      </div>
    </>
  );
};

export default Attributes;
