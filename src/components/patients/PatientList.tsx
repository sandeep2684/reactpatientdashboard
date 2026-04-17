


import { useMemo, useState } from "react";
import { usePatients } from "../../hooks/usePatients";
import { usePatientCount } from "../../hooks/usePatientCount";
import PatientGrid from "./PatientGrid";
//import PatientSummary from "./PatientSummary";

const PatientList = () => {
  const { patients} = usePatients();
  const totalCount = usePatientCount(patients);
  const [search, setSearch] = useState("");

  const filteredPatients = useMemo(() => {
    return patients.filter(p =>
      p.patientName.toLowerCase().includes(search.toLowerCase()) ||
      p.diagnosis.toLowerCase().includes(search.toLowerCase())
    );
  }, [patients, search]);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      
<div className="flex items-center gap-4 mb-4">
    {/* 80% */}
    <input
      value={search}
      onChange={e => setSearch(e.target.value)}
      placeholder="Search by name or diagnosis"
      className="w-4/5 border px-3 py-2 rounded"
    />

    {/* 20% */}
    <div className="w-1/5 font-semibold text-right">
      Total Patients: {totalCount}
    </div>
  </div>

      <PatientGrid
        patients={filteredPatients}
      
      />
    </div>
  );
};

export default PatientList;
