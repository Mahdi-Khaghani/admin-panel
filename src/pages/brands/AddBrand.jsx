import { Form, Formik } from "formik";
import ModalContainer from "../../components/ModalContainer";
import FormikControl from "../../components/form/FormikControl";
import { initialValues, onSubmit, validationSchema } from "./core";
import SubmitButton from "../../components/form/SubmitButton";

const AddBrand = ({ setData }) => {
  return (
    <>
      <button
        className="btn btn-success d-flex justify-content-center align-items-center"
        data-bs-toggle="modal"
        data-bs-target="#add_brand_modal"
      >
        <i className="fas fa-plus text-light"></i>
      </button>

      <ModalContainer
        fullScreen={false}
        id="add_brand_modal"
        title="افزودن برند"
      >
        <div className="container">
          <div className="row justify-content-center">
            <Formik
              initialValues={initialValues}
              onSubmit={(values, actions) => onSubmit(values, actions, setData)}
              validationSchema={validationSchema}
            >
              <Form>
                <FormikControl
                  control="input"
                  type="text"
                  name="original_name"
                  label="عنوان لاتین"
                  placeholder="کیبورد را در حالت لاتین قرار دهید"
                />
                <FormikControl
                  control="input"
                  type="text"
                  name="persian_name"
                  label="عنوان فارسی"
                  placeholder="کیبورد را در حالت لاتین قرار دهید"
                />
                <FormikControl
                  control="textarea"
                  name="descriptions"
                  label="توضیحات"
                  placeholder="توضیحات"
                />
                <FormikControl
                  control="file"
                  name="logo"
                  label="تصویر"
                  placeholder="تصویر"
                />
                <div className="btn_box text-center col-12 col-md-6 col-lg-8 mt-4">
                  <SubmitButton />
                </div>
              </Form>
            </Formik>
          </div>
        </div>
      </ModalContainer>
    </>
  );
};

export default AddBrand;
