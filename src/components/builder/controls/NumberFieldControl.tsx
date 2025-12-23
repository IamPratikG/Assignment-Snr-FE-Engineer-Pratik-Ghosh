import React from "react";
import type { NumberField } from "../../../utils/schema";
import "./FieldControl.css";

interface Props {
  field: NumberField;
  onUpdate: (field: NumberField) => void;
  onDelete: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
}

export default React.memo(function NumberFieldControl({
  field,
  onUpdate,
  onDelete,
  onMoveUp,
  onMoveDown,
}: Props) {
  return (
    <div className="field-card">
      <input
        placeholder="Label"
        value={field.label}
        onChange={(e) => onUpdate({ ...field, label: e.target.value })}
      />

      <input
        type="number"
        placeholder="Min"
        value={field.min ?? ""}
        onChange={(e) =>
          onUpdate({
            ...field,
            min: e.target.value === "" ? undefined : +e.target.value,
          })
        }
      />

      <input
        type="number"
        placeholder="Max"
        value={field.max ?? ""}
        onChange={(e) =>
          onUpdate({
            ...field,
            max: e.target.value === "" ? undefined : +e.target.value,
          })
        }
      />

      <div className="control-bar">
        <div className="control-left">
          <label className="required">
            <input
              type="checkbox"
              checked={field.required}
              onChange={(e) =>
                onUpdate({ ...field, required: e.target.checked })
              }
            />
            Required
          </label>
        </div>

        <div className="control-right">
          <button onClick={onMoveUp}>↑</button>
          <button onClick={onMoveDown}>↓</button>
          <button onClick={onDelete}>Delete</button>
        </div>
      </div>
    </div>
  );
});
