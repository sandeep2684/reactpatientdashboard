
import type { Patient } from "../../type/Patient";

type Props = {
  patients: Patient[];
};


const PatientGrid = ({ patients }: Props) => {
  if (patients.length === 0) {
    return <p className="text-gray-500">Still loading</p>;
  }

  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">Patient Records</h2>

      <table className="w-full border border-gray-300">
        <thead className="bg-gray-300">
          <tr>
            <th className="border px-3 py-2">ID</th>
            <th className="border px-3 py-2">Name</th>
            <th className="border px-3 py-2">Diagnosis</th>
          </tr>
        </thead>

        <tbody>
          {patients.map(patient => (
            <tr key={patient.patientId}>
              <td className="border px-3 py-2">{patient.patientId}</td>
              <td className="border px-3 py-2">{patient.patientName}</td>
              <td className="border px-3 py-2">{patient.diagnosis}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PatientGrid;
