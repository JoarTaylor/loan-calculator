import { Toaster } from "sonner";
import CalculationForm from "./components/forms/CalculationForm";

function App() {
  return (
    <div className="flex flex-col justify-center mx-auto  md:pt-20 pt-4 md:w-125 p-4">
      <h1 className="font-bold text-3xl">Frauda</h1>
      <h3>We are legit, we promise</h3>
      <div className="h-4" />
      <CalculationForm />
      <Toaster />
    </div>
  );
}

export default App;
