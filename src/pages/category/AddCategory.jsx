import { Formik, Form } from "formik";
import ModalContainer from "../../components/ModalContainer";
import FormikControl from "../../components/form/FormikControl";
import { useContext, useEffect, useState } from "react";
import {
  getCategoriesServices,
  getSingleCategoryService,
} from "../../services/category";
import { Alert } from "../../utils/alert";
import SubmitButton from "../../components/form/SubmitButton";
import { useParams } from "react-router-dom";
import { CategoryContext } from "../../context/categoryContext";
import {
  editValidationSchema,
  initialsValues,
  onSubmit,
  validationSchema,
} from "./core";

const AddCategory = ({ setForceRender }) => {
  const [parents, setParents] = useState([]);
  const { editId, setEditId } = useContext(CategoryContext);
  const params = useParams();
  const [reInitialValues, setReInitialValues] = useState(null);
  const [editCategory, setEditCategory] = useState();
  const handleGetParentsCategories = async () => {
    try {
      const res = await getCategoriesServices();
      if (res.status == 200) {
        const allParents = res.data.data;
        setParents(
          allParents.map((p) => {
            return { id: p.id, value: p.title };
          }),
        );
      }
    } catch {
      Alert("مشکل!", "متاسفانه دسته بندی های والد دریافت نشد!", "warning");
    }
  };

  const handleGetSingleCategory = async () => {
    try {
      const res = await getSingleCategoryService(editId);
      if (res.status == 200) {
        const oldCategory = res.data.data;
        setEditCategory(oldCategory);
      }
    } catch {
      Alert("مشکل!", "متاسفانه دسته مورد نظردریافت نشد!", "warning");
    }
  };
  useEffect(() => {
    if (editId) handleGetSingleCategory();
    else setEditCategory(null);
  }, [editId]);

  useEffect(() => {
    handleGetParentsCategories();
  }, []);

  useEffect(() => {
    if (editCategory) {
      setReInitialValues({
        parent_id: editCategory.parent_id || "",
        title: editCategory.title,
        description: editCategory.description,
        image: null,
        is_active: editCategory.is_active ? true : false,
        show_in_menu: editCategory.show_in_menu ? true : false,
      });
    } else if (params.categoryId) {
      setReInitialValues({
        ...initialsValues,
        parent_id: params.categoryId,
      });
    } else {
      setReInitialValues(null);
    }
  }, [params.categoryId, editCategory]);
  return (
    <>
      <button
        className="btn btn-success d-flex justify-content-center align-items-center"
        data-bs-toggle="modal"
        data-bs-target="#add_product_category_modal"
        onClick={() => setEditId(null)}
      >
        <i className="fas fa-plus text-light"></i>
      </button>
      <ModalContainer
        fullScreen={true}
        id="add_product_category_modal"
        title={
          editId
            ? "ویرایش :" + (editCategory ? editCategory.title : "")
            : "افزودن دسته محصولات"
        }
      >
        <Formik
          initialValues={reInitialValues || initialsValues}
          onSubmit={(values, actions) => {
            console.log(values);
            onSubmit(values, actions, setForceRender, editId);
          }}
          validationSchema={editId ? editValidationSchema : validationSchema}
          enableReinitialize
        >
          <Form>
            <div className="container">
              <div className="row justify-content-center">
                {parents.length > 0 ? (
                  <FormikControl
                    className="col-md-6 col-lg-8"
                    control="select"
                    options={parents}
                    name="parent_id"
                    label="دسته والد"
                  />
                ) : null}

                <FormikControl
                  className="col-md-6 col-lg-8"
                  control="input"
                  type="text"
                  name="title"
                  label="عنوان دسته"
                  placeholder="عنوان دسته"
                />

                <FormikControl
                  className="col-md-6 col-lg-8"
                  control="textarea"
                  type="text"
                  name="description"
                  label="توضیحات"
                  placeholder="توضیحات"
                />
                {!editId ? (
                  <FormikControl
                    className="col-md-6 col-lg-8"
                    control="file"
                    name="image"
                    label="تصویر"
                    placeholder="تصویر"
                  />
                ) : null}

                <div className="col-12 col-md-6 col-lg-8 row justify-content-center">
                  <div className="form-check form-switch col-5 col-md-2">
                    <FormikControl
                      control="switch"
                      name="is_active"
                      label="وضعیت فعال"
                    />
                  </div>
                  <div className="form-check form-switch col-5 col-md-2">
                    <FormikControl
                      control="switch"
                      name="show_in_menu"
                      label="نمایش در منو"
                    />
                  </div>
                </div>
                <div className="btn_box text-center col-12 col-md-6 col-lg-8 mt-4">
                  <SubmitButton />
                </div>
              </div>
            </div>
          </Form>
        </Formik>
      </ModalContainer>
    </>
  );
};

export default AddCategory;
