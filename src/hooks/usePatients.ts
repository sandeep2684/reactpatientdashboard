
import { useEffect, useState } from "react";
import type { Patient } from "../type/Patient";

let patientStore: Patient[] = [
  { patientId: 1, patientName: "John Doe", diagnosis: "Diabetes" },
  { patientId: 2, patientName: "Jane Smith", diagnosis: "Asthma" },
  { patientId: 3, patientName: "Alex Brown", diagnosis: "Hypertension" },
];

let listeners: ((patients: Patient[]) => void)[] = [];

export const usePatients = () => {
  const [patients, setPatients] = useState<Patient[]>(patientStore);

  useEffect(() => {
    const listener = (updated: Patient[]) => setPatients(updated);
    listeners.push(listener);

    return () => {
      listeners = listeners.filter(l => l !== listener);
    };
  }, []);

  const addPatient = (patient: Patient) => {
    patientStore = [...patientStore, patient];
    listeners.forEach(l => l(patientStore));
  };

  return { patients, addPatient };
};
