import { creatNewCategory, editCategoryService } from "../../services/category";
import { Alert } from "../../utils/alert";
import * as Yup from "yup";

export const initialsValues = {
  parent_id: "",
  title: "",
  description: "",
  image: null,
  is_active: true,
  show_in_menu: true,
};

export const onSubmit = async (values, actions, setForceRender, editId) => {
  try {
    values = {
      ...values,
      is_active: values.is_active ? 1 : 0,
      show_in_menu: values.show_in_menu ? 1 : 0,
    };
    if (editId) {
      const res = await editCategoryService(editId, values);
      console.log(res);
      if (res.status >= 200 && res.status < 300) {
        Alert("عملیات موفق", res.data.message, "success");
        setForceRender((last) => last + 1);
      }
    } else {
      const res = await creatNewCategory(values);
      if (res.status >= 200 && res.status < 300) {
        Alert("عملیات موفق", res.data.message, "success");
        actions.resetForm();
        setForceRender((last) => last + 1);
      }
    }
  } catch (error) {
    console.log(error);
  }
  console.log(values.image);
};

export const validationSchema = Yup.object({
  parent_id: Yup.number().transform((value, originalValue) =>
    originalValue === "" ? undefined : value,
  ),
  title: Yup.string()
    .required("لطفا این قسمت را کامل کنید")
    .matches(
      /^[\u0600-\u06ff\sa-zA-Z0-9@!%$?&]/,
      "فقط از حروف و اعداد استفاده شود",
    ),
  description: Yup.string().matches(
    /^[\u0600-\u06ff\sa-zA-Z0-9@!%$?&]+$/,
    "فقط از حروف و اعداد استفاده شود",
  ),
  image: Yup.mixed()
    .test(
      "filesize",
      "حجم فایل نمی تواند بیشتر از 500 کیلوبایت باشد!",
      (value) => (!value ? true : value.size <= 500 * 1024),
    )
    .test("format", "فرمت فایل باید jpg باشد", (value) =>
      !value ? true : value.type == "image/jpeg",
    ),
  is_active: Yup.boolean(),
  show_in_menu: Yup.boolean(),
});

export const editValidationSchema = Yup.object({
  parent_id: Yup.number().transform((value, originalValue) =>
    originalValue === "" ? undefined : value,
  ),

  title: Yup.string()
    .required("لطفا این قسمت را کامل کنید")
    .matches(
      /^[\u0600-\u06ff\sa-zA-Z0-9@!%$?&]+$/,
      "فقط از حروف و اعداد استفاده شود",
    ),

  description: Yup.string(),

  is_active: Yup.boolean(),
  show_in_menu: Yup.boolean(),
});
