import { Form, Formik } from "formik";
import { initialValues, onSubmit, validationSchema } from "./core";
import FormikControl from "../../components/form/FormikControl";
import { useEffect, useState } from "react";
import { getCategoriesServices } from "../../services/category";
import SpinnerLoad from "../../components/SpinnerLoad";
import PrevPageButton from "../../components/PrevPageButton";
import SubmitButton from "../../components/form/SubmitButton";
import { getAllGuaranteesService } from "../../services/guarantee";
import { getColorsServices } from "../../services/color";
import { getAllBrandsService } from "../../services/brands";

const AddProduct = () => {
  const [parentCategories, setParentCategories] = useState([]);
  const [mainCategories, setMainCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [colors, setColors] = useState([]);
  const [guarantees, setGuarantees] = useState([]);
  const getAllParentCategories = async () => {
    const res = await getCategoriesServices();
    if (res.status == 200) {
      setParentCategories(
        res.data.data.map((d) => {
          return { id: d.id, value: d.title };
        }),
      );
    }
  };

  const handleSetMainCategories = async (value) => {
    setMainCategories("waiting");
    if (value > 0) {
      const res = await getCategoriesServices(value);
      if (res.status == 200) {
        setMainCategories(
          res.data.data.map((d) => {
            return { id: d.id, value: d.title };
          }),
        );
      }
    } else {
      setMainCategories([]);
    }
  };

  const getAllBrands = async () => {
    const res = await getAllBrandsService();
    if (res.status == 200) {
      setBrands(
        res.data.data.map((d) => {
          return { id: d.id, value: d.original_name };
        }),
      );
    }
  };

  const getAllColors = async () => {
    const res = await getColorsServices();
    if (res.status == 200) {
      setColors(
        res.data.data.map((d) => {
          return { id: d.id, value: d.title };
        }),
      );
    }
  };

  const getAllGuarantees = async () => {
    const res = await getAllGuaranteesService();
    if (res.status == 200) {
      setGuarantees(
        res.data.data.map((d) => {
          return { id: d.id, value: d.title };
        }),
      );
    }
  };
  useEffect(() => {
    getAllParentCategories();
    getAllBrands();
    getAllColors();
    getAllGuarantees();
  }, []);
  return (
    <Formik
      initialValues={initialValues}
      onSubmit={(values, actions) => onSubmit(values, actions)}
      validationSchema={validationSchema}
    >
      {(formik) => {
        console.log(formik);
        return (
          <Form>
            <div className="container">
              <h4 className="text-center my-3">افزودن محصول جدید</h4>
              <div className="text-left col-12 col-md-6 col-lg-8 m-auto my-3">
                <PrevPageButton />
              </div>
              <div className="row justify-content-center">
                {parentCategories.length > 0 ? (
                  <FormikControl
                    className="col-12 col-md-6 col-lg-8"
                    control="select"
                    name="parentCats"
                    options={parentCategories}
                    label="دسته والد *"
                    firstItem="دسته مورد نظر را انتخاب کنید..."
                    handleOnChange={handleSetMainCategories}
                  />
                ) : null}

                {mainCategories == "waiting" ? (
                  <SpinnerLoad isSmall={true} colorClass={"text-primary"} />
                ) : null}

                <FormikControl
                  label="دسته اصلی *"
                  className="col-md-6 col-lg-8"
                  control="searchableSelect"
                  options={
                    typeof mainCategories == "object" ? mainCategories : []
                  }
                  name="category_ids"
                  firstItem="دسته مورد نظر را انتخاب کنبد..."
                  resultType="string"
                />

                <FormikControl
                  className="col-12 col-md-6 col-lg-8"
                  control="input"
                  name="title"
                  type="text"
                  label="عنوان *"
                  placeholder="فقط از اعداد و حروف استفاده کنید..."
                />

                <FormikControl
                  className="col-12 col-md-6 col-lg-8"
                  control="input"
                  name="price"
                  type="number"
                  label="قیمت *"
                  placeholder="فقط از اعداد استفاده کنید(تومان)"
                />

                <FormikControl
                  className="col-12 col-md-6 col-lg-8"
                  control="input"
                  name="weight"
                  type="number"
                  label="وزن"
                  placeholder="فقط از اعداد استفاده کنید(گرم)"
                />

                <FormikControl
                  className="col-12 col-md-6 col-lg-8"
                  control="select"
                  name="brand_id"
                  label="برند"
                  options={brands}
                  firstItem="برند مورد نظر را انتخاب کنید..."
                />

                <FormikControl
                  className="col-12 col-md-6 col-lg-8"
                  control="searchableSelect"
                  name="color_ids"
                  label="رنگ"
                  options={colors}
                  firstItem="رنگ مورد نظر را انتخاب کنید..."
                  resultType="string"
                />

                <FormikControl
                  className="col-12 col-md-6 col-lg-8"
                  control="searchableSelect"
                  name="guarantiees_ids"
                  label="گارانتی"
                  options={guarantees}
                  firstItem="گارانتی مورد نظر را انتخاب کنید..."
                  resultType="string"
                />

                <FormikControl
                  className="col-12 col-md-6 col-lg-8"
                  control="textarea"
                  name="descriptions"
                  label="توضیحات"
                  placeholder="فقط از حروف و اعداد استفاده شود"
                />

                <FormikControl
                  className="col-12 col-md-6 col-lg-8"
                  control="textarea"
                  name="short_descriptions"
                  label="توضیحات کوتاه"
                  placeholder="فقط از حروف و اعداد استفاده شود"
                />

                <FormikControl
                  className="col-12 col-md-6 col-lg-8"
                  control="textarea"
                  name="cart_descriptions"
                  label="توضیحات سبد"
                  placeholder="فقط از حروف و اعداد استفاده شود"
                />

                <FormikControl
                  className="col-12 col-md-6 col-lg-8"
                  control="file"
                  name="image"
                  label="تصویر"
                  placeholder="تصویر"
                />

                <FormikControl
                  className="col-12 col-md-6 col-lg-8"
                  control="input"
                  name="alt_image"
                  type="text"
                  label="توضیح تصویر"
                  placeholder="فقط از حروف و اعداد استفاده شود"
                />

                <FormikControl
                  className="col-12 col-md-6 col-lg-8"
                  control="input"
                  name="keywords"
                  type="text"
                  label="کلمات کلیدی"
                  placeholder="مثلا: تست1-تست2-تست3"
                />

                <FormikControl
                  className="col-12 col-md-6 col-lg-8"
                  control="input"
                  name="stock"
                  type="number"
                  label="موجودی"
                  placeholder="فقط از اعداد استفاده شود(عدد)"
                />

                <FormikControl
                  className="col-12 col-md-6 col-lg-8"
                  control="input"
                  name="discount"
                  type="number"
                  label="درصد تخفیف"
                  placeholder="فقط از اعداد استفاده شود(درصد)"
                />

                <div className="btn_box text-center col-12 col-md-6 col-lg-8 mt-4">
                  <SubmitButton />
                  <PrevPageButton className="me-2" />
                </div>
              </div>
            </div>
          </Form>
        );
      }}
    </Formik>
  );
};

export default AddProduct;
