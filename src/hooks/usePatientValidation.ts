
import { useState } from "react";
import type { Patient } from "../type/Patient";

type PatientErrors = {
  patientId: string;
  patientName: string;
  diagnosis: string;
};

const initialErrors: PatientErrors = {
  patientId: "",
  patientName: "",
  diagnosis: "",
};

export const usePatientValidation = () => {
  const [errors, setErrors] = useState<PatientErrors>(initialErrors);

  /* ✅ Validate single field (for onBlur) */
  const validateField = (name: string, value: any): boolean => {
    let error = "";

    switch (name) {
      case "patientId":
        if (value === "" || value === null || value == 0) {
          error = "Patient ID is required";
        } else if (value < -1) {
          error = "Patient ID cannot be negative";
        }
        break;

      case "patientName":
        if (!value.trim()) {
          error = "Patient name is required";
        }
        break;

      case "diagnosis":
        if (!value) {
          error = "Diagnosis is required";
        }
        break;

      default:
        break;
    }

    setErrors(prev => ({ ...prev, [name]: error }));
    return error === "";
  };


  const validateForm = (form: Patient): boolean => {
    const validId = validateField("patientId", form.patientId);
    const validName = validateField("patientName", form.patientName);
    const validDiagnosis = validateField("diagnosis", form.diagnosis);

    return validId && validName && validDiagnosis;
  };

  const clearErrors = () => setErrors(initialErrors);

  return {
    errors,
    validateField,
    validateForm,
    clearErrors,
  };
};
