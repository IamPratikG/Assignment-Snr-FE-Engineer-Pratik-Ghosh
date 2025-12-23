import { useFormBuilder } from "../../context/FormBuilderContext";
import FieldEditor from "./FieldEditor";
import "./FormBuilder.css";

export default function FormBuilder() {
  const { form, setForm } = useFormBuilder();

  return (
    <div className="panel">
      <input
        placeholder="Form name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <textarea
        placeholder="Form description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <FieldEditor
        fields={form.fields}
        onChange={(fields) => setForm({ ...form, fields })}
      />
    </div>
  );
}
