import React from "react";
import type { GroupField } from "../../../utils/schema";
import FieldEditor from "../FieldEditor";
import "./GroupFieldControl.css";

interface Props {
  field: GroupField;
  onUpdate: (field: GroupField) => void;
  onDelete: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
}

export default React.memo(function GroupFieldControl({
  field,
  onUpdate,
  onDelete,
  onMoveUp,
  onMoveDown,
}: Props) {
  return (
    <div className="group-card">
      <div className="group-header">
        <input
          placeholder="Group Label"
          value={field.label}
          onChange={(e) => onUpdate({ ...field, label: e.target.value })}
        />

        <div className="control-right">
          <button onClick={onMoveUp}>↑</button>
          <button onClick={onMoveDown}>↓</button>
          <button onClick={onDelete}>Delete</button>
        </div>
      </div>

      <div className="group-children">
        <FieldEditor
          fields={field.children}
          onChange={(children) => onUpdate({ ...field, children })}
        />
      </div>
    </div>
  );
});
