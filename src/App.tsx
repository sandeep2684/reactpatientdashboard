
import { Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "./components/DashboardLayout";
import PatientList from "./components/patients/PatientList";
import { usePatients } from "./hooks/usePatients";
import AddPatient from "./components/patients/AddPatient";

const App = () => {
   const { addPatient } = usePatients();
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route path="/" element={<Navigate to="/patients" />} />
        <Route path="/patients" element={<PatientList />} />
        <Route path="/patients/add" element={<AddPatient onAddPatient={addPatient} />} />
      </Route>
    </Routes>
    
  );
};

export default App;
