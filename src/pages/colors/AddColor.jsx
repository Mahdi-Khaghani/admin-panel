import { FastField, Form, Formik } from "formik";
import ModalContainer from "../../components/ModalContainer";
import { initialValues, onSubmit, validationSchema } from "./core";
import FormikControl from "../../components/form/FormikControl";
import SubmitButton from "../../components/form/SubmitButton";
import { useEffect, useState } from "react";

const AddColor = ({ setColorToEdit, colorToEdit, setData }) => {
  const [reInitialValues, setReInitialValues] = useState(null);
  const [colorPickerValue, setColorPickerValue] = useState("#000");

  useEffect(() => {
    if (colorToEdit) {
      setColorPickerValue(colorToEdit.code);
      setReInitialValues({
        title: colorToEdit.title,
        code: colorToEdit.code,
      });
    } else {
      setColorPickerValue("#000");
      setReInitialValues(null);
    }
  }, [colorToEdit]);
  const handleChangeColorField = (e, form) => {
    setColorPickerValue(e.target.value);
    form.setFieldValue("code", e.target.value);
  };
  return (
    <>
      <button
        className="btn btn-success d-flex justify-content-center align-items-center"
        data-bs-toggle="modal"
        data-bs-target="#add_color_modal"
        onClick={() => setColorToEdit(null)}
      >
        <i className="fas fa-plus text-light"></i>
      </button>
      <ModalContainer
        fullScreen={false}
        id={"add_color_modal"}
        title={colorToEdit ? "ویرایش رنگ" : "افزودن رنگ جدید"}
      >
        <div className="container">
          <div className="row justify-content-center">
            <Formik
              initialValues={reInitialValues || initialValues}
              onSubmit={(values, actions) =>
                onSubmit(values, actions, setData, colorToEdit)
              }
              validationSchema={validationSchema}
              enableReinitialize
            >
              <Form>
                <FormikControl
                  control="input"
                  type="text"
                  name="title"
                  label="عنوان"
                  placeholder="فقط حروف و اعداد"
                />
                <FastField>
                  {({ form }) => {
                    return (
                      <div className="col-12 d-flex align-items justify-content-start">
                        <label
                          htmlFor="exampleColorInput"
                          className="form-label m-0"
                        >
                          انتخاب رنگ
                        </label>
                        <input
                          type="color"
                          className="form-control form-control-color mx-3"
                          id="code"
                          name="code"
                          value={colorPickerValue}
                          title="انتخاب رنگ"
                          onChange={(e) => handleChangeColorField(e, form)}
                        />
                      </div>
                    );
                  }}
                </FastField>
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

export default AddColor;
