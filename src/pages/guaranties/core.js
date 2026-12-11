import * as Yup from "yup";
import { Alert } from "../../utils/alert";
import {
  addNewGuaranteesService,
  editGuaranteesService,
} from "../../services/guarantee";

export const initialValues = {
  title: "",
  descriptions: "",
  length: "",
  length_unit: "",
};

export const onSubmit = async (values, actions, setData, guaranteeToEdit) => {
  if (guaranteeToEdit) {
    const res = await editGuaranteesService(guaranteeToEdit.id, values);
    if (res.status == 200) {
      Alert("انجام شد", res.data.message, "success");
      setData((lastData) => {
        let newData = [...lastData];
        let index = newData.findIndex((d) => d.id == guaranteeToEdit.id);
        newData[index] = res.data.data;
        return newData;
      });
    }
  } else {
    const res = await addNewGuaranteesService(values);
    if (res.status == 201) {
      Alert("انجام شد", res.data.message, "success");
      setData((lastData) => [...lastData, res.data.data]);
    }
  }
};

export const validationSchema = Yup.object({
  title: Yup.string()
    .required("لطفا این قسمت را کامل کنید")
    .matches(
      /^[\u0600-\u06ff\sa-zA-Z0-9@!%$?&]+$/,
      "فقط از حروف و اعداد استفاده شود",
    ),
  descriptions: Yup.string().matches(
    /^[\u0600-\u06ff\sa-zA-Z0-9@!%$?&]+$/,
    "فقط از حروف و اعداد استفاده شود",
  ),
  length: Yup.number(),
  length_unit: Yup.string().matches(
    /^[\u0600-\u06ff\sa-zA-Z0-9@!%$?&]+$/,
    "فقط از حروف و اعداد استفاده شود",
  ),
});
