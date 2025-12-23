import { useState } from "react";
import type { Field } from "../../utils/schema";
import { useFormBuilder } from "../../context/FormBuilderContext";
import "./FormPreview.css";

export default function FormPreview() {
  const { form } = useFormBuilder();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);

  if (!form) return null;

  const validate = (formData: Record<string, string>) => {
    const nextErrors: Record<string, string> = {};

    const walk = (fields: Field[]) => {
      fields.forEach((field) => {
        if (field.type === "group") {
          walk(field.children);
          return;
        }

        const value = formData[field.id];

        if (field.required && !value) {
          nextErrors[field.id] = "This field is required";
          return;
        }

        if (field.type === "number" && value) {
          const num = Number(value);

          if (Number.isNaN(num)) {
            nextErrors[field.id] = "Must be a valid number";
            return;
          }

          if (field.min !== undefined && num < field.min) {
            nextErrors[field.id] = `Minimum value is ${field.min}`;
            return;
          }

          if (field.max !== undefined && num > field.max) {
            nextErrors[field.id] = `Maximum value is ${field.max}`;
            return;
          }
        }
      });
    };

    walk(form.fields);
    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSuccess(false);

    const formData = Object.fromEntries(
      new FormData(e.currentTarget).entries()
    ) as Record<string, string>;

    if (validate(formData)) {
      setSuccess(true);
    } else {
      setSuccess(false);
    }
  };

  const renderField = (field: Field) => {
    if (field.type === "group") {
      return (
        <fieldset key={field.id} className="preview-group">
          <legend>{field.label || "Group"}</legend>
          {field.children.map(renderField)}
        </fieldset>
      );
    }

    return (
      <div key={field.id} className="preview-field">
        <label htmlFor={field.id}>
          {field.label}
          {field.required && <span className="required">*</span>}
        </label>

        {field.type === "text" && (
          <input id={field.id} name={field.id} type="text" />
        )}

        {field.type === "number" && (
          <input id={field.id} name={field.id} type="number" />
        )}

        {errors[field.id] && <div className="error">{errors[field.id]}</div>}
      </div>
    );
  };

  return (
    <div className="panel">
      <h2>{form.name}</h2>
      {form.description && <p>{form.description}</p>}

      {success && <div className="success">✅ Form submitted successfully</div>}

      <form onSubmit={handleSubmit}>
        {form.fields.map(renderField)}
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
