import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { FormSchema } from "../utils/schema";

const emptyForm: FormSchema = {
  name: "",
  description: "",
  fields: [],
};

const FormBuilderContext = createContext<{
  form: FormSchema;
  setForm: (f: FormSchema) => void;
}>({
  form: emptyForm,
  setForm: () => {},
});

export function FormBuilderProvider({ children }: { children: ReactNode }) {
  const [form, setForm] = useState<FormSchema>(emptyForm);

  return (
    <FormBuilderContext.Provider value={{ form, setForm }}>
      {children}
    </FormBuilderContext.Provider>
  );
}

export const useFormBuilder = () => useContext(FormBuilderContext);
