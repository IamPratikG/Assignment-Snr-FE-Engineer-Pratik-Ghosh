import { useEffect, useState } from "react";
import { useFormBuilder } from "../../context/FormBuilderContext";
import type { FormSchema, Field } from "../../utils/schema";
import "./JsonEditor.css";

export default function JsonEditor() {
  const { form, setForm } = useFormBuilder();

  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isValid, setIsValid] = useState(true);
  const [success, setSuccess] = useState<string | null>(null);

  /**
   * Reset editor whenever tab is entered
   */
  useEffect(() => {
    const json = JSON.stringify(form, null, 2);
    setText(json);
    setError(null);
    setIsValid(true);
  }, [form]);

  /**
   * Validate JSON structure safely
   */
  const validateSchema = (value: string): boolean => {
    try {
      const parsed: FormSchema = JSON.parse(value);

      if (!parsed.name || !Array.isArray(parsed.fields)) {
        throw new Error("Schema must have 'name' and 'fields'");
      }

      const validateFields = (fields: Field[]): boolean => {
        return fields.every((f) => {
          if (!f.id || !f.type || !f.label) return false;

          if (f.type === "group") {
            return Array.isArray(f.children) && validateFields(f.children);
          }

          if (f.type === "number") {
            if (
              (f.min !== undefined && typeof f.min !== "number") ||
              (f.max !== undefined && typeof f.max !== "number")
            ) {
              return false;
            }
          }

          return true;
        });
      };

      if (!validateFields(parsed.fields)) {
        throw new Error("Invalid field structure");
      }

      setError(null);
      setIsValid(true);
      return true;
    } catch (e: unknown) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("Invalid JSON");
      }
      setIsValid(false);
      setSuccess(null);
      return false;
    }
  };

  /**
   * Handle JSON edit / paste
   */
  const handleChange = (value: string) => {
    setText(value);
    validateSchema(value);
    setSuccess(null);
  };

  /**
   * Generate form ONLY if JSON is valid
   */
  const handleGenerateForm = () => {
    if (!validateSchema(text)) return;
    setForm(JSON.parse(text));
    setSuccess("Form generated successfully.");
  };

  /**
   * Export JSON to clipboard
   */
  const handleExport = async () => {
    await navigator.clipboard.writeText(JSON.stringify(form, null, 2));
  };

  return (
    <div className="panel json-editor">
      <div className="json-toolbar">
        <button onClick={handleExport}>Export JSON</button>
        <button disabled={!isValid} onClick={handleGenerateForm}>
          Generate Form
        </button>
      </div>

      {success && <div className="json-success">{success}</div>}
      {error && <div className="json-error">{error}</div>}

      <textarea
        rows={20}
        value={text}
        onChange={(e) => handleChange(e.target.value)}
      />
    </div>
  );
}
