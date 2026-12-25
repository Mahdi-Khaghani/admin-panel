import { ErrorMessage, Field } from "formik";
import FormikError from "./FormikError";

const Select = ({
  options,
  name,
  label,
  className,
  firstItem,
  handleOnChange,
}) => {
  const setOptions = () => {
    return (
      <>
        <option value="">{firstItem}</option>
        {options.map((o) => (
          <option key={o.id} value={o.id}>
            {o.value}
          </option>
        ))}
      </>
    );
  };

  return (
    <div className={`col-12 ${className}`}>
      <div className="input-group mb-3 dir_ltr">
        <Field name={name}>
          {({ field, form }) => (
            <select
              {...field}
              className="form-control"
              id={name}
              onChange={(e) => {
                field.onChange(e);
                handleOnChange?.(e.target.value, form);
              }}
            >
              {setOptions()}
            </select>
          )}
        </Field>

        <span className="input-group-text w_6rem justify-content-center">
          {label}
        </span>
      </div>

      <ErrorMessage name={name} component={FormikError} />
    </div>
  );
};

export default Select;
