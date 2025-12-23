import { useState } from "react";
import FormBuilder from "./builder/FormBuilder";
import FormPreview from "./preview/FormPreview";
import JsonEditor from "./json/JsonEditor";
import "./Tabs.css";

export default function Tabs() {
  const [tab, setTab] = useState<"builder" | "preview" | "json">("builder");

  return (
    <div className="tabs-container">
      <div className="tabs">
        <button onClick={() => setTab("builder")}>Builder</button>
        <button onClick={() => setTab("preview")}>Preview</button>
        <button onClick={() => setTab("json")}>JSON</button>
      </div>

      <div className="tab-content">
        {tab === "builder" && <FormBuilder />}
        {tab === "preview" && <FormPreview />}
        {tab === "json" && <JsonEditor />}
      </div>
    </div>
  );
}
