import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import PaginatedTable from "../../../components/PaginatedTable";
import ShowInFilter from "./ShowInFilter";
import AttrAction from "./AttrAction";
import PrevPageButton from "../../../components/PrevPageButton";
import {
  addcategoryAttrService,
  editCategoryAttrsService,
  getCategoryAttrsService,
} from "../../../services/categoryAttr";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import FormikControl from "../../../components/form/FormikControl";
import SubmitButton from "../../../components/form/SubmitButton";
import { Alert } from "../../../utils/alert";

const initialValues = {
  title: "",
  unit: "",
  in_filter: true,
};

const onSubmit = async (
  values,
  actions,
  categoryId,
  setData,
  attrToEdit,
  setAttrToEdit,
) => {
  try {
    values = {
      ...values,
      in_filter: values.in_filter ? 1 : 0,
    };
    if (attrToEdit) {
      const res = await editCategoryAttrsService(attrToEdit.id, values);
      if (res.status == 200) {
        setData((oldData) => {
          const newData = [...oldData];
          const index = newData.findIndex((d) => d.id == attrToEdit.id);
          newData[index] = res.data.data;
          return newData;
        });
        Alert("انجام شد", res.data.message, "success");
        setAttrToEdit(null);
      }
    } else {
      const res = await addcategoryAttrService(categoryId, values);
      if (res.status == 201) {
        Alert("انجام شد", res.data.message, "success");
        setData((oldData) => [...oldData, res.data.data]);
      }
    }
  } catch (error) {
    console.log(error.message);
  }
};

const validationSchema = Yup.object({
  title: Yup.string()
    .required("لطفا این قسمت را کامل کنید")
    .matches(
      /^[\u0600-\u06ff\sa-zA-Z0-9@!%$?&]/,
      "فقط از حروف و اعداد استفاده شود",
    ),
  unit: Yup.string().required("لطفا این قسمت را کامل کنید"),
  in_filter: Yup.boolean(),
});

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
          <Formik
            initialValues={reIntialValues || initialValues}
            onSubmit={(values, actions) =>
              onSubmit(
                values,
                actions,
                location.state.categoryData.id,
                setData,
                attrToEdit,
                setAttrToEdit,
              )
            }
            validationSchema={validationSchema}
            enableReinitialize
          >
            <Form>
              <div
                className={`row my-3 ${attrToEdit ? "alert-danger danger-shadow" : ""} justify-content-center align-items-center is_inline`}
              >
                <FormikControl
                  control="input"
                  type="text"
                  name="title"
                  label="عنوان"
                  className="col-12 col-md-6 col-lg-4 my-1"
                  placeholder="عنوان ویژگی جدید"
                />
                <FormikControl
                  control="input"
                  type="text"
                  name="unit"
                  label="واحد"
                  className="col-12 col-md-6 col-lg-4 my-1"
                  placeholder="واحد ویژگی جدید"
                />

                <div className="col-8 col-lg-2 my-1">
                  <FormikControl
                    control="switch"
                    name="in_filter"
                    label="نمایش در فیلتر"
                  />
                </div>
                <div className="col-4 col-lg-2 d-flex gap-3 justify-content-center align-items-start my-1">
                  <SubmitButton />

                  {attrToEdit ? (
                    <button
                      className="btn btn-sm btn-secondary"
                      onClick={() => setAttrToEdit(null)}
                    >
                      انصراف
                    </button>
                  ) : null}
                </div>
              </div>
            </Form>
          </Formik>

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
