import { FormBuilderProvider } from "./context/FormBuilderContext";
import Tabs from "./components/Tabs";

export default function App() {
  return (
    <FormBuilderProvider>
      <Tabs />
    </FormBuilderProvider>
  );
}
