import * as Yup from "yup";
import { Alert } from "../../utils/alert";
import { addNewColorsService, editColorsService } from "../../services/color";

export const initialValues = {
  title: "",
  code: "#563d7c",
};

export const onSubmit = async (values, actions, setData, colorToEdit) => {
  if (colorToEdit) {
    const res = await editColorsService(colorToEdit.id, values);
    if (res.status == 200) {
      Alert("انجام شد", res.data.message, "success");
      setData((lastData) => {
        let newData = [...lastData];
        let index = newData.findIndex((d) => d.id == colorToEdit.id);
        newData[index] = res.data.data;
        return newData;
      });
    }
  } else {
    const res = await addNewColorsService(values);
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
  code: Yup.string().required("لطفاکد رنگ را کامل کنید"),
});
