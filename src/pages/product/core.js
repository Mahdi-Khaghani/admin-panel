import * as Yup from "yup";
import {
  creatNewProductService,
  editProductService,
} from "../../services/products";
import { Alert } from "../../utils/alert";

export const initialValues = {
  category_ids: "",
  title: "",
  price: "",
  weight: null,
  brand_id: null,
  color_ids: "",
  guarantee_ids: "",
  descriptions: "",
  short_descriptions: "",
  cart_descriptions: "",
  image: null,
  alt_image: "",
  keywords: "",
  stock: null,
  discount: null,
};

export const onSubmit = async (values, productToEdit) => {
  console.log("start");
  if (productToEdit) {
    console.log("productedit");
    const res = await editProductService(productToEdit.id, values);
    if (res.status == 200) {
      Alert("انجام شد", res.data.message, "success");
    }
  } else {
    const res = await creatNewProductService(values);
    if (res.status == 201) {
      Alert("انجام شد", res.data.message, "success");
    }
  }
};

export const validationSchema = Yup.object({
  category_ids: Yup.string()
    .required("لطفا این قسمت را پر کنید")
    .matches(/^[0-9\s-]+$/, "فقط از اعداد و خط تیره استفاده شود"),
  title: Yup.string()
    .required("لطفا این قسمت را پر کنید")
    .matches(
      /^[\u0600-\u06FF\sa-zA-Z0-9@!%-.$?&]+$/,
      "فقط از اعداد و خط تیره استفاده شود",
    ),
  price: Yup.string().required("لطفا این قسمت را پر کنید"),
  weight: Yup.string(),
  brand_id: Yup.string(),
  color_ids: Yup.string().matches(
    /^[0-9\s-]+$/,
    "فقط از اعداد و خط تیره استفاده شود",
  ),
  guarantee_ids: Yup.string().matches(
    /^[0-9\s-]+$/,
    "فقط از اعداد و خط تیره استفاده شود",
  ),
  descriptions: Yup.string().matches(
    /^[\u0600-\u06FF\sa-zA-Z0-9@!%-.$?&]+$/,
    "فقط از اعداد وحروف استفاده شود",
  ),
  short_descriptions: Yup.string().matches(
    /^[\u0600-\u06FF\sa-zA-Z0-9@!%-.$?&]+$/,
    "فقط از اعداد وحروف استفاده شود",
  ),
  cart_descriptions: Yup.string().matches(
    /^[\u0600-\u06FF\sa-zA-Z0-9@!%-.$?&]+$/,
    "فقط از اعداد وحروف استفاده شود",
  ),
  image: Yup.mixed()
    .nullable()
    .notRequired()
    .test(
      "filesize",
      "حجم فایل نمی تواند بیشتر از 500 کیلوبایت باشد!",
      (value) =>
        !value || typeof value === "string" || value.size <= 500 * 1024,
    )
    .test(
      "format",
      "فرمت فایل باید jpg باشد",
      (value) =>
        !value || typeof value === "string" || value.type === "image/jpeg",
    ),
  alt_image: Yup.string().matches(
    /^[\u0600-\u06FF\sa-zA-Z0-9@!%-.$?&]+$/,
    "فقط از اعداد وحروف استفاده شود",
  ),
  keywords: Yup.string().matches(
    /^[\u0600-\u06FF\sa-zA-Z0-9@!%-.$?&]+$/,
    "فقط از اعداد وحروف استفاده شود",
  ),
  stock: Yup.string(),
  discount: Yup.string(),
});
