import React from "react";
import type { TextField } from "../../../utils/schema";
import "./FieldControl.css";

interface Props {
  field: TextField;
  onUpdate: (field: TextField) => void;
  onDelete: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
}

export default React.memo(function TextFieldControl({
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
