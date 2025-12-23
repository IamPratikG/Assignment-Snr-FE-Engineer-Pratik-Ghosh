import type {
  Field,
  TextField,
  NumberField,
  GroupField,
  FieldType,
} from "../../utils/schema";
import TextFieldControl from "./controls/TextFieldControl";
import NumberFieldControl from "./controls/NumberFieldControl";
import GroupFieldControl from "./controls/GroupFieldControl";
import "./FieldEditor.css";
import { useCallback } from "react";

interface Props {
  fields: Field[];
  onChange: (fields: Field[]) => void;
}

export default function FieldEditor({ fields, onChange }: Props) {
  const update = useCallback(
    (index: number, field: Field) => {
      const next = [...fields];
      next[index] = field;
      onChange(next);
    },
    [fields, onChange]
  );

  const remove = useCallback(
    (index: number) => {
      onChange(fields.filter((_, i) => i !== index));
    },
    [fields, onChange]
  );

  const move = useCallback(
    (index: number, dir: -1 | 1) => {
      const target = index + dir;
      if (target < 0 || target >= fields.length) return;
      const next = [...fields];
      [next[index], next[target]] = [next[target], next[index]];
      onChange(next);
    },
    [fields, onChange]
  );

  const add = useCallback(
    (type: FieldType) => {
      onChange([
        ...fields,
        {
          id: crypto.randomUUID(),
          type,
          label: "",
          required: false,
          ...(type === "group" ? { children: [] } : {}),
        } as Field,
      ]);
    },
    [fields, onChange]
  );

  return (
    <div className="field-editor">
      {fields.map((field, index) => {
        if (field.type === "text") {
          return (
            <TextFieldControl
              key={field.id}
              field={field as TextField}
              onUpdate={(f: TextField) => update(index, f)}
              onDelete={() => remove(index)}
              onMoveUp={() => move(index, -1)}
              onMoveDown={() => move(index, 1)}
            />
          );
        }

        if (field.type === "number") {
          return (
            <NumberFieldControl
              key={field.id}
              field={field as NumberField}
              onUpdate={(f: NumberField) => update(index, f)}
              onDelete={() => remove(index)}
              onMoveUp={() => move(index, -1)}
              onMoveDown={() => move(index, 1)}
            />
          );
        }

        if (field.type === "group") {
          return (
            <GroupFieldControl
              key={field.id}
              field={field as GroupField}
              onUpdate={(f: GroupField) => update(index, f)}
              onDelete={() => remove(index)}
              onMoveUp={() => move(index, -1)}
              onMoveDown={() => move(index, 1)}
            />
          );
        }

        return null;
      })}

      <div className="add-buttons">
        <button onClick={() => add("text")}>+ Text</button>
        <button onClick={() => add("number")}>+ Number</button>
        <button onClick={() => add("group")}>+ Group</button>
      </div>
    </div>
  );
}
