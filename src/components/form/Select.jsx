import { ErrorMessage, FastField } from "formik";
import FormikError from "./FormikError";

const Select = ({
  options,
  name,
  label,
  className,
  firstItem,
  handleOnChange,
}) => {
  return (
    <div className={`col-12 ${className}`}>
      <div className="input-group mb-3 dir-ltr">
        <span className="input-group-text w_6rem justify-content-center">
          {label}
        </span>
        <FastField>
          {({ form }) => {
            return (
              <FastField
                as="select"
                className="form-control"
                id={name}
                name={name}
                onChange={
                  handleOnChange
                    ? (e) => handleOnChange(e.target.value, form)
                    : null
                }
              >
                <option>{firstItem}</option>
                {options.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.value}
                  </option>
                ))}
              </FastField>
            );
          }}
        </FastField>
      </div>
      <ErrorMessage name={name} component={FormikError} />
    </div>
  );
};

export default Select;
