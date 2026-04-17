
import { useState } from "react";
import type{ Patient } from "../../type/Patient";
import { usePatientValidation } from "../../hooks/usePatientValidation";

const DIAGNOSIS_LIST = [
  "Diabetes",
  "Hypertension",
  "Asthma",
  "Flu",
  "COVID‑19",
  "Anemia",
  "Migraine",
  "Arthritis",
  "Heart Disease",
  "Kidney Disease",
  "Back Pain",
  "Thyroid Disorder",
  "Depression",
  "Allergy",
  "Other",
];


type Props = {
  onAddPatient: (patient: Patient) => void;
};

const AddPatient = ({ onAddPatient }: Props) => {
  const [form, setForm] = useState<Patient>({
    patientId: 0,
    patientName: "",
    diagnosis: "",
  });

  const { errors, validateField, validateForm, clearErrors } =
    usePatientValidation();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: name === "patientId" ? Number(value) : value,
    }));
  };

  /* ✅ Blur handler */
  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    validateField(e.target.name, e.target.value);
  };

  /* ✅ Submit handler */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm(form)) return;

    console.log("Patient Added:", form);
    onAddPatient(form);
    alert("Patient added successfully!");
    

    setForm({ patientId: 0, patientName: "", diagnosis: "" });
    clearErrors();

  };

  return (
    <div className="bg-white p-6 rounded shadow max-w-md">
      <h2 className="text-xl font-semibold mb-4">Add Patient</h2>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Patient ID */}
        <div>
          <label className="block text-sm font-medium">Patient ID *</label>
          <input
            type="number"
            name="patientId"
            value={form.patientId}
            onChange={handleChange}
            onBlur={handleBlur}
            className="w-full border rounded px-3 py-2"
          />
          {errors.patientId && (
            <p className="text-red-500 text-sm">{errors.patientId}</p>
          )}
        </div>

        {/* Patient Name */}
        <div>
          <label className="block text-sm font-medium">Patient Name *</label>
          <input
            type="text"
            name="patientName"
            value={form.patientName}
            onChange={handleChange}
            onBlur={handleBlur}
            className="w-full border rounded px-3 py-2"
          />
          {errors.patientName && (
            <p className="text-red-500 text-sm">{errors.patientName}</p>
          )}
        </div>

        {/* Diagnosis */}
        <div>
          <label className="block text-sm font-medium">Diagnosis *</label>
          <select
            name="diagnosis"
            value={form.diagnosis}
            onChange={handleChange}
            onBlur={handleBlur}
            className="w-full border rounded px-3 py-2"
          >
            <option value="">Select diagnosis</option>
            {DIAGNOSIS_LIST.map(item => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          {errors.diagnosis && (
            <p className="text-red-500 text-sm">{errors.diagnosis}</p>
          )}
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Patient
        </button>
      </form>
    </div>
  );
};

export default AddPatient;
