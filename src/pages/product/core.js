import * as Yup from "yup";
import { creatNewProductService } from "../../services/products";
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

export const onSubmit = async (values) => {
  const res = await creatNewProductService(values)
  if(res.status == 201){
    Alert("انجام شد",res.data.message,'success')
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
  price: Yup.number().required("لطفا این قسمت را پر کنید"),
  weight: Yup.number(),
  brand_id: Yup.number(),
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
    .test(
      "filesize",
      "حجم فایل نمی تواند بیشتر از 500 کیلوبایت باشد!",
      (value) => (!value ? true : value.size <= 500 * 1024),
    )
    .test("format", "فرمت فایل باید jpg باشد", (value) =>
      !value ? true : value.type == "image/jpeg",
    ),
  alt_image: Yup.string().matches(
    /^[\u0600-\u06FF\sa-zA-Z0-9@!%-.$?&]+$/,
    "فقط از اعداد وحروف استفاده شود",
  ),
  keywords: Yup.string().matches(
    /^[\u0600-\u06FF\sa-zA-Z0-9@!%-.$?&]+$/,
    "فقط از اعداد وحروف استفاده شود",
  ),
  stock: Yup.number(),
  discount: Yup.number(),
});
